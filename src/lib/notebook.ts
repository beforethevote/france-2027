// Carnet de réflexion : état conservé uniquement dans le navigateur (localStorage).
export type Stance = "accord" | "desaccord" | "a_creuser";
export type Bookmark = { kind: "candidat" | "proposition" | "question" | "source" | "indicateur"; id: string; at: string };
export type Notebook = {
  version: 1;
  bookmarks: Bookmark[];
  notes: Record<string, string>;
  themes: string[];
  openQuestions: { id: string; text: string; at: string }[];
  stances: Record<string, Stance>;
  history: { at: string; text: string }[];
};
export const EMPTY: Notebook = { version: 1, bookmarks: [], notes: {}, themes: [], openQuestions: [], stances: {}, history: [] };
export const KEY = "france2027.carnet.v1";
export const STANCE_LABEL: Record<Stance, string> = { accord: "Plutôt d'accord", desaccord: "Plutôt pas d'accord", a_creuser: "À creuser" };

const log = (n: Notebook, text: string, at: string): Notebook => ({ ...n, history: [{ at, text }, ...n.history].slice(0, 200) });
export const noteKey = (kind: string, id: string) => `${kind}:${id}`;
export const isBookmarked = (n: Notebook, kind: string, id: string) => n.bookmarks.some((b) => b.kind === kind && b.id === id);

export function toggleBookmark(n: Notebook, kind: Bookmark["kind"], id: string, label: string, at = new Date().toISOString()): Notebook {
  const has = isBookmarked(n, kind, id);
  const bookmarks = has ? n.bookmarks.filter((b) => !(b.kind === kind && b.id === id)) : [{ kind, id, at }, ...n.bookmarks];
  return log({ ...n, bookmarks }, `${has ? "Retiré du carnet" : "Ajouté au carnet"} : ${label}`, at);
}
export function setNote(n: Notebook, key: string, text: string): Notebook {
  const notes = { ...n.notes };
  if (text.trim()) notes[key] = text; else delete notes[key];
  return { ...n, notes };
}
export function toggleTheme(n: Notebook, id: string, label: string, at = new Date().toISOString()): Notebook {
  const has = n.themes.includes(id);
  return log({ ...n, themes: has ? n.themes.filter((t) => t !== id) : [...n.themes, id] }, `${has ? "Thème retiré" : "Thème marqué comme important"} : ${label}`, at);
}
export function setStance(n: Notebook, propId: string, stance: Stance | null, label: string, at = new Date().toISOString()): Notebook {
  const stances = { ...n.stances };
  const previous = stances[propId];
  if (stance === null || previous === stance) delete stances[propId]; else stances[propId] = stance;
  const now = stances[propId];
  const text = now ? `${STANCE_LABEL[now]} : ${label}${previous ? ` (avant : ${STANCE_LABEL[previous].toLowerCase()})` : ""}` : `Avis retiré : ${label}`;
  return log({ ...n, stances }, text, at);
}
export function addQuestion(n: Notebook, text: string, at = new Date().toISOString()): Notebook {
  const t = text.trim();
  if (!t) return n;
  return log({ ...n, openQuestions: [{ id: `${Date.parse(at)}-${n.openQuestions.length}`, text: t, at }, ...n.openQuestions] }, `Question ajoutée : ${t}`, at);
}
export const removeQuestion = (n: Notebook, id: string): Notebook => ({ ...n, openQuestions: n.openQuestions.filter((q) => q.id !== id) });

/** Lit un carnet exporté ; renvoie null si le contenu n'a pas la forme attendue. */
export function parseNotebook(json: string): Notebook | null {
  try {
    const v = JSON.parse(json);
    if (!v || v.version !== 1 || !Array.isArray(v.bookmarks) || typeof v.notes !== "object" || !Array.isArray(v.themes) || !Array.isArray(v.openQuestions) || typeof v.stances !== "object" || !Array.isArray(v.history)) return null;
    return { ...EMPTY, ...v };
  } catch { return null; }
}
