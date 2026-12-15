// Contrôle des liens du registre des sources. Écrit research/link-report.json.
// Usage : npm run check-sources [-- --limit 20]
// Nécessite un accès réseau direct. Un code 403 ou un blocage anti-robot ne prouve pas que la page a disparu :
// le rapport distingue « ok », « a_verifier » (refus, redirection, délai dépassé) et « introuvable » (404 ou 410).
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { readRaw, ROOT } from "./load";

type Src = { id: string; url: string; title: string };
const limitArg = process.argv.indexOf("--limit");
const all = readRaw().sources as Src[];
const list = limitArg > -1 ? all.slice(0, Number(process.argv[limitArg + 1])) : all;

async function check(s: Src) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    let r = await fetch(s.url, { method: "HEAD", redirect: "follow", signal: ctrl.signal, headers: { "user-agent": "link-check/1.0" } });
    if (r.status === 405 || r.status === 403) r = await fetch(s.url, { method: "GET", redirect: "follow", signal: ctrl.signal, headers: { "user-agent": "link-check/1.0" } });
    const state = r.ok ? "ok" : r.status === 404 || r.status === 410 ? "introuvable" : "a_verifier";
    return { id: s.id, url: s.url, status: r.status, state, finalUrl: r.url !== s.url ? r.url : null };
  } catch (e) {
    return { id: s.id, url: s.url, status: null, state: "a_verifier", error: e instanceof Error ? e.message : String(e) };
  } finally { clearTimeout(t); }
}

const results: Awaited<ReturnType<typeof check>>[] = [];
for (let i = 0; i < list.length; i += 6) results.push(...(await Promise.all(list.slice(i, i + 6).map(check))));
const count = (s: string) => results.filter((r) => r.state === s).length;
const report = { checkedAt: new Date().toISOString(), total: results.length, ok: count("ok"), aVerifier: count("a_verifier"), introuvable: count("introuvable"), results };
writeFileSync(join(ROOT, "research", "link-report.json"), JSON.stringify(report, null, 2) + "\n");
console.log(`${report.total} liens contrôlés : ${report.ok} ok, ${report.aVerifier} à vérifier à la main, ${report.introuvable} introuvables.`);
for (const r of results.filter((x) => x.state !== "ok")) console.log(`  ${r.state.padEnd(11)} ${r.id} ${r.status ?? "réseau"} ${r.url}`);
console.log("Rapport : research/link-report.json");
process.exit(report.introuvable ? 1 : 0);
