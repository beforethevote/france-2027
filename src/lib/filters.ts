import type { Candidate, Dataset, Indicator, Question } from "@/types/schemas";
import { norm, NO_POSITION } from "./format";

export type CandidateFilter = { status: string; coverage: string; query: string };
/** Filtre puis trie par ordre alphabétique du nom de famille : aucun candidat n'est mis en avant. */
export function filterCandidates(list: Candidate[], f: CandidateFilter): Candidate[] {
  const q = norm(f.query.trim());
  return list
    .filter((c) => (f.status === "tous" ? true : f.status === "en_lice" ? c.status !== "retiree" && c.status !== "potentielle" : c.status === f.status))
    .filter((c) => f.coverage === "toutes" || c.coverage === f.coverage)
    .filter((c) => !q || norm(`${c.name} ${c.party ?? ""} ${c.family}`).includes(q))
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey, "fr"));
}

export const MAX_COMPARE = 5;
export const MIN_COMPARE = 2;
/** Ajoute ou retire un candidat de la comparaison, sans dépasser cinq. */
export function toggleCompare(selected: string[], id: string): string[] {
  if (selected.includes(id)) return selected.filter((x) => x !== id);
  if (selected.length >= MAX_COMPARE) return selected;
  return [...selected, id];
}

export type CompareCell = { candidate: string; documented: boolean; summary: string; measures: string[]; sources: string[] };
/** Ligne de comparaison : une cellule par candidat choisi, « Aucune position documentée » si rien n'est sourcé. */
export function compareRow(q: Question, selected: string[]): CompareCell[] {
  return selected.map((id) => {
    const p = q.positions.find((x) => x.candidate === id);
    return p ? { candidate: id, documented: true, summary: p.summary, measures: p.measures, sources: p.sources } : { candidate: id, documented: false, summary: NO_POSITION, measures: [], sources: [] };
  });
}
/** Questions pour lesquelles au moins `min` des candidats choisis ont une position documentée. */
export function comparableQuestions(questions: Question[], selected: string[], theme = "tous", min = 1): Question[] {
  return questions.filter((q) => theme === "tous" || q.theme === theme).filter((q) => q.positions.filter((p) => selected.includes(p.candidate)).length >= min);
}

export type Hit = { kind: "candidat" | "proposition" | "question" | "indicateur" | "source" | "verification"; id: string; title: string; sub: string; anchor: string };
/** Recherche plein texte, insensible aux accents, sur l'ensemble des contenus. */
export function searchAll(d: Dataset, query: string, limit = 40): Hit[] {
  const words = norm(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const has = (s: string) => { const n = norm(s); return words.every((w) => n.includes(w)); };
  const name = (id: string) => d.candidates.find((c) => c.id === id)?.name ?? id;
  const hits: Hit[] = [];
  for (const c of d.candidates) if (has(`${c.name} ${c.party ?? ""}`)) hits.push({ kind: "candidat", id: c.id, title: c.name, sub: c.party ?? "Sans parti indiqué", anchor: "candidats" });
  for (const p of d.proposals) if (has(`${p.title} ${p.short} ${p.what} ${name(p.candidate)}`)) hits.push({ kind: "proposition", id: p.id, title: p.title, sub: `${name(p.candidate)} · ${p.id}`, anchor: "propositions" });
  for (const q of d.questions) if (has(`${q.text} ${q.context} ${q.positions.map((p) => p.summary).join(" ")}`)) hits.push({ kind: "question", id: q.id, title: q.text, sub: "Grande question", anchor: "questions" });
  for (const i of d.indicators) if (has(`${i.label} ${i.definition}`)) hits.push({ kind: "indicateur", id: i.id, title: i.label, sub: "Indicateur", anchor: "chiffres" });
  for (const f of d.factChecks.items) if (has(`${f.claim} ${f.finding} ${name(f.candidate)}`)) hits.push({ kind: "verification", id: f.id, title: f.claim, sub: `Vérification · ${name(f.candidate)}`, anchor: "verifications" });
  for (const s of d.sources) if (has(`${s.id} ${s.title} ${s.organisation} ${s.author ?? ""}`)) hits.push({ kind: "source", id: s.id, title: s.title, sub: `${s.organisation} · ${s.id}`, anchor: "sources" });
  return hits.slice(0, limit);
}

/** Écart entre la dernière valeur d'une série annuelle régulière et la valeur N années plus tôt. */
export function trend(ind: Pick<Indicator, "series" | "irregular" | "projection">, years: number): number | null {
  if (!ind.series || ind.irregular || ind.projection || ind.series.length < 2) return null;
  const last = ind.series[ind.series.length - 1];
  const past = ind.series.find((p) => Number(p.x) === Number(last.x) - years);
  return past ? Math.round((last.y - past.y) * 100) / 100 : null;
}

export function toCsv(rows: (string | number | null | undefined)[][]): string {
  return rows.map((r) => r.map((c) => { const s = c == null ? "" : String(c); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(";")).join("\n") + "\n";
}
