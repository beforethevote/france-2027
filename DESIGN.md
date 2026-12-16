# DESIGN.md · France 2027

Read this first before changing anything people see on the site. It sums up the design system and points to the full rules. It is written for people and for coding agents, and it depends on no particular tool.

**Live reference:** `marque.html` (the « Marque et système de design » page), built from the same components and tokens as the site.

## In one paragraph

France 2027 looks like a broadsheet front page (« La Une »): ink on white paper, square corners, no shadows, a double rule (thin over thick) at the top of each part, Spectral for reading and Hanken Grotesk for finding your way. There is one colour, edition red, for a kicker or the single thing to look at in a chart. Every fact carries its source tag. Missing information is written out on a hatch. Candidates always get the same space, in alphabetical order, with no colour.

## Non-negotiable rules

1. **Tokens only.** Every colour, font, size, radius, rule and duration comes from `design-system/tokens.json`. Never hard-code a value in `src/`. To add or change a value, edit `tokens.json`, then run `npm run tokens`.
2. **Reuse components.** Use what is listed in `design-system/COMPONENTS.md` before writing new markup. A new component needs an entry there.
3. **Editorial rules** (`brand/VOICE.md`): never invent data, sources or URLs. A missing position reads exactly « Aucune position documentée à ce jour. » (use `NoPosition`). No scores, rankings or forecasts. Alphabetical order. Never claim the site updates itself.
4. **Neutrality:** no party colours, no colour or ranking for a candidate, red never stands for a side, and no official State symbols (Marianne, DSFR, flat tricolour).
5. **Accessibility:** WCAG 2.2 AA (`design-system/ACCESSIBILITY.md`). Links are underlined, every chart has a data table, and all motion stops under `prefers-reduced-motion`.
6. **Approved means approved.** Decisions marked APPROVED in `brand/DESIGN-DECISIONS.md` change only through `design-system/GOVERNANCE.md`. Don't make new creative decisions on your own: propose them.

## Where things are

| Need | File |
|---|---|
| Identity, logo, colour, type, motifs | `brand/BRAND.md` |
| Tone, editorial rules, wording | `brand/VOICE.md` |
| Portraits, images, icons | `brand/IMAGERY.md` |
| Every decision and its status | `brand/DESIGN-DECISIONS.md` |
| Versions | `brand/CHANGELOG.md` |
| Tokens (single source) | `design-system/tokens.json` → `design-system/tokens.css` (generated) |
| Components | `design-system/COMPONENTS.md` |
| Page patterns and scroll stories | `design-system/PATTERNS.md` |
| Motion | `design-system/MOTION.md` |
| Accessibility | `design-system/ACCESSIBILITY.md` |
| How a rule changes, checks, versions | `design-system/GOVERNANCE.md` |
| Logo files and their build script | `brand/logo/` |

## Before you open a pull request

```bash
npm run validate      # data, editorial rules, tokens.css up to date
npm test              # includes contrast and hard-coded colour checks
npm run design-audit  # tokens, hard-coded values, component reuse, accessibility
npm run build
```

Then check the page at 390 px and 1280 px, in light and dark mode, and with reduced motion on.
