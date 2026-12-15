# France 2027 · Accessibility

Target: **WCAG 2.2 level AA**, on phones first (D-03). This file says what the design system guarantees, and how each point is checked.

## Checked automatically (`npm test`, so on every pull request)

| Rule | WCAG | Check |
|---|---|---|
| Text colours (`ink`, `ink-2`, `muted`, `edition`, `ok`, `warn`, `err`) reach 4.5:1 on `paper`, `surface` and `surface-2`, in light **and** dark | 1.4.3 | `tests/tokens.test.ts` computes every pair from `tokens.json` |
| Text on filled backgrounds (`accent-ink` on `accent`, `edition-ink` on `edition`, `warn` on `warn-soft`) reaches 4.5:1 | 1.4.3 | same test |
| Control borders (`line-strong`) reach 3:1 on `paper` and `surface-2` | 1.4.11 | same test |
| No colour is hard-coded in `src/`, so no component can bypass the checked palette | — | same test |
| `tokens.css` matches `tokens.json` | — | same test, and `npm run validate` |

Measured values (light / dark, on paper): ink 18.7 / 16.7, ink-2 12.6 / 12.0, muted 5.7 / 6.6, edition 5.9 / 6.2, ok 6.5 / 8.4, warn 5.9 / 8.6, err 6.5 / 8.2.

## Guaranteed by the components

| Rule | WCAG | How |
|---|---|---|
| Visible focus on every control | 2.4.7, 2.4.11 | `:focus-visible` draws a 2px ink outline with a 2px offset, square |
| Target size | 2.5.8 | `.btn` is 44px tall, `.btn-sm` 36px, inputs 44px |
| Links are not shown by colour alone | 1.4.1 | `.link` is always underlined |
| Missing information is not shown by pattern alone | 1.4.1 | `NoPosition` writes « Aucune position documentée à ce jour. » on top of the hatch |
| Charts have a text alternative | 1.1.1 | `SeriesChart` has a spoken summary and a data table; `HBars` writes every value |
| Motion can be turned off | 2.3.3 | Under `prefers-reduced-motion`, transitions, animations and smooth scrolling are off |
| Skip link | 2.4.1 | « Aller au contenu » is the first focusable element |
| Language | 3.1.1 | `<html lang="fr">` |
| Reflow at 320px | 1.4.10 | Layouts are single-column below 640px; type sizes switch to the mobile scale |
| Dark mode | — | Follows the system setting, can be forced light or dark; every token has a checked dark value |

## Checked by a person before each release

- Keyboard only: reach and use search (`/`), the comparator, drawers (`Échap` closes, focus returns), the notebook.
- Screen reader (VoiceOver on iPhone, NVDA on Windows): section headings, source tags (`Source : organisation, titre (SRC-…)`), chart summaries.
- Zoom to 200% and 400% on a 1280px window.
- New colours or components: add them to `tokens.json` and to the contrast pairs in `tests/tokens.test.ts`.

## Known limits

- The sequential blue `data-1` and `data-2` are too light for text and are used only as fills with a legend and written values.
- `hatch` and `line` are decorative (below 3:1) and are never the only carrier of meaning.
