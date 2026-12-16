import type { Store } from "@/lib/data";

/** Les sections, regroupées en pages. Chaque section garde son ancre : les anciens liens restent valables. */
export const CHAPTERS = [
  { id: "accueil", label: "Accueil", sections: [["apercu", "Vue d'ensemble"], ["historique", "Chronologie"]] },
  { id: "pays", label: "Le pays", sections: [["chiffres", "La France en chiffres"]] },
  { id: "personnes", label: "Les candidats", sections: [["candidats", "Les candidats"], ["sondages", "Les sondages"]] },
  { id: "programmes", label: "Les propositions", sections: [["propositions", "Propositions phares"], ["questions", "Les grandes questions"], ["comparateur", "Le comparateur"], ["echiquier", "L'échiquier politique"], ["realite", "Promesses et réalité"], ["impact", "Ce que cela changerait"], ["finances", "Finances publiques"]] },
  { id: "mode-emploi", label: "Mode d'emploi", sections: [["pouvoirs", "Pouvoirs du président"], ["pratique", "Informations pratiques"]] },
  { id: "verifier", label: "Vérifier", sections: [["verifications", "Affirmations vérifiées"], ["sources", "Registre des sources"], ["journal", "Journal des mises à jour"], ["methode", "Méthode et couverture"]] },
  { id: "mon-carnet", label: "Mon carnet", sections: [["carnet", "Mon carnet"]] },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"] | "tout";
export const SECTIONS = CHAPTERS.flatMap((c) => c.sections.map(([id, label]) => ({ id: id as string, label: label as string, chapter: c })));
export const sectionOf = (anchor: string) => SECTIONS.find((s) => s.id === anchor);

/** Ce que contient chaque section, compté dans les données. */
export function sectionCounts(s: Store): Record<string, string> {
  const positions = s.questions.reduce((a, q) => a + q.positions.length, 0);
  return {
    apercu: "Derniers faits, échéances, déroulé du scrutin", historique: `${s.timeline.events.length} événements datés`,
    chiffres: `${s.indicators.length} indicateurs publics`, candidats: `${s.candidates.length} fiches`, sondages: `${s.polling.polls.length} tableaux, avec leurs limites`,
    propositions: `${s.proposals.length} mesures, huit rubriques chacune`, questions: `${s.questions.length} questions, ${positions} positions`, comparateur: "De deux à cinq candidats côte à côte",
    echiquier: `${s.themes.dimensions.length} axes, sans carte ni score`, realite: "Argent, droit, institutions", impact: "Quatre simulateurs", finances: `${s.publicFinances.commitments.length} trajectoires budgétaires`,
    pouvoirs: `${s.institutions.pathways.length} voies pour appliquer une promesse`, pratique: "S'inscrire, voter, donner procuration",
    verifications: `${s.factChecks.items.length} affirmations recoupées`, sources: `${s.sources.length} documents lus`, journal: "Ce qui a changé, et quand", methode: "Règles suivies et manques",
    carnet: "Vos fiches et notes, dans ce navigateur",
  };
}
