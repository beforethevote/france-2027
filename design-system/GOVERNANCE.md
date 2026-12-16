# France 2027 · Design governance

How a brand or design rule changes, what checks it automatically, and how versions work. It applies to people and to coding agents alike.

## Who decides

- The **maintainer** approves every creative decision: identity, logo, typefaces, colours, new patterns, anything that changes how the site looks or reads.
- Contributors and agents **propose**. They never turn a PROPOSED decision into an APPROVED one themselves.
- A fix that applies an existing rule (a hard-coded value replaced by its token, a missing `aria-label`) is not a new decision. It still goes through a pull request.

## Statuses

Every decision has one line in `brand/DESIGN-DECISIONS.md`, with its number, status, date, who decided and why.

| Status | Meaning |
|---|---|
| PROPOSED | Written down, not yet reviewed. It may already be in a pull request, but it is not merged. |
| APPROVED | The maintainer accepted it. It is now a rule. |
| REPLACED by D-xx | No longer applies; the new decision says what changed. Old lines are never deleted. |
| REJECTED | Kept in the « Rejected options » table, with the reason. |

## How a change goes in

1. **Open a pull request.** Describe the change and add or update the decision line, marked PROPOSED. For a visible change, add before and after screenshots (the visual comparison in CI makes them for you).
2. **Automatic checks** run (see below). They must pass.
3. **The maintainer reviews.** Approval is the maintainer's review or merge of the pull request. In the same pull request, the line becomes APPROVED with the date and « Maintainer ».
4. **Version and changelog.** Bump the version in `design-system/tokens.json` (`$extensions.version`) and add an entry to `brand/CHANGELOG.md`.

## Versions

`MAJOR.MINOR.PATCH`, one number for the brand and the design system.

| Bump | When | Examples |
|---|---|---|
| MAJOR | The identity changes | New logo, new typeface, a change to ink, paper or edition red |
| MINOR | Something is added | New token, component, pattern or rule |
| PATCH | Something is fixed or reworded | A token's value adjusted for contrast, a doc correction |

The version is shown on the Brand Hub page (`marque.html`).

## Changing a token

1. Edit `design-system/tokens.json`, and only that file. Give light (`$value`) and dark (`$extensions.dark`) values in `#RRGGBB` uppercase, plus a `$description`.
2. Run `npm run tokens` to regenerate `tokens.css`. Never edit `tokens.css` by hand.
3. Run `npm test`: the contrast tests check every text colour on every ground, light and dark.
4. Check the colour on `marque.html` (Couleurs), in light and dark mode.

## Automatic checks

| Check | Command | Runs in | Fails on |
|---|---|---|---|
| Data and editorial rules, `tokens.css` up to date | `npm run validate` | CI « Contrôle », build | Any error |
| Contrast (WCAG 2.2 AA) and hard-coded colours | `npm test` (`tests/tokens.test.ts`) | CI « Contrôle » | Any failure |
| Design audit | `npm run design-audit` (`scripts/design-audit.ts`) | CI « Contrôle » | Errors (warnings are listed in the job summary) |
| Visual comparison | `npm run visual-diff -- <before/dist> <after/dist> <report-dir>` | CI « Comparaison visuelle », on pull requests that touch the interface | Never: it is for the reviewer to look at |
| Manual accessibility pass | See `ACCESSIBILITY.md` | Before merging a visible change | — |

### What the design audit checks

- **Tokens:** version is semver, every colour has light and dark `#RRGGBB` values, `tokens.css` matches `tokens.json`.
- **Hard-coded values in `src/`:** colours (hex, `rgb()`, `hsl()`, Tailwind palette colours such as `bg-black` or `text-red-600`), font families, shadows, radii and durations outside tokens.
- **Editorial:** the missing-position phrase written by hand instead of `NoPosition`; « N/A » or a bare dash as a placeholder.
- **Accessibility:** images without `alt`, buttons without `type`, clickable `div`/`span` without a role, `target="_blank"` without `rel`, icons without `aria-hidden` or a label, links without `.link` or `.btn`.
- **Component reuse:** every component exported by `src/components/ui.tsx` is documented in `COMPONENTS.md` and used somewhere.
- **Edition red:** a warning when one file uses it more than six times (red marks one thing per block).

A justified exception goes in the audit's allowlist (`ALLOW` in `scripts/design-audit.ts`) with a comment saying why. The allowlist is reviewed like any other change.

### Visual comparison

On every pull request that changes `src/`, `design-system/`, `brand/`, `index.html` or `marque.html`, CI builds the site before and after the change and takes screenshots of each part of the site and of `marque.html`, at 390 px and 1280 px, light and dark, with reduced motion. The job summary lists what changed; the « regression-visuelle » artifact holds the before, after and difference images. A change the pull request did not mean to make must be fixed before merging.

## What never changes without the maintainer

- Anything marked APPROVED in `brand/DESIGN-DECISIONS.md`.
- The editorial rules (D-09) and neutrality rules (D-02, D-08).
- The logo files in `brand/logo/` (rebuild them with `build.py`, never edit the SVG by hand).
