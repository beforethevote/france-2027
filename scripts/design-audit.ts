/**
 * Contrôle du système de design (design-system/GOVERNANCE.md).
 *   npm run design-audit
 * Vérifie : jetons valides, aucune valeur en dur, réutilisation des composants, règles d'accessibilité statiques.
 * Sort en erreur (code 1) s'il y a au moins une erreur ; les avertissements sont seulement affichés.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildTokensCss } from "./build-tokens";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
type Finding = { level: "erreur" | "avertissement"; rule: string; where: string; detail: string };
const out: Finding[] = [];
const err = (rule: string, where: string, detail: string) => out.push({ level: "erreur", rule, where, detail });
const warn = (rule: string, where: string, detail: string) => out.push({ level: "avertissement", rule, where, detail });

/* 1. Jetons ------------------------------------------------------------------------------------ */
const tokens = JSON.parse(readFileSync(path.join(root, "design-system/tokens.json"), "utf8"));
const HEX = /^#[0-9A-F]{6}$/;
if (!/^\d+\.\d+\.\d+$/.test(tokens.$extensions?.version ?? "")) err("jetons", "tokens.json", "$extensions.version doit être une version MAJEUR.MINEUR.CORRECTIF");
for (const [k, t] of Object.entries<Record<string, any>>(tokens.color)) {
  if (k.startsWith("$")) continue;
  if (!HEX.test(t.$value)) err("jetons", `color.${k}`, `valeur claire « ${t.$value} » : attendu #RRGGBB en majuscules`);
  if (!HEX.test(t.$extensions?.dark ?? "")) err("jetons", `color.${k}`, "valeur sombre manquante ou invalide ($extensions.dark)");
  if (!t.$description) warn("jetons", `color.${k}`, "pas de $description : dites à quoi sert la couleur");
}
for (const [k, t] of Object.entries<Record<string, any>>(tokens.text)) {
  if (k.startsWith("$")) continue;
  const e = t.$extensions ?? {};
  if (!e.mobile || !e.lineHeight || !e.weight || !["serif", "sans"].includes(e.family)) err("jetons", `text.${k}`, "mobile, lineHeight, weight et family (serif|sans) sont obligatoires");
}
if (readFileSync(path.join(root, "design-system/tokens.css"), "utf8") !== buildTokensCss(tokens)) err("jetons", "design-system/tokens.css", "pas à jour : lancez npm run tokens");

/* 2 à 4. Code de l'interface ------------------------------------------------------------------- */
const files: string[] = [];
const walk = (d: string) => { for (const f of readdirSync(d)) { const p = path.join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(tsx?|css)$/.test(f)) files.push(p); } };
walk(path.join(root, "src"));

// Fichiers qui ont une bonne raison de nommer une valeur : chacun est justifié ici.
const ALLOW: Record<string, string[]> = {
  "src/components/Logo.tsx": ["couleur"], // remplace les couleurs des fichiers du logo par des jetons
  "src/fonts.ts": ["police"], // seul endroit qui charge les polices
  "src/lib/format.ts": ["position"], // définit le texte exact « Aucune position documentée à ce jour. »
  "src/sections/About.tsx": ["position"], // la méthode explique ce que veut dire cette phrase
};
const allowed = (rel: string, rule: string) => ALLOW[rel]?.includes(rule);

const RULES: { rule: string; level: Finding["level"]; re: RegExp; detail: string; only?: RegExp }[] = [
  { rule: "couleur", level: "erreur", re: /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![\w-])|\brgba?\(|\bhsla?\(|\boklch\(/g, detail: "couleur en dur : utilisez un jeton (text-ink, var(--edition)…)" },
  { rule: "couleur", level: "erreur", re: /\b(?:bg|text|border|fill|stroke|ring|outline|decoration)-(?:red|blue|green|gray|grey|slate|zinc|neutral|stone|black|white|yellow|amber|orange)(?:-\d{2,3})?\b/g, detail: "couleur Tailwind hors jetons" },
  { rule: "police", level: "erreur", re: /font-family:\s*(?![\s]|var\()|fontFamily\s*:/g, detail: "police en dur : utilisez font-serif, font-sans ou var(--ff-…)" },
  { rule: "ombre", level: "erreur", re: /\bshadow-\[|box-shadow\s*:/g, detail: "pas d'ombre : la profondeur vient des filets (D-11, BRAND §10)" },
  { rule: "rayon", level: "avertissement", re: /\brounded-\[|border-radius:\s*(?![\s]|var\()/g, detail: "angle arrondi en dur : la mise en page est carrée" },
  { rule: "durée", level: "avertissement", re: /\b(?:duration|transitionDuration)\s*[:=]\s*\d|\bduration-\d+\b/g, detail: "durée en dur : utilisez --motion-fast, --motion-base ou --motion-story", only: /\.tsx?$/ },
  { rule: "position", level: "erreur", re: /Aucune position documentée/g, detail: "écrivez <NoPosition /> ou NO_POSITION, jamais le texte à la main" },
  { rule: "manque", level: "erreur", re: />\s*(?:N\/A|n\/a|NC|—|-)\s*</g, detail: "un manque s'écrit en mots (NoPosition), jamais N/A ou un tiret seul", only: /\.tsx$/ },
  { rule: "image", level: "erreur", re: /<img\b(?![^>]*\balt=)[^>]*>/g, detail: "image sans attribut alt (alt=\"\" si décorative)", only: /\.tsx$/ },
  { rule: "bouton", level: "erreur", re: /<button\b(?![^>]*\btype=)[^>]*>/g, detail: "bouton sans type=\"button\"", only: /\.tsx$/ },
  { rule: "clic", level: "erreur", re: /<(?:div|span|li|p)\b(?![^>]*\brole=)[^>]*\bonClick=/g, detail: "clic sur un élément non interactif : utilisez <button>", only: /\.tsx$/ },
  { rule: "lien externe", level: "erreur", re: /<a\b(?=[^>]*target="_blank")(?![^>]*rel="noopener noreferrer")[^>]*>/g, detail: "lien target=_blank sans rel=\"noopener noreferrer\"", only: /\.tsx$/ },
  { rule: "lien", level: "avertissement", re: /<a\b(?![^>]*className="[^"]*\b(?:link|btn)\b)(?![^>]*className=\{)[^>]*href="(?:https?:|#)[^"]*"[^>]*>/g, detail: "lien sans la classe .link ou .btn : un lien dans le texte est toujours souligné", only: /\.tsx$/ },
  { rule: "icône", level: "avertissement", re: /<(?:[A-Z][A-Za-z]+) size=\{\d+\}(?![^>]*aria-hidden)(?![^>]*aria-label)[^>]*\/>/g, detail: "icône sans aria-hidden=\"true\" ni aria-label", only: /\.tsx$/ },
  { rule: "rouge", level: "avertissement", re: /(?:text|bg|border)-edition\b/g, detail: "rouge d'édition : un seul élément rouge par bloc (vérifiez à l'écran)", only: /\.tsx$/ },
];

for (const f of files) {
  const rel = path.relative(root, f).split(path.sep).join("/");
  if (rel.startsWith("src/hub/")) continue; // la page de marque montre des échantillons de règles, pas des écrans du site
  const raw = readFileSync(f, "utf8");
  // Les commentaires ne comptent pas (on garde les retours à la ligne pour les numéros de ligne).
  const src = raw.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).replace(/(^|[^:"'`])\/\/[^\n]*/g, (c, p1) => p1 + " ".repeat(c.length - p1.length));
  const lineOf = (i: number) => src.slice(0, i).split("\n").length;
  for (const r of RULES) {
    if (r.only && !r.only.test(f)) continue;
    if (allowed(rel, r.rule)) continue;
    for (const m of src.matchAll(r.re)) {
      if (r.rule === "rouge") continue; // compté plus bas
      if (r.rule === "lien" && /=>|sr-only|aria-label=/.test(m[0])) continue; // lien d'évitement, logo ou lien piloté par script
      const f2: Finding = { level: r.level, rule: r.rule, where: `${rel}:${lineOf(m.index ?? 0)}`, detail: `${r.detail} · « ${m[0].slice(0, 60)} »` };
      out.push(f2);
    }
  }
  const reds = (src.match(/(?:text|bg|border)-edition\b/g) ?? []).length;
  if (reds > 6) warn("rouge", rel, `${reds} usages du rouge d'édition dans ce fichier : il doit rester rare`);
}

/* Composants : réutilisation ---------------------------------------------------------------------- */
const COMPONENTS = readFileSync(path.join(root, "design-system/COMPONENTS.md"), "utf8");
const ui = readFileSync(path.join(root, "src/components/ui.tsx"), "utf8");
for (const m of ui.matchAll(/export function (\w+)/g)) if (!COMPONENTS.includes(`\`${m[1]}\``)) warn("composants", "src/components/ui.tsx", `${m[1]} n'est pas documenté dans design-system/COMPONENTS.md`);
const used = (name: string) => files.some((f) => new RegExp(`<${name}\\b`).test(readFileSync(f, "utf8")));
for (const m of ui.matchAll(/export function (\w+)/g)) if (!used(m[1])) warn("composants", "src/components/ui.tsx", `${m[1]} n'est utilisé nulle part : à retirer ou à documenter`);

/* Rapport ------------------------------------------------------------------------------------------ */
const errors = out.filter((o) => o.level === "erreur"), warnings = out.filter((o) => o.level === "avertissement");
for (const o of [...errors, ...warnings]) console.log(`${o.level === "erreur" ? "✗" : "!"} [${o.rule}] ${o.where} : ${o.detail}`);
console.log(`\nContrôle du système de design : ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
if (process.env.GITHUB_STEP_SUMMARY) {
  const { appendFileSync } = await import("node:fs");
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Système de design\n\n${errors.length} erreur(s), ${warnings.length} avertissement(s).\n\n${[...errors, ...warnings].slice(0, 50).map((o) => `- ${o.level === "erreur" ? "✗" : "!"} **${o.rule}** \`${o.where}\` : ${o.detail}`).join("\n")}\n`);
}
process.exit(errors.length ? 1 : 0);
