# France 2027 · Patterns

Reusable page layouts. Every one of them is built from the components in `COMPONENTS.md` and the tokens in `tokens.json`. You can see each one live in `marque.html`.

## Page and section

- The site has six pages plus « Mon carnet » (`src/lib/chapters.ts`). Each page is a sequence of `Section`s.
- A section opens with `.rule-double`, an `h2` (`.t-h2`) and an optional lede (`.prose-fr`, at most 68 characters a line).
- Inside a section, sub-heads are `h3` in Spectral bold. Metadata (ID, date, category) goes in `.eyebrow`, above or below the item, never in red.
- Navigation: side menu grouped by page on large screens, « Sommaire » button and horizontal section bar on phones, previous and next page links at the end of each page.

## Fact block

The basic unit of the site: one claim, its number, its source.

```
kicker (optional, red, one per block)
headline (.t-h3)
.figure  +  one-line caption (unit, period)
Cites (source tags)  ·  Verified (« Vérifié le … »)
```

A number is always given with its unit, its period, and its source. French format: `119,0 %`, `3 595,5 Md€`, with a non-breaking space before `%`.

## Candidate list

- Always alphabetical. Within a list: same tile size, same portrait size, same eye line (D-19).
- Two lists, split by documentation level only (D-22): detailed files in large tiles (portrait, name, party, status, programme state, what is documented), then essential files in a compact list (small portrait, name, party, status), folded by default and opened by a search.
- The page says why: the split follows the documents available, not a judgement on the candidacies.
- No colour, no order by polls, size or importance.

## Key points first

- A section may open with `KeyPoints` (« L'essentiel »): two to four figures counted from `data/`, each with one line of text. No sentence that is not already backed by the data.
- In a card of text, the fact to remember (a date, an amount, a rule) goes above the paragraph in `KeyLine`; it is the `key` field of the item and repeats the paragraph's own words.
- A limit or a condition uses `Limit` (ink rule on the left), so it never reads as a footnote.
- In a dated feed, the newest item may be set larger (`.t-h3`) between two ink rules.

## Comparison table

- One column per candidate (two to five), alphabetical; one row per question or field.
- An undocumented cell is `NoPosition`, never empty, « N/A » or a dash.
- Source tags sit in the cell they support.

## Graphic with controls (`src/graphics/parts.tsx`)

`Graphic` = title + one-line instruction (« Touchez un carré… ») + optional `Segmented` controls + the graphic + `Readout`, a sticky line at the bottom that reads out the selected item. The selected item is the only red element. Every graphic links to the cards below it, which hold the full text and sources.

## Scroll story

Use it for a real sequence (dates, steps, a quantity broken down), never for a simple list. Example: `src/graphics/HundredEuros.tsx` (« 100 € de richesse produite »).

- **Structure:** a tall wrapper; inside, a sticky stage under the header (`useHeaderHeight`) holds the graphic, the big figure and the step text. Numbered step buttons let the reader jump to any step.
- **Progress:** `useScrollProgress(ref, headerHeight)` gives 0 to 1. The step is `floor(progress × steps)`. The graphic changes when a step reaches the middle of the screen.
- **Transitions:** `useFlip` moves elements between states (duration from `--motion-story`, easing `--motion-ease-story`). Big figures change in place.
- **Reduced motion:** no scroll-driven animation. Step buttons switch states straight away, and nothing is hidden behind an animation.
- **Content:** every number comes from `data/` with its source; the step text says what changed. A link at the end goes to the full cards.
- **Print:** stories carry `no-print`; the cards below them print.

## Le fil (dated feed)

A list of dated items, newest first: date (`.eyebrow` or `time` in muted), one-sentence fact, source tags. Used for « Derniers faits marquants », the update log and the weekly edition (D-15).

## Empty and missing

- Missing information about a candidate: `NoPosition` (hatch + exact wording).
- A tool with nothing selected: `Empty` (dashed border, an instruction).
- Data that doesn't exist yet: say so in words, with the date it is expected if a source gives one.

## Header and footer

- Header: wordmark (from `brand/logo/`), search, « Mon carnet », theme. Sticky, hairline bottom border.
- Footer: double rule, full lock-up, the four verbs « Comprendre. Comparer. Vérifier. Choisir. », independence statement, update rhythm, link to the code and to `marque.html`.
