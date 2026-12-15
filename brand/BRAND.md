# France 2027 · Brand identity

> **Status:** direction **APPROVED** by the maintainer on 15 December 2026 (« La Une » with scroll storytelling).
> All rules in this file were **APPROVED** on 15 December 2026 (brand 1.0.0).
> Decisions and their history: `brand/DESIGN-DECISIONS.md`. Voice: `brand/VOICE.md`. Imagery: `brand/IMAGERY.md`.

---

## 1. Positioning · APPROVED

**What it is.** A free, neutral observatory of the 2027 French presidential election. It shows the calendar, the rules, the candidacies, the proposals and the public figures. Every claim has a dated source.

**For whom.** French voters, mostly on phones, who want to understand before they choose. Also teachers, students and journalists who use the comparator, the data tables and the source register.

**Promise.** *Comprendre avant de choisir.* We explain. We never recommend.

**Position against others.** Big newsrooms own election night. Comparison sites frame the race as duels, and think tanks have a political line. France 2027 is the visibly sourced one. It is calm, complete and dated, and it is fair to every candidacy by construction (alphabetical order, the same space for each, the exact wording for what is missing).

## 2. Personality · APPROVED

| We are | We are not |
|---|---|
| Serious, calm, adult | Solemn, cold, official |
| Precise and dated | Pedantic or technical for its own sake |
| Fair to all, by method | « Balanced » by giving each side a slogan |
| Clear about what we don't know | Falsely complete |
| Like a good editor | Like a campaign, a startup or a ministry |

## 3. Creative philosophy · APPROVED

1. **The page is a front page.** Hierarchy comes from type, rules and white space, as on a printed front page, not from boxes, shadows and colour.
2. **Ink for words, colour for meaning.** The interface is ink on paper. Colour appears only when it carries information: red for « look here, now », and a blue scale for measured quantities.
3. **Show the absence.** What is unknown or undocumented gets the hatch and the exact wording « Aucune position documentée à ce jour. » It is never left blank and never guessed.
4. **The source is part of the design.** Source tags, dates and edition numbers are visible typographic elements, not footnotes.
5. **Reading drives the graphic.** Explanations unfold as you scroll: the chart stays pinned and changes as the text moves on (scroll storytelling).
6. **Same space for everyone.** Alphabetical order, equal cells, no ranking, no party colours.

## 4. Logo system · APPROVED

All files are outlined SVG, so they need no font, plus PNG exports, in `brand/logo/`.

| Asset | File | Use |
|---|---|---|
| Primary lock-up | `lockup-ink.svg` (transparent), `lockup-ink-on-paper.svg`, `lockup-paper-on-ink.svg`, `lockup-one-colour.svg` (all ink, for one-colour print) | Home masthead on large screens, social banners, email header, documents |
| Wordmark | `wordmark-ink.svg`, `wordmark-paper-on-ink.svg` | Navigation bars, small headers, footer |
| Icon (« 27. » with the red point) | `icon-ink.svg`, `icon-paper.svg`, PNG 512 and 180 | App icon, social avatars, apple-touch-icon |
| Favicon | `favicon.svg`, `favicon-32.png` (« 27. » with larger figures and point) | Browser tab only |
| Red point | `point.svg` | The point alone: list bullet, loading mark, end-of-article mark. Never as a stand-alone logo |

**Idea.** « France 2027. » ends with a full stop: we take stock (« faire le point »), and each sentence ends on a fact. The point is a square, in edition red.

**Construction.** Wordmark: « France 2027 » in Spectral ExtraBold (800), kerned, followed by a red square whose side is 1.1 × the width of Spectral's full stop, sitting on the baseline at the full stop's left side-bearing. Lock-up: wordmark, then a double rule (thin 2 units, thick 6 units, gap 5 units) exactly as wide as wordmark + point, then the tagline in Hanken Grotesk 600, capitals tracked +15 %, the only tracked capitals allowed in the brand. Icon: « 27 » with a point 1.3 × the full stop, centred on a square field; favicon uses larger figures and a 1.5 × point so it reads at 16 px. Source: `brand/logo/build.py` (fonts from Fontsource, OFL).

**Clear space.** At least the height of the « F » cap on every side of the lock-up. For the icon, the safe area is 15 % of its width.

**Minimum sizes.** Lock-up 200 px wide (tagline legible). Wordmark 96 px wide. Icon 32 px. Below 32 px, use the favicon.

**Colours.** Ink on paper, or paper on ink. The only colour allowed in the logo is the edition red of the point (`#C8102E` on paper, `#FF5A6E` on ink). In one-colour use, the point takes the ink colour.

**Do not:** recolour the wordmark, add the tricolour flag, stretch or condense it, set it in another typeface, add effects (shadow, gradient, outline), put it on a photo without an ink or paper field, or reorder « France 2027 ».

## 5. Colour · APPROVED

Contrast is measured against WCAG 2.2. Values marked « text » pass 4.5:1 as text on both paper `#FFFFFF` and surface `#F1F1EF`.

### Core (light / dark)

| Name | Light | Dark | Role | Contrast (light / dark on ground) |
|---|---|---|---|---|
| Encre | `#121212` | `#F2F2F0` | Text, rules, logo | 18.7 / 16.7 · text |
| Papier | `#FFFFFF` | `#121212` | Page ground | — |
| Surface | `#F1F1EF` | `#1F1F1F` | Selected rows, panels, email background | — |
| Encre 2 | `#333333` | `#CFCFCC` | Secondary text, decks | 12.6 / 12.0 · text |
| Gris légende | `#666666` | `#9A9A97` | Labels, captions, dates | 5.7 / 6.6 · text |
| Filet | `#DCDCDC` | `#333333` | Hairlines between items | decorative |
| Hachure | `#B9B9B9` | `#555555` | « Not documented » pattern, always paired with words | decorative |
| Rouge édition | `#C8102E` | `#FF5A6E` | Edition stamp, kicker, the one thing to look at in a chart, the progress bar, selection | 5.9 / 6.2 · text |

**The red rule.** At most one red element per graphic and one red kicker per block. Red never means a political side, never marks a candidate, and is never used for errors (errors have their own colour).

### Semantic

| Name | Light | Dark | Meaning |
|---|---|---|---|
| À jour | `#1D6B45` | `#5FC08F` | Verified recently, success |
| À revérifier | `#8A5A00` | `#E0A63A` | Source to check, warning |
| Erreur | `#B3261E` | `#FF8A7A` | Broken link, failed action |
| Information | Encre | Encre | Neutral notices use ink, not blue |

### Data

- **One-series charts:** the series in ink. The highlighted point or period in red.
- **Measured quantities (maps, intensity):** a single blue scale, light to deep: `#DCEBF0 #A9CFDC #6AA8BF #2F7A99 #0B4F6C`. It is never used for candidates or parties.
- **Categories that are not people (themes, sources):** a validated categorical palette is defined in phase 4 with the dataviz checker.
- **Candidates never get a colour.** They are told apart by name, position (alphabetical) and portrait.

## 6. Typography · APPROVED

| Role | Family | Settings |
|---|---|---|
| Headlines, display | Spectral | 700–800, tracking −0.5 %, line-height 1.05–1.15 |
| Reading text | Spectral | 400 and 400 italic, 17–19 px, line-height 1.6, max 68 characters |
| Labels, navigation, buttons, figures, dates | Hanken Grotesk (variable 100–900) | 400–800; figures are tabular by default |

**Hierarchy (desktop / mobile)**

| Level | Size | Family / weight |
|---|---|---|
| Display (front-page headline) | 76 / 40 px | Spectral 800 |
| H1 | 52 / 34 px | Spectral 800 |
| H2 | 36 / 28 px | Spectral 700 |
| H3 | 24 / 21 px | Spectral 700 |
| Lede | 21 / 19 px | Spectral 400, Encre 2 |
| Body | 18 / 17 px | Spectral 400 |
| Big figure | 56–92 / 34–44 px | Spectral 800 (tabular by default) |
| Kicker | 13 px | Hanken Grotesk 700, red, sentence case |
| Label, caption, date | 13 px | Hanken Grotesk 400–600, Gris légende |

Rules: sentence case everywhere (no tracked capitals), French typography (non-breaking space before « : ; ? ! % », « guillemets »), numbers in French format (`119,0 %`, `3 595,5 Md€`).

**Licences.** Both families are under the SIL Open Font License 1.1, free for commercial use, and can be self-hosted. Spectral: Production Type (Paris), Fontsource package `@fontsource/spectral` 5.3.1 (static weights 400–800, latin + latin-ext). Hanken Grotesk: Alfredo Marco Pradil, `@fontsource-variable/hanken-grotesk` 5.3.1. Chosen by the maintainer on 2026-12-15 from five pairings; Source Serif 4 + Libre Franklin are no longer used. Licence texts are in `brand/licenses/`. No Google Fonts CDN in production (privacy).

## 7. Signature shapes and motifs · APPROVED

These make the brand recognisable without its logo:

1. **The double rule** (thin over thick) opens every page and every major section.
2. **The dated masthead line:** « Édition n° X · jour date ». Every page states when it was last updated.
3. **The hatch** (135°, 1 px every 6 px): the only way to show « not documented / no data ».
4. **The source tag:** `Source : SRC-0046 · Insee`, underlined with a hatch-grey line. It sits after the claim it supports.
5. **The red kicker:** a short sentence-case label above a headline, which says where we are.
6. **Big tabular figures** set on a hairline, with a one-line Hanken Grotesk caption.
7. **The scroll story:** a pinned graphic with step cards that pass over it.

## 8. Iconography · APPROVED

- One set: **Lucide** (ISC licence), 1.5 px stroke, 20 px default, ink colour. It's already in the codebase.
- Icons support a label and never replace one, except in universal controls (search, close, menu, theme).
- No filled icons, no emoji, no illustrated icons. No flags, Marianne or official symbols.

## 9. Motion · APPROVED

- **Purpose:** motion explains a change in the data or shows where you are. It never decorates.
- **Scroll stories:** the graphic changes when a step card reaches the middle of the screen. Lines draw in 0.9–1.1 s, `cubic-bezier(.3,.7,.2,1)`. Big figures change in place.
- **Interface:** 150–200 ms ease-out for hover, focus, menus and toasts. No bounce, no parallax, no autoplay video.
- **Reveal:** content fades up 14 px once, the first time it enters the screen.
- **Reduced motion:** all motion is off. Graphics jump to their final state for each step. Nothing is hidden behind an animation.

## 10. Correct and incorrect use · APPROVED

| Do | Don't |
|---|---|
| List candidates alphabetically with equal space | Sort by polls, size or importance |
| Show « Aucune position documentée à ce jour. » with the hatch | Leave a blank cell or write « N/A » |
| Use red for one highlight per graphic | Use red and blue for left and right |
| Put the source tag right after the number | Gather all sources at the end of the page |
| Write « 119,0 % du PIB (fin juin 2026) » | Write « près de 120 % » without a date |
| Use the scroll story for a real sequence (dates, steps) | Add scroll effects to a simple list |
| Keep the interface ink on paper | Add tinted cards, gradients or shadows for « depth » |
| Use the same « Out of frame » portrait for everyone, with its credit (D-19) | Use caricatures, AI faces, retouched faces or a bigger portrait for one person |
| Self-host fonts | Load fonts from a third-party CDN |
| Keep the tagline exact: « Comprendre avant de choisir » | Paraphrase or translate it in the logo |
