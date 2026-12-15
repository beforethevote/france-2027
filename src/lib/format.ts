import type { Status } from "@/types/schemas";

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

const MONTHS_SHORT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

/** « 2026-12-14 » → « 14 décembre 2026 » ; « 2022 » reste « 2022 ». */
export function frDate(iso: string | null | undefined, short = false): string {
  if (!iso) return "date non précisée";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const d = Number(m[3]);
  const month = (short ? MONTHS_SHORT : MONTHS)[Number(m[2]) - 1];
  return `${d === 1 ? "1er" : d} ${month} ${m[1]}`;
}

export function frNumber(v: number, decimals = 0): string {
  return v.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).replace("-", "−");
}
export const signed = (v: number, decimals = 1) => (v > 0 ? "+" : "") + frNumber(v, decimals);
export const euro = (v: number, decimals = 2) => `${frNumber(v, decimals)} €`;

/** Jours entiers entre deux dates (calendrier local), jamais négatif. */
export function daysUntil(targetIso: string, now = new Date()): number {
  const [y, m, d] = targetIso.split("-").map(Number);
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((Date.UTC(y, m - 1, d) - a) / 86400000));
}

export const STATUS_LABEL: Record<Status, string> = {
  validee: "Candidat officiellement validé par le Conseil constitutionnel",
  declaree: "Candidature déclarée",
  investie: "Candidat investi par un parti",
  potentielle: "Candidature potentielle",
  retiree: "Candidature retirée",
};
export const STATUS_SHORT: Record<Status, string> = { validee: "Validée", declaree: "Déclarée", investie: "Investie", potentielle: "Potentielle", retiree: "Retirée" };

export const PROGRAMME_LABEL: Record<string, string> = {
  publie: "Programme publié", partiel: "Premières propositions publiées", en_cours: "Programme en cours de publication",
  non_publie: "Pas de programme complet publié", non_documente: "Programme non analysé dans cette version",
};

export const MARKER_LABEL: Record<string, string> = {
  chiffrage_candidat: "Chiffrage publié par le candidat", chiffrage_independant: "Chiffrage indépendant disponible",
  financement_non_precise: "Financement non précisé", loi_necessaire: "Loi nécessaire", revision_constitutionnelle: "Révision constitutionnelle nécessaire",
  referendum_envisage: "Référendum envisagé", dependance_ue: "Dépend d'un accord européen", accord_international: "Accord international nécessaire",
  calendrier_non_precise: "Calendrier non précisé", estimations_divergentes: "Estimations divergentes", donnees_insuffisantes: "Données insuffisantes",
};
export const DIMENSION_LABEL: Record<string, string> = {
  financier: "Financement", juridique: "Droit", institutionnel: "Institutions", operationnel: "Mise en œuvre", effets: "Effets attendus", preuves: "Éléments de preuve",
};
export const TYPE_LABEL: Record<string, string> = {
  baisse_prelevement: "Baisse de prélèvement", hausse_prelevement: "Hausse de prélèvement", reduction_depense: "Réduction de dépense", depense: "Dépense nouvelle",
  reforme_structurelle: "Réforme de structure", reforme_institutionnelle: "Réforme des institutions", europe: "Europe", epargne: "Épargne", revenu: "Revenus",
  investissement: "Investissement", international: "International",
};
export const CATEGORY_LABEL: Record<string, string> = { officiel: "Source officielle", presse: "Presse", reference: "Ouvrage de référence", candidat: "Document de campagne", sondage: "Sondage", statistique: "Statistique publique" };
export const NO_POSITION = "Aucune position documentée à ce jour.";

export const initials = (name: string) => name.split(/[\s-]+/).filter((w) => /^[A-ZÀ-Ý]/.test(w)).map((w) => w[0]).slice(0, 3).join("");
export const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
