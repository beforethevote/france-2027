/**
 * Régression visuelle : compare deux builds du site (avant / après) page par page.
 *   npx tsx scripts/visual-diff.ts <dist-avant> <dist-après> [dossier-rapport]
 * Prend des captures à 390 et 1280 px, en clair et en sombre, mouvement réduit, et écrit un rapport HTML
 * (captures avant, après et différences). Le code de sortie vaut 0 : le rapport informe la relecture, il ne bloque pas.
 * En local, CHROME=/chemin/vers/chrome permet d'utiliser un navigateur déjà installé.
 */
import { createServer, type Server } from "node:http";
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const [before, after, outDir = "visual-report"] = process.argv.slice(2);
if (!before || !after) { console.error("Usage : visual-diff.ts <dist-avant> <dist-après> [dossier-rapport]"); process.exit(2); }

// Une capture par page du site (première section de chaque page), plus la page de marque.
const PAGES: [string, string][] = [
  ["accueil", "index.html#apercu"], ["pays", "index.html#chiffres"], ["candidats", "index.html#candidats"],
  ["propositions", "index.html#propositions"], ["mode-emploi", "index.html#pouvoirs"], ["verifier", "index.html#verifications"],
  ["marque", "marque.html"],
];
const VIEWS = [{ name: "390-clair", width: 390, scheme: "light" as const }, { name: "1280-clair", width: 1280, scheme: "light" as const }, { name: "1280-sombre", width: 1280, scheme: "dark" as const }];
const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff", ".json": "application/json" };

function serve(dir: string): Promise<[Server, number]> {
  const srv = createServer((req, res) => {
    const p = path.join(dir, decodeURIComponent((req.url ?? "/").split("?")[0]).replace(/^\/+/, "") || "index.html");
    if (!p.startsWith(path.resolve(dir)) || !existsSync(p)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }).end(readFileSync(p));
  });
  return new Promise((ok) => srv.listen(0, "127.0.0.1", () => ok([srv, (srv.address() as { port: number }).port])));
}

async function main() {
  mkdirSync(outDir, { recursive: true });
  const [s1, p1] = await serve(path.resolve(before)), [s2, p2] = await serve(path.resolve(after));
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const rows: { page: string; view: string; ratio: number; file: string }[] = [];
  try {
    for (const v of VIEWS) {
      const ctx = await browser.newContext({ viewport: { width: v.width, height: 900 }, colorScheme: v.scheme, reducedMotion: "reduce", deviceScaleFactor: 1 });
      const shot = async (port: number, url: string) => {
        const pg = await ctx.newPage();
        const res = await pg.goto(`http://127.0.0.1:${port}/${url}`, { waitUntil: "networkidle" }).catch(() => null);
        if (!res || !res.ok()) { await pg.close(); return new PNG({ width: v.width, height: 900 }); } // page absente d'un côté
        await pg.evaluate(() => document.fonts.ready);
        await pg.waitForTimeout(400);
        const buf = await pg.screenshot({ fullPage: false });
        await pg.close();
        return PNG.sync.read(buf);
      };
      for (const [name, url] of PAGES) {
        const a = await shot(p1, url), b = await shot(p2, url);
        const w = Math.max(a.width, b.width), h = Math.max(a.height, b.height);
        const pad = (img: PNG) => { if (img.width === w && img.height === h) return img; const o = new PNG({ width: w, height: h }); PNG.bitblt(img, o, 0, 0, img.width, img.height, 0, 0); return o; };
        const A = pad(a), B = pad(b), diff = new PNG({ width: w, height: h });
        const n = pixelmatch(A.data, B.data, diff.data, w, h, { threshold: 0.1 });
        const file = `${name}-${v.name}`;
        for (const [suffix, img] of [["avant", A], ["apres", B], ["diff", diff]] as const) writeFileSync(path.join(outDir, `${file}-${suffix}.png`), PNG.sync.write(img));
        rows.push({ page: name, view: v.name, ratio: n / (w * h), file });
      }
      await ctx.close();
    }
  } finally { await browser.close(); s1.close(); s2.close(); }

  const pct = (r: number) => `${(r * 100).toFixed(2).replace(".", ",")} %`;
  const changed = rows.filter((r) => r.ratio > 0.001).sort((x, y) => y.ratio - x.ratio);
  writeFileSync(path.join(outDir, "index.html"), `<!doctype html><meta charset="utf-8"><title>Régression visuelle</title>
<style>body{font:14px system-ui;margin:24px}img{max-width:32%;border:1px solid #ccc;vertical-align:top}h2{margin-top:32px}</style>
<h1>Régression visuelle : ${changed.length} capture(s) changée(s) sur ${rows.length}</h1>
${[...changed, ...rows.filter((r) => r.ratio <= 0.001)].map((r) => `<h2>${r.page} · ${r.view} · ${pct(r.ratio)} de pixels différents</h2><img src="${r.file}-avant.png" alt="avant"><img src="${r.file}-apres.png" alt="après"><img src="${r.file}-diff.png" alt="différences">`).join("\n")}`);
  const summary = `### Régression visuelle\n\n${changed.length} capture(s) changée(s) sur ${rows.length} (390 px clair, 1280 px clair et sombre, mouvement réduit). Rapport complet dans l'artefact « regression-visuelle ».\n\n| Page | Vue | Pixels différents |\n|---|---|---|\n${rows.map((r) => `| ${r.page} | ${r.view} | ${pct(r.ratio)} |`).join("\n")}\n`;
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}
main().catch((e) => { console.error(e); process.exit(1); });
