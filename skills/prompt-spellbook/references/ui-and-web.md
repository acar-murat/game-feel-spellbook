# UI, web and app vocabulary

Plain-word definitions with values you can put straight into a spec. Values are common practice
starting points; durations assume a desktop or phone UI. Pair any of these with a reference screen and
a token file rather than a style word.

## Layout and structure

| Term | What it is | Values / how to specify |
|---|---|---|
| Grid | Columns and gutters that content aligns to | 12 columns desktop, 4–6 mobile; gutter 16–24 px |
| Breakpoints | Widths where layout changes | e.g. 640 / 768 / 1024 / 1280 px; say what changes at each |
| Container / max width | Maximum content width | 1100–1280 px for apps; 60–75 characters per line for text |
| Spacing scale | Fixed set of spacing values | 4 or 8 px base: 4, 8, 12, 16, 24, 32, 48, 64 |
| Type scale | Fixed set of font sizes in a ratio | Base 16 px, ratio 1.2–1.333; line height 1.4–1.6 body, 1.1–1.25 headings |
| Visual hierarchy | Ordering importance through size, weight, colour, space | "One primary action per screen" |
| Whitespace / negative space | Empty space that groups and separates | Space between groups ≥ 2 × space within groups |
| Above the fold | Visible without scrolling | State what must be visible at 1366×768 and 390×844 |
| Sticky / fixed elements | Elements that stay put while scrolling | Sticky header height ≤ 64 px |
| Card, modal, drawer, sheet, toast, popover, tooltip | Standard containers | Name the component instead of "a box" |
| Bento grid | Asymmetric grid of tiles | A style label; overused, specify tile sizes instead |

## Interaction and states

| Term | What it is | Values / how to specify |
|---|---|---|
| Micro-interaction | A small, single-purpose response to one action (toggle flips, like heart pops) | Trigger, rules, feedback, loops: 100–300 ms |
| Affordance | Visual cue of what can be done | "Buttons look pressable: fill, shadow or border" |
| States | default, hover, focus, active/pressed, disabled, loading, error, success, empty | Require all states for every interactive component |
| Focus ring | Visible keyboard-focus indicator | 2–3 px outline, 3:1 contrast against background, never removed |
| Hit target | Clickable or tappable size | ≥ 44×44 pt (iOS), 48×48 dp (Android), 24×24 CSS px minimum (WCAG 2.2) |
| Optimistic UI | Show the result immediately, reconcile with the server after | Roll back with a message on failure; not for payments |
| Skeleton loader | Grey placeholder shapes matching the coming layout | Show after ~300 ms of waiting; avoids layout shift |
| Spinner / progress bar | Indeterminate vs determinate waiting | Determinate when duration is knowable; spinner for 1–10 s |
| Empty state | What a list or page shows with no data | Explain and offer the first action |
| Progressive disclosure | Show basics first, reveal advanced options on demand | "Advanced settings collapsed by default" |
| Information scent | Labels and cues that tell users they are on the right path | Links describe destination, not "click here" |
| Inline validation | Form errors shown next to the field as the user goes | Validate on blur, not on every keystroke |
| Undo vs confirm | Reversible action with undo toast vs blocking confirmation | Prefer undo (toast 5–8 s) for non-destructive actions |
| Debounce / throttle | Limit how often an input triggers work | Search debounce 200–300 ms |
| Infinite scroll vs pagination | Loading more on scroll vs pages | Pagination for findable content; infinite for feeds |

## Motion

| Term | What it is | Values / how to specify |
|---|---|---|
| Duration | Length of a transition | Micro 100–200 ms; small elements 200–300 ms; large panels 300–500 ms; nothing UI over ~500 ms |
| Easing | Speed curve of a motion | Enter: ease-out (`cubic-bezier(0.2, 0, 0, 1)`); exit: ease-in; move: ease-in-out; never linear for UI movement |
| Spring | Physics-based motion with stiffness and damping | e.g. stiffness 300, damping 30 for snappy, no overshoot |
| Stagger | Items animate in sequence | 20–50 ms between items, cap total at ~300 ms |
| Shared element / layout transition | An element morphs from one screen to the next | View Transitions API on the web |
| Parallax | Layers move at different speeds on scroll | Subtle (0.1–0.3 ratio); respect reduced motion |
| Scroll-driven animation | Animation tied to scroll position | CSS `animation-timeline: scroll()` |
| Reduced motion | User setting to minimise animation | `prefers-reduced-motion: reduce`: swap movement for fades |
| Animate only transform and opacity | Properties that do not trigger layout | Keeps 60 fps; avoid animating width, height, top, left |

## Visual design and tokens

| Term | What it is | Values / how to specify |
|---|---|---|
| Design tokens | Named values for colour, type, spacing, radius, shadow, motion, shared by design and code | `--color-bg`, `--space-4`, `--radius-md`, `--duration-fast`; one source file |
| Semantic colours | Tokens named by role, not hue | `primary`, `surface`, `on-surface`, `danger`, `success` |
| Contrast ratio | Text vs background luminance ratio | WCAG AA: 4.5:1 body text, 3:1 large text and UI parts |
| Elevation | Depth via shadow or tone | 3–5 levels; shadows soft and consistent in direction |
| Border radius scale | Consistent corner rounding | e.g. 4 / 8 / 16 px; nested radius = outer − padding |
| Dark mode | Alternate theme | Not pure black (#0b0b0c-ish); reduce saturation of accents |
| Iconography | Icon set and style | One set, one stroke width (1.5 or 2 px), sizes 16/20/24 |
| Typography pairing | Heading and body fonts | Name the fonts and weights; at most two families |
| Glassmorphism / neumorphism / claymorphism | Style labels | Overused; give blur radius, opacity and border values or skip |

## Performance and robustness

| Term | What it is | Values / how to specify |
|---|---|---|
| Core Web Vitals | Google's user-centric metrics | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 |
| Layout shift | Content jumping as things load | Reserve space for images and ads (width/height or aspect-ratio) |
| Perceived performance | How fast it feels vs how fast it is | Instant feedback ≤ 100 ms; skeletons; optimistic UI |
| Lazy loading | Load offscreen images and code later | `loading="lazy"` below the fold |
| Code splitting | Ship only the JS needed for the current route | Route-level chunks |
| Graceful degradation / progressive enhancement | Still works without JS or on old devices | Core content renders server-side |
| Error boundary | UI component that catches render errors | Fallback with retry |
| Offline-first | Works without a connection, syncs later | Service worker cache |

## Accessibility

| Term | What it is | Values / how to specify |
|---|---|---|
| Semantic HTML | Correct elements for meaning | `button` for actions, `a` for navigation, headings in order |
| ARIA | Attributes that describe roles and states to assistive tech | Only when no native element fits |
| Keyboard navigation | Everything works with Tab, Enter, Space, Esc, arrows | Logical tab order; focus trapped in modals |
| Screen reader labels | Text alternatives | `alt` for images; labels for every input |
| Colour independence | Information not carried by colour alone | Icons or text with colour |

## Ready-made spells

```text
"make it feel premium":  8 px spacing scale; type scale 1.25 with one serif display + one sans body;
                         max 2 accent colours from tokens; generous whitespace (section padding 96-128 px);
                         motion 200-300 ms ease-out, no bounce; real photography, no stock 3D blobs.
"make it feel alive":    micro-interactions on every control (press scale 0.97, 150 ms); hover states;
                         staggered list entry 30 ms; skeleton loaders; optimistic likes/saves; respects
                         prefers-reduced-motion.
"make it faster":        LCP <= 2.5 s on mid-range mobile; images sized and lazy; no layout shift (CLS < 0.1);
                         instant feedback on tap; route-level code splitting.
```
