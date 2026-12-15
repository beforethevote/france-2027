import { describe, expect, it } from "vitest";
import { checkIntegrity, collectSourceRefs, parseDataset } from "../src/lib/integrity";
import { readdirSync } from "node:fs";
import { readRaw } from "../scripts/load";

const raw = readRaw();
const { data, issues } = parseDataset(raw);
const clone = () => parseDataset(JSON.parse(JSON.stringify(raw))).data!;

describe("données publiées", () => {
  it("respectent les schémas", () => { expect(issues).toEqual([]); expect(data).not.toBeNull(); });
  it("ne contiennent aucune erreur d'intégrité", () => { expect(checkIntegrity(data!).filter((i) => i.level === "erreur")).toEqual([]); });
  it("citent uniquement des sources du registre, et toutes les sources sont utilisées", () => {
    const ids = new Set(data!.sources.map((s) => s.id));
    const used = new Set(collectSourceRefs({ ...data, sources: [] }));
    for (const u of used) expect(ids.has(u)).toBe(true);
    for (const id of ids) expect(used.has(id)).toBe(true);
  });
  it("donnent à chaque source une adresse https, une date de consultation et un historique", () => {
    for (const s of data!.sources) { expect(s.url.startsWith("https://")).toBe(true); expect(s.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/); expect(s.verificationHistory.length).toBeGreaterThan(0); }
  });
  it("sourcent chaque position et chaque proposition", () => {
    for (const q of data!.questions) for (const p of q.positions) expect(p.sources.length).toBeGreaterThan(0);
    for (const p of data!.proposals) expect(p.sources.length).toBeGreaterThan(0);
  });
  it("ne dépassent pas cinq propositions phares par candidat", () => {
    const n: Record<string, number> = {};
    for (const p of data!.proposals) if (p.flagship) n[p.candidate] = (n[p.candidate] ?? 0) + 1;
    expect(Math.max(...Object.values(n))).toBeLessThanOrEqual(5);
  });
  it("ont un fichier pour chaque portrait crédité, et un crédit pour chaque fichier", () => {
    const files = readdirSync(new URL("../src/assets/portraits/", import.meta.url)).filter((f) => f.endsWith(".webp")).map((f) => f.replace(".webp", "")).sort();
    expect(files).toEqual(data!.candidates.filter((c) => c.portrait).map((c) => c.id).sort());
  });
  it("ne déclarent aucune candidature validée avant la liste officielle", () => { expect(data!.candidates.filter((c) => c.status === "validee")).toEqual([]); });
  it("ont des hypothèses de sondage qui totalisent 100", () => {
    for (const p of data!.polling.polls) for (const h of p.hypotheses) expect(Math.abs(h.results.reduce((a, r) => a + r.v, 0) - 100)).toBeLessThanOrEqual(1.5);
  });
});

describe("le contrôle détecte les anomalies", () => {
  it("source citée absente du registre", () => {
    const d = clone(); d.proposals[0].sources = ["SRC-9999"];
    expect(checkIntegrity(d).some((i) => i.level === "erreur" && i.message.includes("SRC-9999"))).toBe(true);
  });
  it("identifiant et adresse en double", () => {
    const d = clone(); d.sources.push({ ...d.sources[0] });
    const msgs = checkIntegrity(d).map((i) => i.message).join("\n");
    expect(msgs).toContain("identifiant en double");
    expect(msgs).toContain("adresse en double");
  });
  it("candidat ou thème inconnu", () => {
    const d = clone(); d.proposals[0].candidate = "inconnu"; d.questions[0].theme = "nulle-part";
    const msgs = checkIntegrity(d).map((i) => i.message).join("\n");
    expect(msgs).toContain("candidat inconnu : inconnu");
    expect(msgs).toContain("thème inconnu : nulle-part");
  });
  it("sixième proposition phare", () => {
    const d = clone(); const p = d.proposals.find((x) => x.candidate === "attal")!;
    d.proposals.push({ ...p, id: "PROP-9999", title: "Doublon de test" });
    expect(checkIntegrity(d).some((i) => i.message.includes("cinq au maximum"))).toBe(true);
  });
  it("sondage dont le total n'est pas 100", () => {
    const d = clone(); d.polling.polls[0].hypotheses[0].results[0].v = 80;
    expect(checkIntegrity(d).some((i) => i.file === "polling" && i.level === "erreur")).toBe(true);
  });
  it("schéma : date mal formée ou champ manquant", () => {
    const bad = JSON.parse(JSON.stringify(raw)); bad.sources[0].accessed = "14/12/2026"; delete bad.candidates[0].name;
    const r = parseDataset(bad);
    expect(r.data).toBeNull();
    expect(r.issues.map((i) => i.file)).toEqual(expect.arrayContaining(["sources", "candidates"]));
  });
});
