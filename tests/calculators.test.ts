import { describe, expect, it } from "vitest";
import { csgScenario, currentLegalAgeMonths, currentQuarters, formatAge, RETIREMENT_RULES, retirementDiff, smicScenario, vatScenario } from "../src/lib/calculators";

describe("âge légal en vigueur (fiche Service-Public du 27 février 2026)", () => {
  it("suit le tableau par génération", () => {
    expect(currentLegalAgeMonths(1964)).toBe(62 * 12 + 9);
    expect(currentLegalAgeMonths(1965, 2)).toBe(62 * 12 + 9);
    expect(currentLegalAgeMonths(1965, 4)).toBe(63 * 12);
    expect(currentLegalAgeMonths(1966)).toBe(63 * 12 + 3);
    expect(currentLegalAgeMonths(1967)).toBe(63 * 12 + 6);
    expect(currentLegalAgeMonths(1968)).toBe(63 * 12 + 9);
    expect(currentLegalAgeMonths(1969)).toBe(64 * 12);
    expect(currentLegalAgeMonths(1990)).toBe(64 * 12);
  });
  it("ne renvoie rien hors du champ de la source", () => {
    expect(currentLegalAgeMonths(1960)).toBeNull();
    expect(currentLegalAgeMonths(NaN)).toBeNull();
    expect(currentQuarters(1963)).toBeNull();
  });
  it("donne la durée d'assurance", () => {
    expect(currentQuarters(1964)).toBe(170);
    expect(currentQuarters(1965, 6)).toBe(171);
    expect(currentQuarters(1970)).toBe(172);
  });
  it("écrit les âges en clair", () => {
    expect(formatAge(753)).toBe("62 ans et 9 mois");
    expect(formatAge(768)).toBe("64 ans");
  });
  it("calcule l'écart avec les âges cibles sans en inventer", () => {
    const rule = (c: string) => RETIREMENT_RULES.find((r) => r.candidate === c)!;
    expect(retirementDiff(rule("melenchon"), 768)).toEqual({ min: -48, max: -48 });
    expect(retirementDiff(rule("lisnard"), 768)).toEqual({ min: 12, max: 12 });
    expect(retirementDiff(rule("le-pen"), 768)).toEqual({ min: -48, max: -24 });
    expect(retirementDiff(rule("attal"), 768)).toBeNull();
  });
});

describe("Smic à 1 700 € net", () => {
  it("calcule le gain à temps plein", () => {
    const r = smicScenario(1);
    expect(r.monthly).toBe(222.07);
    expect(r.yearly).toBe(2664.84);
    expect(r.pct).toBeCloseTo(15.03, 1);
  });
  it("applique le prorata et borne la quotité", () => {
    expect(smicScenario(0.5).monthly).toBeCloseTo(111.03, 1);
    expect(smicScenario(2).after).toBe(1700);
    expect(smicScenario(-1).after).toBe(0);
  });
});

describe("suppression de la CSG plafonnée à 270 €", () => {
  it("applique le taux et l'assiette", () => {
    const r = csgScenario(2000);
    expect(r.csg).toBeCloseTo(180.78, 2);
    expect(r.gain).toBe(r.csg);
    expect(r.capped).toBe(false);
  });
  it("plafonne le gain", () => {
    const r = csgScenario(5000);
    expect(r.gain).toBe(270);
    expect(r.capped).toBe(true);
    expect(r.yearly).toBe(3240);
  });
  it("résiste aux saisies vides ou négatives", () => {
    expect(csgScenario(NaN).gain).toBe(0);
    expect(csgScenario(-100).gain).toBe(0);
  });
});

describe("TVA sur l'énergie de 20 % à 5,5 %", () => {
  it("calcule l'économie sur une facture entièrement taxée à 20 %", () => {
    const r = vatScenario(1200);
    expect(r.saving).toBe(145);
    expect(r.after).toBe(1055);
    expect(r.pct).toBeCloseTo(12.08, 2);
  });
  it("tient compte de la part taxée et de la répercussion", () => {
    expect(vatScenario(1200, 0.5).saving).toBe(72.5);
    expect(vatScenario(1200, 1, 0.5).saving).toBe(72.5);
    expect(vatScenario(1200, 1, 0).saving).toBe(0);
    expect(vatScenario(0).pct).toBe(0);
  });
});

describe("écriture des durées", () => {
  it("accorde au singulier", () => {
    expect(formatAge(12)).toBe("1 an");
    expect(formatAge(9)).toBe("9 mois");
    expect(formatAge(15)).toBe("1 an et 3 mois");
  });
});
