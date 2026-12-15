// Outil de mise à jour manuelle. Il ne va chercher aucune donnée tout seul : il indique quoi revérifier
// et enregistre proprement les vérifications et les entrées du journal.
//
//   npm run refresh                                   liste ce qui est à revérifier
//   npm run refresh -- --max-age 14                   change le seuil d'ancienneté (jours, 30 par défaut)
//   npm run refresh -- --stamp SRC-0012 "Relue, inchangée"            date une vérification
//   npm run refresh -- --correct SRC-0012 "Chiffre corrigé : 3,1 %"   enregistre une correction visible
//   npm run refresh -- --log mise_a_jour "Sondages de janvier" "Deux enquêtes ajoutées" --files polling,sources
import { readFileSync, writeFileSync } from "node:fs";
import { dataPath, readRaw } from "./load";

type Src = { id: string; title: string; url: string; accessed: string; category: string; verificationHistory: { date: string; result: string }[]; corrections: { date: string; text: string }[] };
const args = process.argv.slice(2);
const today = new Date().toISOString().slice(0, 10);
const arg = (name: string) => { const i = args.indexOf(name); return i > -1 ? args.slice(i + 1) : null; };
const save = (k: "sources" | "changelog", v: unknown) => writeFileSync(dataPath(k), JSON.stringify(v, null, 2) + "\n");
const sources = JSON.parse(readFileSync(dataPath("sources"), "utf8")) as Src[];

const stamp = arg("--stamp"), correct = arg("--correct"), log = arg("--log");
if (stamp || correct) {
  const [id, text] = (stamp ?? correct)!;
  const s = sources.find((x) => x.id === id);
  if (!s || !text) { console.error("Usage : --stamp SRC-0000 \"résultat\"  ou  --correct SRC-0000 \"correction\""); process.exit(1); }
  s.accessed = today;
  s.verificationHistory.push({ date: today, result: stamp ? text : `Correction : ${text}` });
  if (correct) s.corrections.push({ date: today, text });
  save("sources", sources);
  console.log(`${id} : ${stamp ? "vérification" : "correction"} enregistrée au ${today}.${correct ? " Pensez à ajouter une entrée au journal (--log correction …)." : ""}`);
} else if (log) {
  const [type, title, ...rest] = log;
  const fi = rest.indexOf("--files");
  const details = (fi > -1 ? rest.slice(0, fi) : rest).filter((x) => !x.startsWith("--"));
  const affected = fi > -1 ? rest[fi + 1].split(",") : [];
  if (!["ajout", "mise_a_jour", "correction", "retrait"].includes(type) || !title || !details.length) { console.error("Usage : --log <ajout|mise_a_jour|correction|retrait> \"titre\" \"détail\" [\"détail\"…] [--files a,b]"); process.exit(1); }
  const changelog = JSON.parse(readFileSync(dataPath("changelog"), "utf8")) as unknown[];
  changelog.push({ date: today, type, title, details, affected });
  save("changelog", changelog);
  console.log(`Journal : entrée « ${title} » ajoutée au ${today}.`);
} else {
  const maxAge = Number(arg("--max-age")?.[0] ?? 30);
  const age = (d: string) => Math.round((Date.parse(today) - Date.parse(d)) / 86400000);
  const stale = sources.filter((s) => age(s.accessed) > maxAge).sort((a, b) => a.accessed.localeCompare(b.accessed));
  const raw = readRaw() as { election: { milestones: { date: string; label: string; status: string }[] }; candidates: { name: string; status: string; verified: string }[]; polling: { polls: { institute: string; fieldEnd: string }[] } };
  const passed = raw.election.milestones.filter((m) => m.status === "prevu" && m.date <= today);
  const lastPoll = raw.polling.polls.map((p) => p.fieldEnd).sort().at(-1)!;
  console.log(`Date du jour : ${today}\n`);
  console.log(`Sources consultées il y a plus de ${maxAge} jours : ${stale.length} sur ${sources.length}`);
  for (const s of stale) console.log(`  ${s.id}  ${s.accessed}  [${s.category}]  ${s.title.slice(0, 70)}\n            ${s.url}`);
  console.log(`\nÉchéances « prévues » dont la date est passée (à confirmer, puis passer en « fait ») : ${passed.length}`);
  for (const m of passed) console.log(`  ${m.date}  ${m.label}`);
  console.log(`\nDernier sondage enregistré : terrain clos le ${lastPoll} (il y a ${age(lastPoll)} jours).`);
  console.log(`Candidatures : ${raw.candidates.length} fiches ; statuts à recontrôler si la liste du Conseil constitutionnel est parue.`);
  console.log("\nÉtapes : 1) relire chaque source et corriger data/*.json  2) --stamp ou --correct  3) --log  4) npm run validate && npm test  5) npm run build et republier.");
}
