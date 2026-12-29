import { describe, expect, it } from "vitest";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { archiveHtml, assemble, frDate, releaseNotes } from "../scripts/archives";

const page = "<!DOCTYPE html><html><head><title>t</title></head><body><div id=\"root\"></div></body></html>";
const snap = { date: "2026-12-14", published: "2026-12-16", tag: "donnees-2026-12-14" };

describe("versions archivées", () => {
  it("écrivent les dates en français", () => { expect(frDate("2027-03-01")).toBe("1er mars 2027"); expect(frDate("2026-12-14T10:00:00Z")).toBe("14 décembre 2026"); });
  it("ajoutent le bandeau et l'exclusion des moteurs de recherche", () => {
    const html = archiveHtml(page, snap);
    expect(html).toContain('<meta name="robots" content="noindex" />');
    expect(html).toContain("Version archivée");
    expect(html).toContain("données du 14 décembre 2026, publiée le 16 décembre 2026");
    expect(html).toContain('href="../../"');
    expect(html.indexOf("Version archivée")).toBeLessThan(html.indexOf('id="root"'));
  });
  it("assemblent les instantanés, du plus récent au plus ancien", () => {
    const src = mkdtempSync(join(tmpdir(), "arch-src-")), dist = mkdtempSync(join(tmpdir(), "arch-dist-"));
    for (const [date, published] of [["2026-12-14", "2026-12-16T09:00:00Z"], ["2026-12-18", "2026-12-18T17:30:00Z"]]) {
      mkdirSync(join(src, date));
      writeFileSync(join(src, date, "index.html"), page);
      writeFileSync(join(src, date, "archive.json"), JSON.stringify({ date, published, tag: `donnees-${date}` }));
    }
    const list = assemble(src, dist);
    expect(list.map((s) => s.date)).toEqual(["2026-12-18", "2026-12-14"]);
    expect(JSON.parse(readFileSync(join(dist, "archives", "index.json"), "utf8"))).toEqual([{ date: "2026-12-18", published: "2026-12-18" }, { date: "2026-12-14", published: "2026-12-16" }]);
    expect(readFileSync(join(dist, "archives", "2026-12-14", "index.html"), "utf8")).toContain("Version archivée");
    expect(readFileSync(join(dist, "archives", "index.html"), "utf8")).toContain("releases/tag/donnees-2026-12-18");
  });
  it("tirent les notes de version du journal", () => {
    const notes = releaseNotes("2026-12-14", [{ date: "2026-12-14", title: "Première version", details: ["Un", "Deux"] }]);
    expect(notes).toContain("### Première version");
    expect(notes).toContain("- Deux");
  });
});
