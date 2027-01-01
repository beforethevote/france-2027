// Calculateurs de la section « Ce que cela changerait ».
// Chaque fonction est pure : mêmes entrées, mêmes sorties, aucune donnée transmise.

/** Âge légal de départ en vigueur (loi de financement de la sécurité sociale pour 2026), en mois.
 *  Source : Service-Public.fr, fiche du 27 février 2026. Renvoie null hors du champ de la fiche. */
export function currentLegalAgeMonths(birthYear: number, birthMonth = 6): number | null {
  if (!Number.isInteger(birthYear) || birthYear < 1964) return null;
  if (birthYear === 1964) return 62 * 12 + 9;
  if (birthYear === 1965) return birthMonth <= 3 ? 62 * 12 + 9 : 63 * 12;
  if (birthYear === 1966) return 63 * 12 + 3;
  if (birthYear === 1967) return 63 * 12 + 6;
  if (birthYear === 1968) return 63 * 12 + 9;
  return 64 * 12;
}
/** Durée d'assurance requise (trimestres) selon la même fiche. */
export function currentQuarters(birthYear: number, birthMonth = 6): number | null {
  if (!Number.isInteger(birthYear) || birthYear < 1964) return null;
  if (birthYear === 1964) return 170;
  if (birthYear === 1965) return birthMonth <= 3 ? 170 : 171;
  return 172;
}
export const formatAge = (months: number) => { const y = Math.floor(months / 12), m = months % 12; const ys = `${y} an${y > 1 ? "s" : ""}`; return m ? (y ? `${ys} et ${m} mois` : `${m} mois`) : ys; };

export type RetirementRule = { candidate: string; minMonths: number | null; maxMonths: number | null; label: string; caveat: string };
/** Âges cibles documentés dans les programmes. Les calendriers de transition ne sont pas publiés :
 *  ces âges ne sont donc pas « l'âge qui s'appliquerait à une génération donnée ». */
export const RETIREMENT_RULES: RetirementRule[] = [
  { candidate: "attal", minMonths: null, maxMonths: null, label: "Plus d'âge légal : départ selon la durée de cotisation", caveat: "Durée de cotisation requise non précisée dans la partie lue du programme." },
  { candidate: "le-pen", minMonths: 720, maxMonths: 744, label: "Entre 60 et 62 ans selon l'âge d'entrée dans la vie active", caveat: "60 ans avec 40 annuités pour un début avant 20 ans ; 62 ans pour un début après 23 ans ; paliers intermédiaires non détaillés dans la source." },
  { candidate: "lisnard", minMonths: 780, maxMonths: 780, label: "Âge légal porté à 65 ans", caveat: "Calendrier de montée en charge non précisé." },
  { candidate: "melenchon", minMonths: 720, maxMonths: 720, label: "60 ans à taux plein avec 40 annuités", caveat: "Calendrier non précisé dans la source consultée." },
  { candidate: "philippe", minMonths: 780, maxMonths: 780, label: "65 ans et 45 ans de cotisation", caveat: "Atteints « progressivement », « en moins de dix ans » ; un Français sur trois pourrait partir avant 65 ans selon le candidat." },
  { candidate: "retailleau", minMonths: 756, maxMonths: 756, label: "Départ possible dès 63 ans ; taux plein garanti à 65 ans", caveat: "Calendrier non précisé ; programme en cours d'élaboration." },
];
export function retirementDiff(rule: RetirementRule, currentMonths: number): { min: number; max: number } | null {
  if (rule.minMonths == null || rule.maxMonths == null) return null;
  return { min: rule.minMonths - currentMonths, max: rule.maxMonths - currentMonths };
}

/** Smic : montant net mensuel en vigueur depuis le 1er décembre 2026 et montant proposé. */
export const SMIC_NET = 1501.94;
export const SMIC_PROPOSED = 1700;
export function smicScenario(workShare: number, current = SMIC_NET, proposed = SMIC_PROPOSED) {
  const f = Math.min(1, Math.max(0, workShare));
  const now = round2(current * f), after = round2(proposed * f);
  return { now, after, monthly: round2(after - now), yearly: round2((after - now) * 12), pct: current ? ((proposed - current) / current) * 100 : 0 };
}

/** Suppression de la CSG sur les revenus d'activité, plafonnée (proposition de G. Attal).
 *  Le taux et l'assiette sont des hypothèses modifiables, non tirées des sources consultées. */
export function csgScenario(grossMonthly: number, rate = 0.092, base = 0.9825, cap = 270) {
  const g = Math.max(0, grossMonthly || 0);
  const csg = g * base * rate;
  const gain = Math.min(csg, cap);
  return { csg: round2(csg), gain: round2(gain), capped: csg > cap, yearly: round2(gain * 12) };
}

/** Baisse de la TVA sur l'énergie de `fromRate` à `toRate` (proposition de M. Le Pen).
 *  `share` : part de la facture soumise au taux de départ ; `passThrough` : part de la baisse répercutée au client. */
export function vatScenario(annualBill: number, share = 1, passThrough = 1, fromRate = 0.2, toRate = 0.055) {
  const bill = Math.max(0, annualBill || 0);
  const s = Math.min(1, Math.max(0, share)), p = Math.min(1, Math.max(0, passThrough));
  const taxedPart = bill * s;
  const fullCut = taxedPart - (taxedPart / (1 + fromRate)) * (1 + toRate);
  const saving = fullCut * p;
  return { saving: round2(saving), after: round2(bill - saving), pct: bill ? (saving / bill) * 100 : 0 };
}

const round2 = (v: number) => Math.round(v * 100) / 100;
