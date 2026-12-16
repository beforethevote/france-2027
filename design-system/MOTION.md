# France 2027 · Motion

Motion explains a change in the data or shows where you are. It never decorates (brand D-18, `brand/BRAND.md` §9).

## Tokens (`tokens.json` → `--motion-*`)

| Token | Value | Use |
|---|---|---|
| `--motion-fast` | 150ms | Hover, focus, colour changes on controls |
| `--motion-base` | 200ms | Menus, dialogs, drawers, toasts |
| `--motion-story` | 1000ms | A chart line drawing, elements moving between steps of a scroll story |
| `--motion-ease-out` | cubic-bezier(0.2, 0.7, 0.2, 1) | Interface |
| `--motion-ease-story` | cubic-bezier(0.3, 0.7, 0.2, 1) | Scroll stories |
| `--motion-reveal` | 14px | Fade-up distance, once, the first time content enters the screen |

Read durations and easings from the CSS variables, as `useFlip` does. Don't type a duration in a component.

## Rules

- Animate `transform` and `opacity` only. Don't animate layout properties (width, height, top) on large elements.
- One thing moves at a time. In a story, the graphic moves and the text swaps; nothing else on the screen animates.
- No bounce, no spring, no parallax, no autoplay video, no looping animation, no confetti.
- A reveal happens once (`useSeen`), never again on scroll back.
- Numbers change in place; they don't count up.

## Reduced motion

Under `prefers-reduced-motion: reduce`:

- `src/index.css` turns off every CSS transition and animation and smooth scrolling.
- `useReducedMotion()` is true: scroll stories don't follow the scroll. Step buttons show each state at once.
- `useFlip` does nothing.
- Every state that motion would show is still reachable and readable.

## Helpers (`src/hooks/useMotion.ts`)

| Hook | Does |
|---|---|
| `useReducedMotion()` | Follows the system setting live |
| `useFlip(ref)` | Moves `[data-flip]` children smoothly between two layouts. Call the returned function just before the state change |
| `useScrollProgress(ref, top)` | 0 to 1 progress of a tall block whose content is pinned under the header |
| `useSeen(ref)` | True once the element has entered the screen |
| `useHeaderHeight()` | Height of the sticky header, for pinning |
