# AGENTS.md · France 2027

Instructions for coding agents (any tool) and human contributors working in this repository. France 2027 is a neutral, sourced observatory of the 2027 French presidential election: a static site (React, TypeScript, Vite, Tailwind CSS v4) published on GitHub Pages. The site is in French; code, comments and these docs are in English.

## Read first

- `DESIGN.md` before changing anything people see. It sums up the design system and points to the full rules.
- `research/methodology.md` before changing any data in `data/`.
- `research/mise-a-jour.md` for the weekly update process.

## Commands

```bash
npm ci                 # install (Node version in .nvmrc)
npm run dev            # local site; the Brand Hub is at /marque.html
npm run validate       # data schemas, citations, editorial rules, tokens.css up to date
npm test               # vitest: calculators, filters, data, contrast and hard-coded colours
npm run tokens         # regenerate design-system/tokens.css from tokens.json
npm run design-audit   # tokens, hard-coded values, component reuse, accessibility
npm run build          # validate + type check + build into dist/
```

Run `validate`, `test`, `design-audit` and `build` before every pull request.

## Editorial rules (never break these)

1. Never invent information, figures, quotes, sources or URLs. A source enters `data/sources.json` only once it has been opened and read.
2. A missing position reads exactly « Aucune position documentée à ce jour. » (component `NoPosition`). Never infer it from the party.
3. No scores, rankings, credibility ratings, forecasts or totals of costings.
4. Candidates in alphabetical order everywhere. Within a list, all get the same space. The only allowed split is by documentation level (`coverage`): detailed files first, essential files in a shorter list (D-22). Never by polls, party size or supposed importance. No colour for a candidate or a party.
5. Never claim the site updates itself. Updates are reviewed by a person.
6. Never overwrite history: a withdrawn candidacy gets status `retiree` with its date; a changed position goes in `evolutions`.

## Design rules (summary of `DESIGN.md`)

- Every colour, font, size, radius, rule and duration comes from `design-system/tokens.json`. No hard-coded values in `src/`.
- Reuse the components in `design-system/COMPONENTS.md` and the patterns in `design-system/PATTERNS.md`.
- WCAG 2.2 AA (`design-system/ACCESSIBILITY.md`). Motion stops under `prefers-reduced-motion` (`design-system/MOTION.md`).
- Do not make creative decisions. Anything marked APPROVED in `brand/DESIGN-DECISIONS.md` changes only through `design-system/GOVERNANCE.md`. When a task needs a new visual choice, propose it in the pull request (status PROPOSED) and let the maintainer decide.
- No new dependency without a reason stated in the pull request. No resource loaded from another domain (the content security policy is strict).

## Data

- `data/*.json` is the single source of content. IDs are stable (`SRC-0001`, `PROP-0001`, `FC-0001`): never reuse or renumber one.
- `scripts/seed/` was a one-off import. Do not run it again.

## Pull requests

- Work on a branch; `main` is protected and needs a pull request with the « check » status green.
- Merging into `main` publishes the site. Never merge your own pull request unless the maintainer asks.
- For a visible change, look at the « Comparaison visuelle » job summary and its screenshots.
- Keep personal information and secrets out of commits, issues and pull requests.
