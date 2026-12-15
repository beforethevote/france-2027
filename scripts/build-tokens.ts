/**
 * Génère design-system/tokens.css à partir de design-system/tokens.json (source unique).
 *   npm run tokens          écrit le fichier
 *   npm run tokens -- --check   échoue si le fichier n'est pas à jour (utilisé par les tests)
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "design-system/tokens.json");
const OUT = path.join(root, "design-system/tokens.css");

type Tok = { $value: unknown; $type?: string; $description?: string; $extensions?: Record<string, string> };
const isTok = (v: unknown): v is Tok => typeof v === "object" && v !== null && "$value" in v;
const entries = (g: Record<string, unknown>) => Object.entries(g).filter(([k, v]) => !k.startsWith("$") && isTok(v)) as [string, Tok][];

export function buildTokensCss(json: Record<string, Record<string, unknown>>): string {
  const colors = entries(json.color);
  const generic = new Set(["serif", "sans-serif", "monospace", "system-ui", "ui-monospace", "ui-serif", "ui-sans-serif", "-apple-system"]);
  const fam = (v: unknown) => (v as string[]).map((f) => (generic.has(f) || !/[\s-]/.test(f) ? f : `"${f}"`)).join(", ");
  const light = colors.map(([k, t]) => `  --${k}: ${t.$value};`).join("\n");
  const dark = colors.map(([k, t]) => `  --${k}: ${t.$extensions?.dark ?? t.$value};`).join("\n");
  const fonts = entries(json.font).map(([k, t]) => `  --ff-${k}: ${fam(t.$value)};`).join("\n");
  const radius = entries(json.radius).map(([k, t]) => `  --r-${k}: ${t.$value};`).join("\n");
  const rule = entries(json.rule).map(([k, t]) => `  --rule-${k}: ${t.$value};`).join("\n");
  const motion = entries(json.motion).map(([k, t]) => `  --motion-${k}: ${Array.isArray(t.$value) ? `cubic-bezier(${t.$value.join(", ")})` : t.$value};`).join("\n");
  const layout = entries(json.layout).map(([k, t]) => `  --layout-${k}: ${t.$value};`).join("\n");
  const text = entries(json.text);
  const textVars = text.map(([k, t]) => `  --text-${k}-size: ${t.$extensions?.mobile};\n  --text-${k}-lh: ${t.$extensions?.lineHeight};`).join("\n");
  const textDesk = text.map(([k, t]) => `    --text-${k}-size: ${t.$value};`).join("\n");
  const textCls = text.map(([k, t]) => `  .t-${k} { font-family: var(--ff-${t.$extensions?.family}); font-size: var(--text-${k}-size); line-height: var(--text-${k}-lh); font-weight: ${t.$extensions?.weight}; }`).join("\n");
  const theme = colors.map(([k]) => `  --color-${k}: var(--${k});`).join("\n");
  const sq = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"].map((s) => `  --radius-${s}: var(--r-none);`).join("\n");
  const flat = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"].map((s) => `  --shadow-${s}: 0 0 #0000;`).join("\n");

  return `/* GÉNÉRÉ par scripts/build-tokens.ts depuis design-system/tokens.json. Ne pas modifier à la main : npm run tokens */

:root {
${light}
${fonts}
${radius}
${rule}
${motion}
${layout}
${textVars}
}
@media (min-width: 640px) {
  :root {
${textDesk}
  }
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${dark.replace(/^/gm, "  ")}
  }
}
:root[data-theme="dark"] {
${dark}
}
/* Impression : toujours encre sur papier. */
@media print {
  :root, :root[data-theme="dark"] {
${light.split("\n").filter((l) => /^  --[a-z0-9-]+: #/.test(l)).map((l) => "  " + l).join("\n")}
  }
}

/* Tailwind : utilitaires de couleur (bg-ink, text-muted, border-line…), polices, angles droits, pas d'ombre. */
@theme inline {
${theme}
  --font-serif: var(--ff-serif);
  --font-sans: var(--ff-sans);
  --font-mono: var(--ff-mono);
${sq}
${flat}
}

@layer components {
${textCls}
}
`;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const css = buildTokensCss(JSON.parse(readFileSync(SRC, "utf8")));
  if (process.argv.includes("--check")) {
    const cur = readFileSync(OUT, "utf8");
    if (cur !== css) { console.error("design-system/tokens.css n'est pas à jour : lancez npm run tokens"); process.exit(1); }
    console.log("tokens.css à jour");
  } else { writeFileSync(OUT, css); console.log("design-system/tokens.css écrit"); }
}
