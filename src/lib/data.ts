import sources from "@data/sources.json";
import candidates from "@data/candidates.json";
import parties from "@data/parties.json";
import themes from "@data/themes.json";
import questions from "@data/questions.json";
import programmes from "@data/programmes.json";
import proposals from "@data/proposals.json";
import publicFinances from "@data/public-finances.json";
import indicators from "@data/france-indicators.json";
import factChecks from "@data/fact-checks.json";
import polling from "@data/polling.json";
import changelog from "@data/changelog.json";
import election from "@data/election.json";
import institutions from "@data/institutions.json";
import timeline from "@data/timeline.json";
import { parseDataset } from "./integrity";
import type { Dataset, Candidate, Source, Proposal } from "@/types/schemas";

export const RAW = { sources, candidates, parties, themes, questions, programmes, proposals, publicFinances, indicators, factChecks, polling, changelog, election, institutions, timeline };

export type Store = Dataset & {
  source: (id: string) => Source | undefined;
  candidate: (id: string) => Candidate | undefined;
  proposal: (id: string) => Proposal | undefined;
  themeLabel: (id: string) => string;
  lastUpdate: string;
  detailed: Candidate[];
  active: Candidate[];
};

/** Valide les données au démarrage ; lève une erreur lisible si un fichier est invalide. */
export function loadStore(): Store {
  const { data, issues } = parseDataset(RAW);
  if (!data) throw new Error("Données invalides : " + issues.slice(0, 5).map((i) => `${i.file} (${i.message})`).join(" ; "));
  const sMap = new Map(data.sources.map((s) => [s.id, s]));
  const cMap = new Map(data.candidates.map((c) => [c.id, c]));
  const pMap = new Map(data.proposals.map((p) => [p.id, p]));
  const tMap = new Map(data.themes.themes.map((t) => [t.id, t.label]));
  const active = data.candidates.filter((c) => c.status !== "retiree");
  return {
    ...data,
    source: (id) => sMap.get(id), candidate: (id) => cMap.get(id), proposal: (id) => pMap.get(id),
    themeLabel: (id) => tMap.get(id) ?? id,
    lastUpdate: data.changelog.map((c) => c.date).sort().at(-1) ?? data.election.verified,
    detailed: active.filter((c) => c.coverage === "detaillee"),
    active,
  };
}
