# France 2027 · Design decisions

Every brand and design decision, with its status, date, who decided and why.
**APPROVED** decisions change only through the process in `design-system/GOVERNANCE.md` (phase 7). **PROPOSED** decisions are open until the maintainer reviews them. All of D-01 to D-18 were approved on 2026-12-15 (brand 1.0.0). D-19 replaced D-04 later the same day (brand 1.1.0). D-20 and D-21 were approved on 2026-12-16 (brand 1.2.0).

| # | Decision | Status | Date | By | Why |
|---|---|---|---|---|---|
| D-01 | Keep the name « France 2027 · Comprendre avant de choisir » | APPROVED | 2026-12-15 | Maintainer | Name already in use; tagline is the promise |
| D-02 | No party colours; candidates told apart by name, order and portrait | APPROVED | 2026-12-15 | Maintainer | Neutrality; 51 personalities can't be coloured fairly |
| D-03 | General public on phones is the first audience | APPROVED | 2026-12-15 | Maintainer | Decides default density |
| D-04 | Typographic monograms, no portraits | REPLACED by D-19 | 2026-12-15 | Maintainer | Fairness, rights, no implied endorsement |
| D-05 | Add map data (départements, 2022 results) to the data plan | APPROVED | 2026-12-15 | Maintainer | Needed for map stories; data work, not brand |
| D-06 | Direction « La Une » (broadsheet) | APPROVED | 2026-12-15 | Maintainer | Picked from 5 directions; « Atlas » combination tried and rejected the same day |
| D-07 | Scroll storytelling (pinned graphic, scrolling steps) as a signature pattern | APPROVED | 2026-12-15 | Maintainer | Inspired by the maintainer's references; prototype `brand/` v3 |
| D-08 | Never use DSFR, Marianne or the flat tricolour | APPROVED | 2026-12-15 | Maintainer (via discovery) | Would make the site look official |
| D-09 | Editorial rules: no invention, exact missing-position wording, no ranking, alphabetical, no auto-update claim | APPROVED | 2026-12-14 | Maintainer | Set at the first build |
| D-10 | Typefaces: Spectral (headlines, text, big figures) + Hanken Grotesk (labels, UI), self-hosted | APPROVED | 2026-12-15 | Maintainer | Picked pairing E of five; Spectral is a screen serif from Production Type (Paris); both OFL; replaces Newsreader + IBM Plex |
| D-11 | Palette: ink, paper, one edition red; semantic green, amber, error red | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | Colour only for meaning; all text colours pass AA |
| D-12 | Blue sequential scale for measured quantities only | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | A one-colour scale reads as « more or less », never as a side |
| D-13 | Logo « Le point »: « France 2027. » with a square red point; lock-up with double rule and tagline, « 27. » icon, favicon | APPROVED | 2026-12-15 | Maintainer | Picked concept 4 of five; simplest and most memorable; the point works alone as a motif |
| D-14 | Hatch = only way to show « not documented / no data » | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | Makes absence visible and consistent |
| D-15 | « Le fil »: dated feed with a source per item, also the weekly edition | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | From the AI for Devs reference; fits weekly updates |
| D-16 | Icons: Lucide only, 1.5 px stroke | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | Already a dependency; ISC licence |
| D-17 | No AI-generated photos; generated illustrations only for abstract openers, no people | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | Avoids fake documents and likenesses |
| D-18 | Motion: purposeful only, off under reduced motion | APPROVED | 2026-12-15 | Maintainer (proposed by Claude) | Accessibility; motion explains data |
| D-19 | Candidate portraits, « Out of frame » style: cut out, black and white, head rising above an ink panel; same size, eye line and treatment for everyone; initials on the hatch when no free photo exists | APPROVED | 2026-12-15 | Maintainer | Replaces D-04. Faces make 51 people easier to recognise; one treatment keeps them equal |
| D-20 | A public « Marque et système de design » page (`marque.html`), linked from the footer, rendered with the production components | APPROVED | 2026-12-16 | Maintainer (proposed by Claude) | One living reference for contributors and agents; shows the rules in use instead of describing them |
| D-21 | Token `scrim` (ink, black in dark mode) at 40 % behind dialogs and drawers | APPROVED | 2026-12-16 | Maintainer (proposed by Claude) | Replaces a hard-coded black found by the design audit; no visible change |
| D-22 | Candidate page in two lists split by documentation level: the detailed files in large tiles, the others in a compact list folded by default. Alphabetical in both | APPROVED | 2026-12-29 | Maintainer | The maintainer wanted the main candidates to stand out; documentation level is a factual criterion already used by the site. Options « the six of an outlet's interview series » and « candidates tested in polls » not chosen |
| D-23 | Key information first: `KeyPoints` (« L'essentiel ») at the top of a section, `KeyLine` above a paragraph, `Limit` for limits, newest feed item set larger | PROPOSED | 2026-12-29 | Claude, at the maintainer's request | Pages read as plain text and key facts were not visible at once; built from existing tokens and the `.figure` idea |

## Rejected options (for the record)

| Option | Date | Why rejected |
|---|---|---|
| Directions Panneaux, Instrument, Atlas, Hémicycle as the main identity | 2026-12-15 | The maintainer preferred La Une |
| La Une + Atlas hexagon map combination | 2026-12-15 | The maintainer didn't like the combination |
| Party colours | 2026-12-15 | D-02 |
| Logos La manchette, Le tampon d'édition (« F + 27 », drawn in v0.1.0), Les guillemets, Le su et le reste | 2026-12-15 | The maintainer picked « Le point » |
| Pairings Source Serif 4 + Libre Franklin (v0.1.0), Newsreader + Libre Franklin, Frank Ruhl Libre + Schibsted Grotesk, Besley + Archivo | 2026-12-15 | The maintainer picked Spectral + Hanken Grotesk |
| Drawn likenesses, caricatures or AI faces of candidates | 2026-12-15 | D-17, D-19 |

## Assets of the exploration

The exploration pages (five directions, prototypes, logo and type choices) are kept outside this repository. The chosen logo is in `brand/logo/`.
