# CLAUDE.md

This repository's instructions for coding agents are in `AGENTS.md`. Read it first; it applies to Claude as to any other tool. For anything people see, read `DESIGN.md` too.

The short version:

- Never invent data, sources or URLs. A missing position reads exactly « Aucune position documentée à ce jour. ». No scores, rankings or forecasts. Alphabetical order. No claim that the site updates itself.
- Tokens only (`design-system/tokens.json`, then `npm run tokens`), existing components only (`design-system/COMPONENTS.md`), WCAG 2.2 AA.
- Do not make creative decisions: propose them as PROPOSED in `brand/DESIGN-DECISIONS.md` for the maintainer.
- Before a pull request: `npm run validate && npm test && npm run design-audit && npm run build`.
- Never merge into `main` unless the maintainer asks.
