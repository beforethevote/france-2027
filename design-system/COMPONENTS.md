# France 2027 · Components

Reuse these before writing new markup. All of them read the tokens only (`design-system/tokens.json`). React components live in `src/components/ui.tsx` unless noted.

## Page structure

| Component / class | Use | Rules |
|---|---|---|
| `Section` | Every major part of the page (Partie A, B…) | Opens with the double rule (`.rule-double`), a red kicker « Partie X », an `h2` in `.t-h2`, an optional lede in `.prose-fr` |
| `.rule-double` | Section openers, footer | Thin rule over thick rule. Never decorative inside a card |
| `.rule` | Between items | Hairline in `line` |
| `.kicker` | Above a headline: where we are | Red, sentence case, **one per block** |
| `.eyebrow` | Metadata line: ID, date, category | Muted, sentence case. Not red |
| `.t-display` … `.t-label` | Type scale | Spectral for display to body and figures, Hanken Grotesk for `ui` and `label` |
| `Wordmark`, `Lockup` (`src/components/Logo.tsx`) | Header and footer | Read from `brand/logo/`; text follows the theme, the point uses `edition` |

## Facts and sources

| Component / class | Use | Rules |
|---|---|---|
| `Cite`, `Cites` (`.cite`) | Source tag after a claim | Hatch-grey underline, opens the source drawer. Put it right after the claim it supports |
| `Verified` | « Vérifié le … » | Always a date |
| `NoPosition` | A candidate has no documented position | Shows exactly « Aucune position documentée à ce jour. » on the hatch. The only way to show a gap (D-14) |
| `.hatch` | Not documented / no data | Only for absence of information, always with words |
| `.figure` | Big number | Spectral 800, tabular, with a one-line caption and a source |
| `KeyPoints` | « L'essentiel » at the top of a section | Two to four figures counted from the data, one line of text each. Never a ranking of candidates |
| `KeyLine` | The fact to remember above a paragraph | Repeats words of the paragraph (field `key`); Spectral 800 |
| `Limit` | A limit or a condition | Ink rule on the left, bold label. Not for caveats about the data (use `Note`) |
| `Note` (`tone="warn"`) | Caveats | `warn` only for « à revérifier », partial checks, limits |
| `Empty` | Empty state of a tool (nothing selected) | Dashed border. Not the hatch: an empty tool is not missing information |

## People

| Component | Use | Rules |
|---|---|---|
| `Avatar` | Candidate portrait « Out of frame » | Same size for everyone in a given list (136 px detailed files, 40 px compact list, D-22), no colour. Initials on the hatch when there is no free photo (D-19) |
| `PortraitCredit` | Credit of a portrait | Author, year, licence and original page. Required wherever a portrait is shown large |
| `CandidateName` | Name that opens the candidate drawer | `.link` style |
| `Field` | A label and its value in a detail list (`<dl>`) | Label in `.label`, value in `ink-2`; only inside a `<dl>` |
| `StatusBadge` | Candidacy status | Ink tag for « déclarée / validée », dashed for « potentielle », struck through for « retirée » |

Candidates are always listed in alphabetical order. No colour is ever attached to a candidate or a party (D-02).

## Controls

| Component / class | Use | Rules |
|---|---|---|
| `.btn`, `.btn-sm`, `.btn-ghost`, `.btn-primary` | Actions | Square, 44px tall (36px for `.btn-sm`), border `line-strong`. Pressed state (`aria-pressed`) is ink |
| `Segmented` | Choosing one view among a few | Buttons with `aria-pressed` |
| `Select` | Choosing among many | Native `<select>` in `.input` |
| `.input` | Text fields | Border `line-strong` (≥ 3:1) |
| `.link` | Links in text | Ink, underlined; underline darkens on hover. Never colour alone |
| `BookmarkButton` | Add to « Mon carnet » | Icon + label |
| `Drawer` | Source and candidate details | Focus moves in and back, `Échap` closes |
| `SearchDialog` (`src/components/SearchDialog.tsx`) | Site search | `/` opens it |
| `.chip`, `.tag`, `.tag-accent`, `.tag-warn` | Small labels | `rounded-full` only for `.chip` |

## Charts (`src/charts/index.tsx`)

| Component | Use | Rules |
|---|---|---|
| `SeriesChart` | One time series (line or bars) | Series in ink; reference lines in `warn`; a data table under every chart (« Voir les données du graphique ») and a text summary for screen readers |
| `HBars` | Ranked quantities that are not people | Never to rank candidates |

Red marks at most one thing per chart. The blue scale `data-1`…`data-5` is for measured quantities on maps and intensity only.

## Icons

Lucide only, 1.5px stroke, 16–20px, ink. An icon supports a label and never replaces one, except search, close, menu and theme (D-16).
