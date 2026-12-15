// Import initial (14 décembre 2026) : transforme les fichiers de saisie en data/*.json.
// Après cet import, les fichiers JSON de data/ sont la référence : on les modifie directement.
// Le script refuse d'écraser des données existantes sans l'option --force.
import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SOURCES_RAW, ACCESSED } from "./sources.mjs";
import { CANDIDATES_RAW } from "./candidates.mjs";
import { PROPOSALS_RAW } from "./proposals.mjs";
import { THEMES, QUESTIONS_RAW, DIMENSIONS } from "./questions.mjs";
import * as M from "./misc.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const dataDir = join(root, "data");
if (existsSync(join(dataDir, "sources.json")) && !process.argv.includes("--force")) {
  console.error("data/sources.json existe déjà. Relancer avec --force pour réimporter (les modifications manuelles seraient perdues).");
  process.exit(1);
}
mkdirSync(dataDir, { recursive: true });

const pad = (n) => String(n).padStart(4, "0");
const srcId = new Map(SOURCES_RAW.map((s, i) => [s.key, `SRC-${pad(i + 1)}`]));
const S = (keys) => [...new Set(keys ?? [])].map((k) => {
  if (!srcId.has(k)) throw new Error(`Clé de source inconnue : ${k}`);
  return srcId.get(k);
});
const candIds = new Set(CANDIDATES_RAW.map((c) => c.id));
const themeIds = new Set(THEMES.map((t) => t.id));
const needC = (id) => { if (!candIds.has(id)) throw new Error(`Candidat inconnu : ${id}`); return id; };
const needT = (id) => { if (!themeIds.has(id)) throw new Error(`Thème inconnu : ${id}`); return id; };

// --- Propositions
const byName = new Map(CANDIDATES_RAW.map((c) => [c.id, c.sortKey]));
const propsSorted = PROPOSALS_RAW.map((p, i) => ({ p, i })).sort((a, b) => byName.get(a.p.candidate).localeCompare(byName.get(b.p.candidate), "fr") || a.i - b.i);
const NP = "Non précisé dans les sources consultées.";
const proposals = propsSorted.map(({ p }, i) => ({
  id: `PROP-${pad(i + 1)}`, candidate: needC(p.candidate), theme: needT(p.theme), title: p.title, short: p.short ?? p.what ?? "",
  type: p.type, path: p.path, flagship: p.flagship !== false, datePublished: p.date ?? null, verified: ACCESSED,
  what: p.what ?? NP, problem: p.problem ?? NP, how: p.how ?? NP, who: p.who ?? NP, requires: p.requires ?? NP, cost: p.cost ?? NP,
  unknown: p.unknown ?? [], markers: p.markers ?? [], analysis: p.analysis ?? {}, sources: S(p.sources),
}));

// --- Sources
const propBySrc = new Map();
for (const p of proposals) for (const s of p.sources) propBySrc.set(s, [...(propBySrc.get(s) ?? []), p.id]);
const sources = SOURCES_RAW.map((s) => ({
  id: srcId.get(s.key), title: s.title, author: s.author ?? null, organisation: s.organisation, url: s.url, archivedUrl: null,
  published: s.published ?? null, accessed: ACCESSED, category: s.category, primary: !!s.primary,
  candidates: (s.candidates ?? []).map(needC), themes: s.themes ?? [], proposalIds: propBySrc.get(srcId.get(s.key)) ?? [],
  reference: s.reference ?? null, excerpt: s.excerpt ?? null, limitations: s.limitations ?? null, corrections: [],
  verificationHistory: [{ date: ACCESSED, result: "Consultée ; contenu conforme à l'extrait enregistré." }],
}));
const lc = sources.find((s) => s.url.includes("JORFTEXT000000571356"));
lc.excerpt += " Art. 6 : « Le Président de la République est élu pour cinq ans au suffrage universel direct. » Art. 7 : « Le Président de la République est élu à la majorité absolue des suffrages exprimés. » Art. 39 : « L'initiative des lois appartient concurremment au Premier ministre et aux membres du Parlement. » Art. 52 : « Le Président de la République négocie et ratifie les traités. »";
lc.limitations = "Lecture partielle : les articles 5 à 16, 20, 24, 34, 39, 45, 47, 49, 52, 55, 61 et 72 ont été relus. Les articles 88-1 et 89 n'ont pas pu l'être (page tronquée lors de la consultation).";
lc.themes = ["institutions"];

// --- Candidats
const candidates = CANDIDATES_RAW.map((c) => ({
  ...c, sources: S(c.sources),
  programme: { ...c.programme, sources: S(c.programme?.sources) },
  record: (c.record ?? []).map((r) => ({ ...r, sources: S(r.sources) })),
  evolutions: (c.evolutions ?? []).map((e) => ({ ...e, sources: S(e.sources) })),
  withdrawn: c.withdrawn ?? null, portrait: null,
})).sort((a, b) => a.sortKey.localeCompare(b.sortKey, "fr"));

// --- Partis (dérivés des candidatures)
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const partyMap = new Map();
for (const c of candidates) {
  if (!c.party) continue;
  const id = slug(c.party);
  const e = partyMap.get(id) ?? { id, name: c.party, candidates: [], sources: [] };
  e.candidates.push(c.id); e.sources = [...new Set([...e.sources, ...c.sources.slice(0, 2)])];
  partyMap.set(id, e);
}
const parties = [...partyMap.values()].sort((a, b) => a.name.localeCompare(b.name, "fr"));

// --- Programmes
const programmes = candidates.filter((c) => c.status !== "retiree" && c.status !== "potentielle").map((c) => ({
  candidate: c.id, status: c.programme.status, title: c.programme.title, date: c.programme.date, note: c.programme.note,
  website: c.website ?? null, sources: c.programme.sources, verified: ACCESSED,
}));

// --- Questions
const questions = QUESTIONS_RAW.map((q) => ({
  id: q.id, theme: needT(q.theme), text: q.text, context: q.context, contextSources: S(q.contextSources), indicators: q.indicators ?? [],
  positions: q.positions.map(([candidate, summary, measures, src]) => ({ candidate: needC(candidate), summary, measures: measures ?? [], sources: S(src), verified: ACCESSED })),
}));
const indIds = new Set(M.INDICATORS_RAW.map((i) => i.id));
for (const q of questions) for (const i of q.indicators) if (!indIds.has(i)) throw new Error(`Indicateur inconnu ${i} (${q.id})`);
const qIds = new Set(questions.map((q) => q.id));
for (const d of DIMENSIONS) for (const q of d.questions) if (!qIds.has(q)) throw new Error(`Question inconnue ${q}`);

// --- Indicateurs
const indicators = M.INDICATORS_RAW.map((i) => ({
  ...i, theme: needT(i.theme), sources: S(i.sources), verified: ACCESSED,
  series: i.series ?? null, seriesPeriod: i.seriesPeriod ?? null, chart: i.chart ?? null, reference: i.reference ?? null,
  irregular: !!i.irregular, projection: !!i.projection,
  extraSeries: i.extraSeries ? { ...i.extraSeries, sources: S(i.extraSeries.sources) } : null,
  comparison: i.comparison ? { ...i.comparison, unit: i.comparison.unit ?? i.unit, sources: S(i.comparison.sources ?? [i.sources[0]]) } : null,
  breakdown: i.breakdown ? { label: i.breakdown.label, items: i.breakdown.items.map(([label, v]) => ({ label, v })) } : null,
  facts: (i.facts ?? []).map(([label, value, src]) => ({ label, value, sources: S([src]) })),
}));

// --- Finances publiques
const publicFinances = {
  intro: M.PUBLIC_FINANCES_RAW.intro, independent: M.PUBLIC_FINANCES_RAW.independent, verified: ACCESSED,
  keyFigures: M.PUBLIC_FINANCES_RAW.keyFigures.map(([label, value, note, src]) => ({ label, value, note, sources: S([src]) })),
  commitments: M.PUBLIC_FINANCES_RAW.commitments.map((c) => ({ ...c, candidate: needC(c.candidate), sources: S(c.sources) })),
};

// --- Sondages
const polling = {
  intro: M.POLLING_RAW.intro, caveats: M.POLLING_RAW.caveats, verified: ACCESSED,
  polls: M.POLLING_RAW.polls.map((p) => ({ ...p, sources: S(p.sources), hypotheses: p.hypotheses.map((h) => ({ ...h, results: h.results.map((r) => ({ candidate: needC(r.candidate), v: r.v })) })) })),
};

// --- Élection
const E = M.ELECTION_RAW;
const election = {
  firstRound: E.firstRound, secondRound: E.secondRound, datesNote: E.datesNote, datesSources: S(E.datesSources), verified: ACCESSED,
  milestones: E.milestones.map(([date, label, status, src]) => ({ date, label, status, sources: S(src) })),
  howItWorks: E.howItWorks.map(([title, text, src]) => ({ title, text, sources: S(src) })),
  practical: E.practical.map(([title, text, src]) => ({ title, text, sources: S(src) })),
  links: E.links.map(([label, key]) => ({ label, source: S([key])[0], url: SOURCES_RAW.find((s) => s.key === key).url })),
  linksNote: E.linksNote,
};

// --- Institutions
const institutions = {
  intro: M.INSTITUTIONS_RAW.intro, verified: ACCESSED,
  actors: M.INSTITUTIONS_RAW.actors.map((a) => ({ ...a, sources: S(a.sources) })),
  pathways: M.INSTITUTIONS_RAW.pathways.map((p) => ({ ...p, verifiedNote: p.verifiedNote ?? null, steps: p.steps.map(([title, text]) => ({ title, text })), sources: S(p.sources) })),
};
const pathIds = new Set(institutions.pathways.map((p) => p.id));
for (const p of proposals) if (!pathIds.has(p.path)) throw new Error(`Voie inconnue ${p.path}`);

// --- Vérifications
const factChecks = {
  note: M.FACTCHECK_NOTE, verdicts: M.VERDICTS,
  items: M.FACTCHECKS_RAW.map((f, i) => ({ id: `FC-${pad(i + 1)}`, ...f, candidate: needC(f.candidate), theme: needT(f.theme), claimSources: S(f.claimSources), evidenceSources: S(f.evidenceSources), verified: ACCESSED })),
};

// --- Chronologie
const timeline = {
  types: M.EVENT_TYPES,
  events: M.TIMELINE_RAW.map(([date, type, text, cands, src, note], i) => ({ id: `EVT-${pad(i + 1)}`, date, type, text, candidates: cands.map(needC), sources: S(src), note })),
};

const themes = { themes: THEMES, dimensions: DIMENSIONS, geoLabels: M.GEO_LABELS, ukNote: M.UK_NOTE };
const changelog = M.CHANGELOG_RAW;

const out = {
  "sources.json": sources, "candidates.json": candidates, "parties.json": parties, "themes.json": themes, "questions.json": questions,
  "programmes.json": programmes, "proposals.json": proposals, "public-finances.json": publicFinances, "france-indicators.json": indicators,
  "fact-checks.json": factChecks, "polling.json": polling, "changelog.json": changelog, "election.json": election,
  "institutions.json": institutions, "timeline.json": timeline,
};
for (const [f, v] of Object.entries(out)) writeFileSync(join(dataDir, f), JSON.stringify(v, null, 2) + "\n");

const log = M.RESEARCH_LOG.map((l) => JSON.stringify({ ...l, found: S(l.found), consulted: S(l.consulted) })).join("\n") + "\n";
writeFileSync(join(root, "research", "research-log.jsonl"), log);

const used = new Set();
const walk = (v) => { if (typeof v === "string" && /^SRC-\d{4}$/.test(v)) used.add(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => k !== "id" && walk(x)); };
Object.entries(out).forEach(([f, v]) => f !== "sources.json" && walk(v));
console.log(`sources ${sources.length} (non citées : ${sources.filter((s) => !used.has(s.id)).map((s) => s.id + " " + s.title.slice(0, 30)).join(" | ") || "aucune"})`);
console.log(`candidats ${candidates.length}, partis ${parties.length}, propositions ${proposals.length}, questions ${questions.length}, positions ${questions.reduce((n, q) => n + q.positions.length, 0)}, indicateurs ${indicators.length}, vérifications ${factChecks.items.length}, événements ${timeline.events.length}`);
