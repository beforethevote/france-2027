# France 2027 · Design system

Version 1.2.0 (brand 1.2.0, 16 December 2026). The version is stored in `tokens.json` (`$extensions.version`). Everything here applies the approved decisions in `brand/DESIGN-DECISIONS.md`.

## One source of truth

```
design-system/tokens.json   ← edit here, and only here
        │  npm run tokens  (scripts/build-tokens.ts)
        ▼
design-system/tokens.css    ← generated: CSS variables (light, dark, print) + Tailwind @theme + type classes
        │  @import in src/index.css
        ▼
Tailwind utilities (bg-paper, text-muted, border-line…) and component classes (.btn, .cite, .hatch…)
```

- `tokens.json` uses the W3C Design Tokens format. The light value is `$value`; the dark value is `$extensions.dark`.
- Never edit `tokens.css` by hand. `npm run validate` (and so `npm run build` and CI) fails if it is out of date.
- `src/` contains no hard-coded colour. A test (`tests/tokens.test.ts`) fails on any hex or `rgb()` value in `src/`, except `src/components/Logo.tsx`, which maps the logo files' colours to tokens.

## Tokens

| Group | Tokens | Notes |
|---|---|---|
| Colour, ground | `paper`, `surface`, `surface-2` | White ground; dark mode is ink `#121212` |
| Colour, text | `ink`, `ink-2`, `muted` | All ≥ 4.5:1 on every ground, light and dark |
| Colour, rules | `line` (decorative), `line-strong` (control borders, ≥ 3:1), `hatch` (decorative) | |
| Colour, action | `accent` = ink, `accent-ink`, `accent-soft` | Actions are ink, not a colour |
| Colour, edition | `edition`, `edition-ink` | One red per block: kicker, the highlight of a chart, the logo point. Never an error, never a side |
| Colour, state | `ok`, `warn`, `warn-soft`, `err` | |
| Colour, scrim | `scrim` | Backdrop behind dialogs and drawers, always at 40 % (`bg-scrim/40`) |
| Colour, data | `data-1` … `data-5` | Sequential blue for measured quantities only. Never candidates or parties |
| Font | `serif` (Spectral), `sans` (Hanken Grotesk), `mono` (system) | Self-hosted from Fontsource, OFL |
| Type scale | `display`, `h1`, `h2`, `h3`, `lede`, `body`, `figure`, `ui`, `label` | Classes `.t-display` … `.t-label`; mobile sizes below 640 px |
| Radius | `none` (default), `sm`, `full` | All Tailwind radii map to `none`: the layout is square. `rounded-full` only for dots |
| Shadow | none | All Tailwind shadows are empty: depth comes from rules, not shadows |
| Rule | `hair` 1px, `thick` 4px, `gap` 3px | The double rule: `.rule-double` |
| Motion | `fast` 150ms, `base` 200ms, `story` 1000ms, `ease-out`, `ease-story`, `reveal` 14px | Off under `prefers-reduced-motion` |
| Layout | `measure` 68ch, `page` 76rem | |

## Files

- `tokens.json`, `tokens.css`: tokens.
- `COMPONENTS.md`: the shared components and classes, when to use each.
- `ACCESSIBILITY.md`: the WCAG 2.2 AA rules and how they are checked.
- `PATTERNS.md`: page patterns, including scroll stories.
- `MOTION.md`: motion tokens and hooks.
- `GOVERNANCE.md`: how a rule changes, the automatic checks, versions.

The living reference is `marque.html` (source `src/hub/`): every token, component, chart and pattern rendered with the production code.

The logo and its build script live in `brand/logo/`. The site reads the logo files directly (`src/components/Logo.tsx`), so there is no second copy of the drawing.
