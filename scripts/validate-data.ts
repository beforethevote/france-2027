// Contrôle des données : schémas, intégrité des citations, doublons, règles éditoriales.
// Usage : npm run validate            (échoue s'il reste une erreur)
import { parseDataset, checkIntegrity, type Issue } from "../src/lib/integrity";
import { readRaw } from "./load";

const { data, issues: schemaIssues } = parseDataset(readRaw());
const issues: Issue[] = [...schemaIssues, ...(data ? checkIntegrity(data) : [])];
const errors = issues.filter((i) => i.level === "erreur");
const warnings = issues.filter((i) => i.level === "avertissement");
for (const i of issues) console.log(`${i.level === "erreur" ? "ERREUR      " : "Avertissement"}  [${i.file}] ${i.message}`);
if (data) {
  const positions = data.questions.reduce((n, q) => n + q.positions.length, 0);
  console.log(`\n${data.sources.length} sources · ${data.candidates.length} candidatures · ${data.proposals.length} propositions · ${data.questions.length} questions (${positions} positions) · ${data.indicators.length} indicateurs · ${data.factChecks.items.length} vérifications · ${data.polling.polls.length} tableaux de sondage`);
}
console.log(`${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
process.exit(errors.length ? 1 : 0);
