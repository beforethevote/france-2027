# France 2027 · Brand changelog

Versioning: `MAJOR.MINOR.PATCH`. MAJOR = identity change (logo, typefaces, core colours). MINOR = new rule, asset or pattern. PATCH = wording or fix.

## 1.2.0 · 2026-12-16 · APPROVED

- The maintainer approved D-20 (Brand Hub page) and D-21 (`scrim` token).

- Brand Hub: `marque.html`, a page of the site that shows the logo, colours, type, components, charts, scroll story and motion, rendered with the production code. Linked from the footer.
- New token `scrim` (dialog backdrop), replacing a hard-coded black.
- Governance: `design-system/GOVERNANCE.md`, `npm run design-audit` (tokens, hard-coded values, component reuse, accessibility) in CI, and a before/after screenshot comparison on every pull request that touches the interface.
- Files for people and coding agents: `DESIGN.md`, `AGENTS.md`, `CLAUDE.md`, `design-system/PATTERNS.md`, `design-system/MOTION.md`.
- Small fixes found by the audit: a missing-source dash now reads « Aucune source associée. », one link now uses `.link`, one duration now uses a motion token.

## 1.1.0 · 2026-12-15 · APPROVED

- D-19 replaces D-04: candidates now have portraits in the « Out of frame » style. Candidates without a freely licensed photo show their initials on the hatch.
- New token `portrait-edge`.

## 1.0.0 · 2026-12-15 · APPROVED

- The maintainer approved D-11 to D-18 (palette, blue data scale, hatch, « Le fil », Lucide icons, no AI photos, motion). Every decision D-01 to D-18 is now APPROVED.
- Brand files moved into the site repository (`brand/`), next to the design system (`design-system/`).
- `brand/logo/build.py` now reads the fonts from `node_modules` (the site's own Fontsource packages).

## 0.2.0 · 2026-12-15 · logo and typefaces APPROVED

- The maintainer picked logo concept « Le point » (D-13) and the pairing Spectral + Hanken Grotesk (D-10) from five options each.
- Logo system redrawn in Spectral 800: lock-up (4 versions incl. one colour), wordmark (2), icon (2), favicon, red point. The v0.1.0 « F + 27 » files are replaced.
- Licences added: `licenses/OFL-spectral.txt`, `licenses/OFL-hanken-grotesk.txt`. The Source Serif 4 and Libre Franklin licences are removed: no brand file uses those fonts any more.
- Typography table and hierarchy updated in `BRAND.md` and `IMAGERY.md`.
- Still not applied to the production interface.

## 0.1.0 · 2026-12-15 · PROPOSED

- Direction « La Une » approved by the maintainer (D-06, D-07).
- Brand identity written: `BRAND.md`, `VOICE.md`, `IMAGERY.md`, `DESIGN-DECISIONS.md`.
- Logo system drawn as outlined SVG with PNG exports in `brand/logo/`: lock-up (3 versions), wordmark (2), icon (2), favicon.
- Font licences added in `brand/licenses/` (SIL OFL 1.1).
- Not yet applied to the production interface.
