import { z } from "zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date attendue au format AAAA-MM-JJ");
const srcId = z.string().regex(/^SRC-\d{4}$/);
const srcIds = z.array(srcId);
const text = z.string().min(1);

export const STATUSES = ["validee", "declaree", "investie", "potentielle", "retiree"] as const;
export const PROGRAMME_STATUSES = ["publie", "partiel", "en_cours", "non_publie", "non_documente"] as const;
export const PATHS = ["loi_ordinaire", "loi_finances", "revision_constitutionnelle", "referendum_art11", "union_europeenne", "decret", "decision_executif"] as const;
export const MARKERS = ["chiffrage_candidat", "chiffrage_independant", "financement_non_precise", "loi_necessaire", "revision_constitutionnelle", "referendum_envisage", "dependance_ue", "accord_international", "calendrier_non_precise", "estimations_divergentes", "donnees_insuffisantes"] as const;
export const ANALYSIS_DIMENSIONS = ["financier", "juridique", "institutionnel", "operationnel", "effets", "preuves"] as const;

export const SourceSchema = z.object({
  id: srcId, title: text, author: z.string().nullable(), organisation: text, url: z.string().url(), archivedUrl: z.string().url().nullable(),
  published: date.nullable(), accessed: date, category: z.enum(["officiel", "presse", "reference", "candidat", "sondage", "statistique"]), primary: z.boolean(),
  candidates: z.array(z.string()), themes: z.array(z.string()), proposalIds: z.array(z.string()), reference: z.string().nullable(),
  excerpt: z.string().nullable(), limitations: z.string().nullable(), corrections: z.array(z.object({ date, text })),
  verificationHistory: z.array(z.object({ date, result: text })).min(1),
  /** Série éditoriale à laquelle la source appartient (par exemple une suite d'entretiens). */
  series: z.string().optional(),
});

/** Crédit du portrait. L'image détourée est dans src/assets/portraits/<id>.webp. */
export const PortraitSchema = z.object({ author: text, year: z.number().int().nullable(), licence: text, licenceUrl: z.string().url().nullable(), source: z.string().url() });

export const CandidateSchema = z.object({
  id: text, name: text, sortKey: text, party: z.string().nullable(), family: text, familyNote: z.string().nullable(),
  status: z.enum(STATUSES), statusNote: z.string().nullable(), announced: date.nullable(), roles: z.string().nullable(),
  programme: z.object({ status: z.enum(PROGRAMME_STATUSES), title: z.string().nullable(), date: date.nullable(), note: z.string().nullable(), sources: srcIds }),
  website: z.string().url().nullable(), coverage: z.enum(["detaillee", "essentielle"]), sources: srcIds.min(1), verified: date,
  philosophy: z.string().nullable(), priorities: z.array(z.string()),
  record: z.array(z.object({ text, sources: srcIds })),
  evolutions: z.array(z.object({ topic: text, before: text, after: text, beforeDate: z.string(), afterDate: z.string(), explanation: text, sources: srcIds.min(1) })),
  analyses: z.array(z.unknown()), openQuestions: z.array(z.string()), withdrawn: date.nullable(), portrait: PortraitSchema.nullable(),
});

export const PartySchema = z.object({ id: text, name: text, candidates: z.array(z.string()).min(1), sources: srcIds });

export const ThemesSchema = z.object({
  themes: z.array(z.object({ id: text, label: text, scope: text })),
  dimensions: z.array(z.object({ id: text, label: text, poleA: text, poleB: text, questions: z.array(z.string()) })),
  geoLabels: z.record(z.string(), z.string()), ukNote: text,
});

export const QuestionSchema = z.object({
  id: text, theme: text, text, context: text, contextSources: srcIds, indicators: z.array(z.string()),
  positions: z.array(z.object({ candidate: text, summary: text, measures: z.array(z.string()), sources: srcIds.min(1), verified: date })),
});

export const ProgrammeSchema = z.object({
  candidate: text, status: z.enum(PROGRAMME_STATUSES), title: z.string().nullable(), date: date.nullable(), note: z.string().nullable(),
  website: z.string().url().nullable(), sources: srcIds, verified: date,
});

export const ProposalSchema = z.object({
  id: z.string().regex(/^PROP-\d{4}$/), candidate: text, theme: text, title: text, short: text, type: text, path: z.enum(PATHS), flagship: z.boolean(),
  datePublished: date.nullable(), verified: date, what: text, problem: text, how: text, who: text, requires: text, cost: text,
  unknown: z.array(z.string()), markers: z.array(z.enum(MARKERS)),
  analysis: z.object({ financier: z.string(), juridique: z.string(), institutionnel: z.string(), operationnel: z.string(), effets: z.string(), preuves: z.string() }).partial(),
  sources: srcIds.min(1),
});

const point = z.object({ x: z.string(), y: z.number() });
export const IndicatorSchema = z.object({
  id: text, theme: text, label: text, unit: text, decimals: z.number().int().min(0).max(3), definition: text,
  latest: z.object({ v: z.number(), period: text, note: z.string().nullable().optional() }),
  series: z.array(point).nullable(), seriesPeriod: z.string().nullable(), chart: z.enum(["line", "bar"]).nullable(),
  reference: z.object({ y: z.number(), label: text }).nullable(), irregular: z.boolean(), projection: z.boolean(),
  extraSeries: z.object({ label: text, period: text, points: z.array(point), sources: srcIds }).nullable(),
  comparison: z.object({ period: text, note: z.string().nullable(), unit: text, values: z.array(z.object({ geo: text, v: z.number() })), sources: srcIds.min(1) }).nullable(),
  breakdown: z.object({ label: text, items: z.array(z.object({ label: text, v: z.number() })) }).nullable().optional(),
  facts: z.array(z.object({ label: text, value: text, sources: srcIds.min(1) })),
  sources: srcIds.min(1), limits: text, verified: date,
});

export const PublicFinancesSchema = z.object({
  intro: text, independent: text, verified: date,
  keyFigures: z.array(z.object({ label: text, value: text, note: text, sources: srcIds.min(1) })),
  commitments: z.array(z.object({ candidate: text, trajectory: text, savings: text, taxes: text, spending: text, rule: text, costing: text, sources: srcIds.min(1) })),
});

export const PollingSchema = z.object({
  intro: text, caveats: z.array(text), verified: date,
  polls: z.array(z.object({
    id: text, institute: text, sponsors: text, round: z.union([z.literal(1), z.literal(2)]), fieldStart: date, fieldEnd: date, published: date.nullable(),
    sample: z.number().int().positive(), sampleNote: text, method: text, margin: text, sources: srcIds.min(1), limits: text,
    hypotheses: z.array(z.object({ id: text, label: text, base: z.number().nullable(), results: z.array(z.object({ candidate: text, v: z.number().min(0).max(100) })).min(2) })).min(1),
  })),
});

export const FactChecksSchema = z.object({
  note: text, verdicts: z.record(z.string(), z.string()),
  items: z.array(z.object({
    id: z.string().regex(/^FC-\d{4}$/), candidate: text, theme: text, date, claim: text, claimSources: srcIds.min(1), verdict: text, finding: text,
    evidenceSources: srcIds, limits: text, verified: date,
  })),
});

export const ChangelogSchema = z.array(z.object({ date, type: z.enum(["creation", "ajout", "mise_a_jour", "correction", "retrait"]), title: text, details: z.array(text), affected: z.array(z.string()) }));

/** `key` : le fait à retenir, repris tel quel du texte. */
const cited = z.object({ title: text, key: z.string().optional(), text, sources: srcIds.min(1) });
export const ElectionSchema = z.object({
  firstRound: date, secondRound: date, datesNote: text, datesSources: srcIds.min(1), verified: date,
  milestones: z.array(z.object({ date, label: text, status: z.enum(["fait", "prevu"]), sources: srcIds.min(1) })),
  howItWorks: z.array(cited), practical: z.array(cited),
  links: z.array(z.object({ label: text, source: srcId, url: z.string().url() })), linksNote: text,
});

export const InstitutionsSchema = z.object({
  intro: text, verified: date,
  actors: z.array(z.object({ id: text, label: text, role: text, quotes: z.array(text), limits: text, sources: srcIds.min(1) })),
  pathways: z.array(z.object({ id: z.enum(PATHS), label: text, summary: text, steps: z.array(z.object({ title: text, text })), depends: text, verified: z.enum(["complet", "partiel"]), verifiedNote: z.string().nullable(), sources: srcIds.min(1) })),
});

export const TimelineSchema = z.object({
  types: z.record(z.string(), z.string()),
  events: z.array(z.object({ id: text, date, type: text, text, candidates: z.array(z.string()), sources: srcIds.min(1), note: z.string().nullable() })),
});

export const SCHEMAS = {
  sources: z.array(SourceSchema), candidates: z.array(CandidateSchema), parties: z.array(PartySchema), themes: ThemesSchema,
  questions: z.array(QuestionSchema), programmes: z.array(ProgrammeSchema), proposals: z.array(ProposalSchema),
  publicFinances: PublicFinancesSchema, indicators: z.array(IndicatorSchema), factChecks: FactChecksSchema, polling: PollingSchema,
  changelog: ChangelogSchema, election: ElectionSchema, institutions: InstitutionsSchema, timeline: TimelineSchema,
} as const;

export type Source = z.infer<typeof SourceSchema>;
export type Candidate = z.infer<typeof CandidateSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Proposal = z.infer<typeof ProposalSchema>;
export type Indicator = z.infer<typeof IndicatorSchema>;
export type Poll = z.infer<typeof PollingSchema>["polls"][number];
export type Dataset = { [K in keyof typeof SCHEMAS]: z.infer<(typeof SCHEMAS)[K]> };
export type Status = (typeof STATUSES)[number];
export type PathId = (typeof PATHS)[number];
