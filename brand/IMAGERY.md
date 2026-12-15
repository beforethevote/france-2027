# France 2027 · Imagery, illustration and icons

> **Status:** APPROVED (15 December 2026, brand 1.1.0). Candidate portraits are **APPROVED** in one style only, « Out of frame » (D-19, the maintainer, 15 December 2026).

## 1. The principle

**The picture is the data.** La Une's pictures are charts, maps, schemas, typographic figures and the hatch. Candidate portraits are the one exception, in a single style. We do not use stock photos of « France » or decorative illustrations.

Why one portrait style: photos of 51 people differ in quality, angle and mood. The same crop, eye line, size and black-and-white treatment keeps them equal. Stock photos (flags, ballot boxes, the Élysée) look generic and official.

## 2. What we use

| Type | When | Style |
|---|---|---|
| Charts | Every figure that has a series | Ink lines and bars, one red highlight, French number format, source under the chart, a data table one click away |
| Maps | Territorial data (by département or région) | Real borders (IGN Admin Express, Licence Ouverte), blue sequential scale, hairline borders in paper colour, no relief, no satellite |
| Schemas | Rules and procedures (sponsorships, two rounds, powers) | Square cells, rules and hatch, no pictograms of people |
| Typographic figures | Key numbers | Spectral 800 figures (tabular) on a hairline |
| Portraits « Out of frame » | To identify a candidate | Freely licensed photo, cut out, black and white, head rising above an ink panel. Same size and eye line for everyone, never retouched |
| Initials on the hatch | No freely licensed photo yet | Initials in Spectral 800 on the hatch, same size as the portraits |
| The hatch | No data, not documented | 135°, 1 px every 6 px |

## 3. Photography · if ever needed

Candidate portraits follow D-19: the file is `src/assets/portraits/<id>.webp`, the credit is the `portrait` field in `data/candidates.json`, and both are shown on the site. Other photos are only for documents and places (an archive page, the Conseil constitutionnel building for a news item). When used:
- Black and white or desaturated, as found in public archives, with credit and licence next to it.
- Licence must allow reuse: public domain, Licence Ouverte (Etalab) or CC BY with attribution. Record it in the source register.
- No AI-generated photos, ever. Generated images of real places or people could be mistaken for documents.

## 4. Illustration and image generation

We generate images only for abstract editorial openers (a theme page header, a social card background). Never people, never real buildings, never flags or official symbols, and never text inside the image.

Prompts are provider-independent: they describe the result, not a model.

**Base prompt (append to every request):**
> Editorial print illustration, black ink on white paper, fine engraving-style hatching at 135 degrees, generous white space, one small accent of crimson red (#C8102E), flat, no gradients, no text, no letters, no people, no faces, no flags, no national symbols, no logos. Square composition, subject centred, high contrast, looks like a newspaper woodcut.

**Theme openers (prompt start + base prompt):**

| Theme | Prompt start |
|---|---|
| Finances publiques | « A tall stack of plain paper ledgers seen from the side, their edges forming a rising line » |
| Travail | « An empty workbench with simple hand tools laid out in a grid » |
| Retraites | « A row of identical wooden chairs, one slightly apart, long shadows » |
| Énergie | « A single power line pylon in an empty field, wires crossing the frame » |
| Logement | « Rows of identical windows on a building facade, one window lit in red » |
| Europe | « A long table with many empty chairs around it, seen from above » |
| Calendrier | « A paper wall calendar with torn-off pages scattered below » |

Check every generated image before use: no hidden text, no faces, no symbol that suggests a party or the State. Store the prompt, the date and the tool used next to the file.

## 5. Icons

- **Lucide** only (ISC licence, already in the code), 1.5 px stroke, sizes 16 / 20 / 24 px, ink colour, `aria-hidden` when there is a label.
- Allowed meanings: search, close, menu, theme, external link, source / document, calendar, bookmark (carnet), copy, share, download, chevrons, info, warning.
- Not allowed: emoji, filled icons, coloured icons, party or State symbols, thumbs up or down, stars or anything that looks like a rating.

## 6. Social and email images

- Square 1080 × 1080 and portrait 1080 × 1350 templates. Paper ground, double rule at the top, wordmark at the top left, kicker in red, headline in Serif 800, graphic, source line at the bottom.
- Email header: the wordmark on paper, then the edition line. No hero image.
