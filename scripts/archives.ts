// Versions archivées du site. Appelé par le workflow « Publication » (.github/workflows/deploy.yml).
//
//   npx tsx scripts/archives.ts release-notes <date>        texte de la version GitHub (tirée du journal) sur la sortie standard
//   npx tsx scripts/archives.ts assemble <source> <dist>    copie chaque instantané de <source>/<date>/ dans <dist>/archives/<date>/
//
// <source> contient un dossier par date (AAAA-MM-JJ), chacun avec le site tel que publié et un fichier archive.json
// ({ "date", "published", "tag" }). Les instantanés ne sont jamais reconstruits : ce sont les fichiers publiés ce jour-là,
// conservés dans les « Releases » GitHub. On leur ajoute seulement un bandeau « Version archivée » et l'exclusion des moteurs de recherche.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dataPath } from "./load";

export type Snapshot = { date: string; published: string; tag: string };
export type Entry = { date: string; title: string; details: string[] };

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
export const frDate = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split("-").map(Number); return `${d === 1 ? "1er" : d} ${MONTHS[m - 1]} ${y}`; };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const REPO = process.env.GITHUB_REPOSITORY ?? "beforethevote/france-2027";

/** Ajoute le bandeau « Version archivée » et l'exclusion des moteurs de recherche à la page d'un instantané. */
export function archiveHtml(html: string, s: Snapshot): string {
  if (!html.includes("<head>") || !html.includes("<body>")) throw new Error(`Instantané ${s.date} : index.html inattendu.`);
  const head = `<head>\n    <meta name="robots" content="noindex" />`;
  const banner = `<body>\n    <div role="note" lang="fr" style="position:relative;z-index:60;background:#121212;color:#f6f4ee;font:15px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;padding:10px 16px;text-align:center">`
    + `<strong>Version archivée</strong> : données du ${frDate(s.date)}, publiée le ${frDate(s.published)}. Elle n'est plus mise à jour. `
    + `<a href="../../" style="color:inherit;text-decoration:underline">Voir la version actuelle</a> · `
    + `<a href="../" style="color:inherit;text-decoration:underline">Toutes les versions</a></div>`;
  return html.replace("<head>", head).replace("<body>", banner);
}

/** Page « Versions archivées » : liste des instantanés, du plus récent au plus ancien. */
export function indexHtml(list: Snapshot[]): string {
  const rows = list.map((s) => `      <li><a href="./${s.date}/">Données du ${frDate(s.date)}</a> <span>· publiée le ${frDate(s.published)} · <a href="https://github.com/${REPO}/releases/tag/${encodeURIComponent(s.tag)}">fichiers de données et site complet (zip)</a></span></li>`).join("\n");
  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'none'" />
    <title>Versions archivées | France 2027</title>
    <style>
      body { margin: 0 auto; max-width: 44rem; padding: 2.5rem 1.25rem; font: 17px/1.55 Georgia, "Times New Roman", serif; color: #121212; background: #f6f4ee; }
      h1 { font-size: 2rem; margin: 0 0 .5rem; } p, span { color: #45423c; } a { color: inherit; }
      ul { padding-left: 1.1rem; } li { margin: .6rem 0; } span { font: 14px/1.5 system-ui, sans-serif; }
      @media (prefers-color-scheme: dark) { body { background: #121212; color: #f6f4ee; } p, span { color: #c9c5bb; } }
    </style>
  </head>
  <body>
    <p><a href="../">← Retour au site</a></p>
    <h1>Versions archivées</h1>
    <p>Chaque mise à jour des données est conservée telle qu'elle a été publiée ; seul un bandeau « Version archivée » est ajouté en haut de chaque page. Ces pages ne sont plus mises à jour : pour l'état actuel, voir le site. Le détail de chaque changement figure dans le journal des mises à jour.</p>
    <ul>
${rows}
    </ul>
  </body>
</html>
`;
}

export function releaseNotes(date: string, changelog: Entry[]): string {
  const entries = changelog.filter((c) => c.date === date);
  const body = entries.length ? entries.map((c) => `### ${c.title}\n\n${c.details.map((d) => `- ${d}`).join("\n")}`).join("\n\n") : "Aucune entrée du journal à cette date.";
  return `Données du ${frDate(date)}, telles que publiées sur https://beforethevote.github.io/france-2027/ (version consultable : https://beforethevote.github.io/france-2027/archives/${date}/).\n\n${body}\n\nFichiers joints : \`site-${date}.zip\` (le site complet) et \`donnees-${date}.zip\` (le dossier data/, sous licence CC BY 4.0).\n`;
}

export function assemble(source: string, dist: string): Snapshot[] {
  const out = join(dist, "archives");
  mkdirSync(out, { recursive: true });
  const list: Snapshot[] = [];
  for (const date of existsSync(source) ? readdirSync(source).filter((d) => DATE.test(d)) : []) {
    const dir = join(source, date);
    const meta = JSON.parse(readFileSync(join(dir, "archive.json"), "utf8")) as Snapshot;
    if (meta.date !== date || !DATE.test(meta.published.slice(0, 10))) throw new Error(`Instantané ${date} : archive.json incohérent.`);
    cpSync(dir, join(out, date), { recursive: true, filter: (f) => !f.endsWith("archive.json") });
    const page = join(out, date, "index.html");
    writeFileSync(page, archiveHtml(readFileSync(page, "utf8"), meta));
    list.push({ ...meta, published: meta.published.slice(0, 10) });
  }
  list.sort((a, b) => b.date.localeCompare(a.date));
  writeFileSync(join(out, "index.json"), JSON.stringify(list.map(({ date, published }) => ({ date, published })), null, 2) + "\n");
  writeFileSync(join(out, "index.html"), indexHtml(list));
  return list;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, a, b] = process.argv.slice(2);
  if (cmd === "release-notes" && a && DATE.test(a)) {
    process.stdout.write(releaseNotes(a, JSON.parse(readFileSync(dataPath("changelog"), "utf8")) as Entry[]));
  } else if (cmd === "assemble" && a && b) {
    const list = assemble(a, b);
    console.log(`Versions archivées : ${list.length} (${list.map((s) => s.date).join(", ") || "aucune"}).`);
  } else {
    console.error("Usage : archives.ts release-notes AAAA-MM-JJ  |  archives.ts assemble <source> <dist>");
    process.exit(1);
  }
}
