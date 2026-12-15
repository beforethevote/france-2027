import { describe, expect, it } from "vitest";
import { comparableQuestions, compareRow, filterCandidates, MAX_COMPARE, searchAll, toCsv, toggleCompare, trend } from "../src/lib/filters";
import { parseDataset } from "../src/lib/integrity";
import { NO_POSITION, daysUntil, frDate, frNumber, initials } from "../src/lib/format";
import { addQuestion, EMPTY, isBookmarked, parseNotebook, setNote, setStance, toggleBookmark } from "../src/lib/notebook";
import { readRaw } from "../scripts/load";

const d = parseDataset(readRaw()).data!;

describe("filtres des candidats", () => {
  it("classe par ordre alphabétique du nom de famille", () => {
    const names = filterCandidates(d.candidates, { status: "tous", coverage: "toutes", query: "" }).map((c) => c.sortKey);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "fr")));
    expect(names.length).toBe(d.candidates.length);
  });
  it("sépare les statuts", () => {
    const enLice = filterCandidates(d.candidates, { status: "en_lice", coverage: "toutes", query: "" });
    expect(enLice.every((c) => c.status === "declaree" || c.status === "investie" || c.status === "validee")).toBe(true);
    const retirees = filterCandidates(d.candidates, { status: "retiree", coverage: "toutes", query: "" });
    expect(retirees.length).toBeGreaterThan(0);
    expect(retirees.every((c) => c.withdrawn)).toBe(true);
  });
  it("cherche sans tenir compte des accents ni de la casse", () => {
    expect(filterCandidates(d.candidates, { status: "tous", coverage: "toutes", query: "melenchon" }).map((c) => c.id)).toEqual(["melenchon"]);
    expect(filterCandidates(d.candidates, { status: "tous", coverage: "toutes", query: "zzzz" })).toEqual([]);
  });
});

describe("sélection du comparateur", () => {
  it("ajoute, retire et plafonne à cinq candidats", () => {
    let s: string[] = [];
    for (const id of ["a", "b", "c", "d", "e", "f"]) s = toggleCompare(s, id);
    expect(s).toEqual(["a", "b", "c", "d", "e"]);
    expect(s.length).toBe(MAX_COMPARE);
    expect(toggleCompare(s, "c")).toEqual(["a", "b", "d", "e"]);
  });
  it("écrit « Aucune position documentée » au lieu de déduire une position", () => {
    const q = d.questions.find((x) => x.id === "q-age-retraite")!;
    const row = compareRow(q, ["melenchon", "arthaud"]);
    expect(row[0].documented).toBe(true);
    expect(row[0].sources.length).toBeGreaterThan(0);
    expect(row[1]).toMatchObject({ documented: false, summary: NO_POSITION, sources: [] });
  });
  it("ne garde que les questions documentées pour la sélection", () => {
    expect(comparableQuestions(d.questions, ["arthaud", "asselineau"])).toEqual([]);
    const both = comparableQuestions(d.questions, ["attal", "philippe"], "retraites", 2);
    expect(both.length).toBeGreaterThan(0);
    expect(both.every((q) => q.theme === "retraites")).toBe(true);
  });
});

describe("recherche globale", () => {
  it("trouve candidats, propositions, indicateurs et sources", () => {
    expect(searchAll(d, "retailleau").some((h) => h.kind === "candidat")).toBe(true);
    expect(searchAll(d, "csg").some((h) => h.kind === "proposition")).toBe(true);
    expect(searchAll(d, "dette publique").some((h) => h.kind === "indicateur")).toBe(true);
    expect(searchAll(d, "SRC-0001")[0]).toMatchObject({ kind: "source", id: "SRC-0001" });
    expect(searchAll(d, "a")).toEqual([]);
  });
});

describe("tendances et formats", () => {
  it("calcule les écarts à 5, 10 et 20 ans sur une série annuelle", () => {
    const dette = d.indicators.find((i) => i.id === "dette")!;
    expect(trend(dette, 5)).toBe(0.8);
    expect(trend(dette, 10)).toBe(18.7);
    expect(trend(dette, 20)).toBe(47.5);
  });
  it("refuse de calculer une tendance sur une projection ou une série irrégulière", () => {
    expect(trend(d.indicators.find((i) => i.id === "retraites-solde")!, 5)).toBeNull();
    expect(trend(d.indicators.find((i) => i.id === "immigres")!, 5)).toBeNull();
    expect(trend(d.indicators.find((i) => i.id === "smic")!, 5)).toBeNull();
  });
  it("formate dates et nombres en français", () => {
    expect(frDate("2027-04-18")).toBe("18 avril 2027");
    expect(frDate("2026-07-01")).toBe("1er juillet 2026");
    expect(frDate("2026-12-06", true)).toBe("6 déc. 2026");
    expect(frDate(null)).toBe("date non précisée");
    expect(frNumber(-5.1, 1)).toBe("−5,1");
    expect(initials("Jean-Luc Mélenchon")).toBe("JLM");
    expect(daysUntil("2027-04-18", new Date(2026, 11, 14))).toBe(125);
    expect(daysUntil("2020-01-01", new Date(2026, 11, 14))).toBe(0);
  });
  it("produit un CSV avec échappement", () => {
    expect(toCsv([["a", "b;c", 'd"e'], [1, null, undefined]])).toBe('a;"b;c";"d""e"\n1;;\n');
  });
});

describe("carnet de réflexion", () => {
  const at = "2026-12-14T10:00:00.000Z";
  it("garde, retire et journalise", () => {
    let n = toggleBookmark(EMPTY, "candidat", "attal", "Gabriel Attal", at);
    expect(isBookmarked(n, "candidat", "attal")).toBe(true);
    expect(n.history[0].text).toContain("Ajouté");
    n = toggleBookmark(n, "candidat", "attal", "Gabriel Attal", at);
    expect(isBookmarked(n, "candidat", "attal")).toBe(false);
    expect(n.history.length).toBe(2);
  });
  it("retient l'évolution d'un avis", () => {
    let n = setStance(EMPTY, "PROP-0001", "accord", "Mesure", at);
    n = setStance(n, "PROP-0001", "desaccord", "Mesure", at);
    expect(n.stances["PROP-0001"]).toBe("desaccord");
    expect(n.history[0].text).toContain("avant : plutôt d'accord");
    n = setStance(n, "PROP-0001", "desaccord", "Mesure", at);
    expect(n.stances["PROP-0001"]).toBeUndefined();
  });
  it("gère notes, questions et import", () => {
    let n = setNote(EMPTY, "candidat:attal", "à relire");
    expect(n.notes["candidat:attal"]).toBe("à relire");
    n = setNote(n, "candidat:attal", "  ");
    expect(n.notes).toEqual({});
    n = addQuestion(n, "  Qui finance ?  ", at);
    expect(n.openQuestions[0].text).toBe("Qui finance ?");
    expect(addQuestion(n, "   ", at)).toBe(n);
    expect(parseNotebook(JSON.stringify(n))).toEqual(n);
    expect(parseNotebook("{}")).toBeNull();
    expect(parseNotebook("pas du json")).toBeNull();
  });
});
