import { SCHEMAS, type Dataset } from "@/types/schemas";

export type Issue = { level: "erreur" | "avertissement"; file: string; message: string };

/** Valide chaque fichier contre son schéma. Renvoie les données typées ou la liste des erreurs. */
export function parseDataset(raw: Record<keyof typeof SCHEMAS, unknown>): { data: Dataset | null; issues: Issue[] } {
  const issues: Issue[] = [];
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(SCHEMAS) as (keyof typeof SCHEMAS)[]) {
    const r = SCHEMAS[key].safeParse(raw[key]);
    if (r.success) out[key] = r.data;
    else for (const e of r.error.issues.slice(0, 20)) issues.push({ level: "erreur", file: key, message: `${e.path.join(".")} : ${e.message}` });
  }
  return { data: issues.length ? null : (out as Dataset), issues };
}

/** Recense toutes les références de sources présentes dans un objet (hors champ « id »). */
export function collectSourceRefs(v: unknown, acc: string[] = []): string[] {
  if (typeof v === "string") { if (/^SRC-\d{4}$/.test(v)) acc.push(v); }
  else if (Array.isArray(v)) v.forEach((x) => collectSourceRefs(x, acc));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (k !== "id") collectSourceRefs(x, acc);
  return acc;
}

const dupes = <T,>(xs: T[]) => [...new Set(xs.filter((x, i) => xs.indexOf(x) !== i))];
const normUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/[/?#]+$/, "").toLowerCase();

/** Contrôles d'intégrité : citations, doublons, références croisées, règles éditoriales. */
export function checkIntegrity(d: Dataset): Issue[] {
  const issues: Issue[] = [];
  const err = (file: string, message: string) => issues.push({ level: "erreur", file, message });
  const warn = (file: string, message: string) => issues.push({ level: "avertissement", file, message });
  const srcIds = new Set(d.sources.map((s) => s.id));
  const candIds = new Set(d.candidates.map((c) => c.id));
  const themeIds = new Set(d.themes.themes.map((t) => t.id));
  const propIds = new Set(d.proposals.map((p) => p.id));
  const indIds = new Set(d.indicators.map((i) => i.id));
  const qIds = new Set(d.questions.map((q) => q.id));

  // Doublons
  for (const [file, ids] of [["sources", d.sources.map((s) => s.id)], ["candidates", d.candidates.map((c) => c.id)], ["proposals", d.proposals.map((p) => p.id)], ["questions", d.questions.map((q) => q.id)], ["indicators", d.indicators.map((i) => i.id)], ["factChecks", d.factChecks.items.map((f) => f.id)]] as const)
    for (const x of dupes([...ids])) err(file, `identifiant en double : ${x}`);
  for (const u of dupes(d.sources.map((s) => normUrl(s.url)))) err("sources", `adresse en double : ${u}`);
  for (const t of dupes(d.proposals.map((p) => `${p.candidate}|${p.title.toLowerCase()}`))) err("proposals", `proposition en double : ${t}`);

  // Citations
  const files: [string, unknown][] = Object.entries(d).filter(([k]) => k !== "sources");
  const used = new Set<string>();
  for (const [file, v] of files) for (const ref of collectSourceRefs(v)) { used.add(ref); if (!srcIds.has(ref)) err(file, `source citée mais absente du registre : ${ref}`); }
  for (const s of d.sources) {
    if (!used.has(s.id)) warn("sources", `${s.id} n'est citée nulle part`);
    for (const p of s.proposalIds) if (!propIds.has(p)) err("sources", `${s.id} renvoie à une proposition inconnue : ${p}`);
    for (const c of s.candidates) if (!candIds.has(c)) err("sources", `${s.id} renvoie à un candidat inconnu : ${c}`);
    if (s.published && s.published > s.accessed) err("sources", `${s.id} : date de publication postérieure à la consultation`);
    if (!s.excerpt) warn("sources", `${s.id} n'a pas d'extrait`);
  }

  // Références croisées
  const needC = (file: string, id: string) => { if (!candIds.has(id)) err(file, `candidat inconnu : ${id}`); };
  const needT = (file: string, id: string) => { if (!themeIds.has(id)) err(file, `thème inconnu : ${id}`); };
  for (const p of d.proposals) { needC("proposals", p.candidate); needT("proposals", p.theme); }
  for (const q of d.questions) {
    needT("questions", q.theme);
    for (const i of q.indicators) if (!indIds.has(i)) err("questions", `${q.id} : indicateur inconnu ${i}`);
    for (const c of dupes(q.positions.map((p) => p.candidate))) err("questions", `${q.id} : deux positions pour ${c}`);
    q.positions.forEach((p) => needC("questions", p.candidate));
  }
  for (const dim of d.themes.dimensions) for (const q of dim.questions) if (!qIds.has(q)) err("themes", `dimension ${dim.id} : question inconnue ${q}`);
  for (const i of d.indicators) needT("indicators", i.theme);
  for (const f of d.factChecks.items) { needC("factChecks", f.candidate); needT("factChecks", f.theme); if (!(f.verdict in d.factChecks.verdicts)) err("factChecks", `${f.id} : verdict inconnu ${f.verdict}`); }
  for (const c of d.publicFinances.commitments) needC("publicFinances", c.candidate);
  for (const p of d.programmes) needC("programmes", p.candidate);
  for (const e of d.timeline.events) { e.candidates.forEach((c) => needC("timeline", c)); if (!(e.type in d.timeline.types)) err("timeline", `${e.id} : type inconnu`); }
  for (const party of d.parties) party.candidates.forEach((c) => needC("parties", c));

  // Règles éditoriales
  const flag = new Map<string, number>();
  for (const p of d.proposals) if (p.flagship) flag.set(p.candidate, (flag.get(p.candidate) ?? 0) + 1);
  for (const [c, n] of flag) if (n > 5) err("proposals", `${c} : ${n} propositions phares (cinq au maximum)`);
  for (const c of d.candidates) {
    if (c.status === "retiree" && !c.withdrawn) warn("candidates", `${c.id} : retrait sans date`);
    if (c.status === "validee") warn("candidates", `${c.id} : statut « validée » à confirmer par la liste du Conseil constitutionnel`);
  }
  const pathIds = new Set(d.institutions.pathways.map((p) => p.id));
  for (const p of d.proposals) if (!pathIds.has(p.path)) err("proposals", `${p.id} : voie inconnue ${p.path}`);

  // Sondages : chaque hypothèse de premier tour doit totaliser 100 (à l'arrondi près)
  for (const poll of d.polling.polls) for (const h of poll.hypotheses) {
    h.results.forEach((r) => needC("polling", r.candidate));
    const sum = h.results.reduce((n, r) => n + r.v, 0);
    if (Math.abs(sum - 100) > 1.5) err("polling", `${h.id} : total de ${sum} au lieu de 100`);
    for (const c of dupes(h.results.map((r) => r.candidate))) err("polling", `${h.id} : ${c} en double`);
  }
  if (d.election.firstRound >= d.election.secondRound) err("election", "le premier tour doit précéder le second");
  return issues;
}
