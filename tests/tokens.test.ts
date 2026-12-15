import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildTokensCss } from "../scripts/build-tokens";

const root = path.resolve(__dirname, "..");
const tokens = JSON.parse(readFileSync(path.join(root, "design-system/tokens.json"), "utf8"));
const color = (k: string, mode: "light" | "dark") => (mode === "light" ? tokens.color[k].$value : tokens.color[k].$extensions?.dark ?? tokens.color[k].$value) as string;

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

// WCAG 2.2 AA : 4,5:1 pour le texte, 3:1 pour les bordures de contrôles et les éléments graphiques utiles.
const TEXT = ["ink", "ink-2", "muted", "edition", "ok", "warn", "err"];
const GROUNDS = ["paper", "surface", "surface-2"];
const PAIRS: [string, string, number][] = [
  ...TEXT.flatMap((t) => GROUNDS.map((g) => [t, g, 4.5] as [string, string, number])),
  ["accent-ink", "accent", 4.5], ["edition-ink", "edition", 4.5], ["warn", "warn-soft", 4.5], ["ink", "accent-soft", 4.5],
  ["line-strong", "paper", 3], ["line-strong", "surface-2", 3],
];

describe("jetons de design", () => {
  it("tokens.css est généré à partir de tokens.json et à jour", () => {
    expect(readFileSync(path.join(root, "design-system/tokens.css"), "utf8")).toBe(buildTokensCss(tokens));
  });
  for (const mode of ["light", "dark"] as const) {
    it.each(PAIRS)(`contraste ${mode} : %s sur %s ≥ %s`, (fg, bg, min) => {
      expect(contrast(color(fg, mode), color(bg, mode))).toBeGreaterThanOrEqual(min);
    });
  }
  // Logo.tsx lit les fichiers de brand/logo et remplace leurs couleurs par les jetons : il doit nommer ces couleurs.
  const ALLOW = ["Logo.tsx"];
  it("aucune couleur en dur dans le code de l'interface (src/)", () => {
    const files: string[] = [];
    const walk = (d: string) => { for (const f of readdirSync(d)) { const p = path.join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(tsx?|css)$/.test(f) && !ALLOW.includes(f)) files.push(p); } };
    walk(path.join(root, "src"));
    const hits = files.flatMap((f) => (readFileSync(f, "utf8").match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![\w-])|rgba?\(/g) ?? []).map((m) => `${path.relative(root, f)}: ${m}`));
    expect(hits).toEqual([]);
  });
});
