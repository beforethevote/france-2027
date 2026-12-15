import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const FILES = {
  sources: "sources.json", candidates: "candidates.json", parties: "parties.json", themes: "themes.json", questions: "questions.json",
  programmes: "programmes.json", proposals: "proposals.json", publicFinances: "public-finances.json", indicators: "france-indicators.json",
  factChecks: "fact-checks.json", polling: "polling.json", changelog: "changelog.json", election: "election.json", institutions: "institutions.json", timeline: "timeline.json",
} as const;
export const dataPath = (k: keyof typeof FILES) => join(ROOT, "data", FILES[k]);
export function readRaw() {
  return Object.fromEntries((Object.keys(FILES) as (keyof typeof FILES)[]).map((k) => [k, JSON.parse(readFileSync(dataPath(k), "utf8"))])) as Record<keyof typeof FILES, unknown>;
}
