# FREKVNCY design

The visual system of the one-page design in `index.html`: dark, neon, a "cyberpunk" take on a radio frequency. The deployed Next.js archive uses a different style, summarised at the end ([Event Archive style](#event-archive-style-nextjs-app)).

## Principles

- **Night-time, not nightclub.** Deep navy-black backgrounds with soft glows. It should feel like a signal in the dark rather than a strobe.
- **Signal and frequency.** Rings, orbs, grids, particles and scrolling tickers suggest radio waves and transmission.
- **Big type, small labels.** Huge, tightly-tracked display headlines paired with tiny, widely-spaced monospace labels.
- **One warm break.** The Founder section switches to a light background, the only light section on the page, to mark the personal note.
- **Calm motion.** Slow floating, spinning and fading. Everything turns off under `prefers-reduced-motion`.

## Colour

The final palette comes from the "CYBERPUNK VISUAL PASS", which overrides the original variables.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#070912` | Page background, theme colour |
| `--ink` | `#e8f7ff` | Main text |
| `--muted` | `#8b9bb5` | Secondary text |
| `--orange` | `#00eaff` | **Cyan.** Primary accent: buttons, eyebrows, links, borders |
| `--lime` | `#c6ff00` | **Lime.** Secondary accent: headline highlights, dates, status, logo "N" |
| `--panel` | `#101629` | Panels (Event Studio) |
| `--line` | `#70eaff35` | Hairline borders (cyan, about 20% opacity) |
| magenta glow | `#d400ff` / `#bd24e8` / `#a020ff` | Ambient radial glows only, never text |
| founder light | `#dce8f5` → `#c9d8ec` bg, `#10172b` text, `#5949c7` accent | Founder section |

> The variable names are historical: `--orange` is cyan and `--lime` is lime. If you refactor, rename them `--accent` and `--accent-2`.

Glows are colour shadows at low alpha, such as `0 0 14px #00eaff44` and `text-shadow: 0 0 22px #c6ff0030`. Keep them subtle.

## Typography

Fonts are loaded from Google Fonts.

| Role | Font | Typical setting |
| --- | --- | --- |
| Display (`--display`) | Space Grotesk 500–700 | Hero `600 clamp(68px,11vw,154px)/.82`, letter-spacing `-.09em`. Section h2 `600 clamp(42px,6vw,78px)/.93`, `-.07em` |
| Body (`--body`) | DM Sans 400–700 | 13–16px, line-height 1.7–1.95 |
| Labels (`--mono`) | DM Mono 400–500 | 9–11px, uppercase, letter-spacing `.1em–.2em` |

- Headlines are uppercase, with very tight tracking and line-height below 1.
- An **outlined word** uses `color: transparent; -webkit-text-stroke: 1px` (hero "PEOPLE.").
- An **accent word** is the last key word of a heading in lime or cyan ("FREQ.", "ALGORITHM.", "STORIES.").
- Eyebrows follow the pattern `NN / SECTION NAME`, in mono at 10px in the accent colour.

## Layout

- Container `.wrap`: `min(1200px, 100% - 48px)`, or `100% - 34px` on small screens.
- Sections have `112px` vertical padding (`82px` on mobile).
- `.section-top` puts the heading block on the left and a short intro paragraph (max 355px) on the right, aligned to the bottom.
- Fixed header, 78px tall (68px on mobile), with a blurred translucent background.
- Breakpoints: **900px** (nav collapses, two-column grids stack, event and team grids drop to 2 columns) and **580px** (single column, smaller type).

## Components

| Component | Notes |
| --- | --- |
| **Button** `.btn` / `.pill` | Solid cyan, dark text, mono 11px uppercase, **corners clipped** with `clip-path`, cyan glow. Hover: transparent with cyan text. `.btn.secondary` is outlined. |
| **Filter chip** `.filter` | Transparent, hairline border, mono 10px. Active or hover: cyan border and text. |
| **Event card** | Navy gradient, cyan hairline border, min-height 355px, a glowing circle in the top-right corner. Date in lime mono at the top, title in display 32px, meta row at the bottom with the status in lime. Hover lifts it 7px and adds a cyan glow. |
| **Team card** | Like the event card, with a big lime initial (72px) and a cyan ↗, plus a ring decoration. |
| **Memory / gallery grid** | 3 columns × 2 rows (200px). The first tile spans two rows, and the tiles are gradient placeholders with a mono caption and number. On mobile it becomes 2 columns and the 5th tile is hidden. |
| **Collab type row** | Bordered row with a mono label and a cyan ↗ on the right. |
| **Inputs** | Square corners, dark fill `#080d1b`, cyan hairline. Focus: cyan border plus a 2px soft ring. |
| **Marquee** | Cyan mono 11px with `✳` separators, scrolling left over 35s, with hairline borders above and below. |

## Background and effects

- **Grid:** a 54px cyan line grid (`#52dfff0b`) fixed behind everything, fading out towards the bottom.
- **Grain:** a fixed SVG noise overlay at 4.5% opacity.
- **Particles:** a `<canvas>` with up to 65 slow pale-blue dots at 45% opacity.
- **Hero orb:** a large radial-gradient sphere (white → cyan → violet → magenta) with two tilted elliptical rings that floats slowly (12s).
- **Visual band:** spinning elliptical rings (30s) behind "MAKE SPACE. MAKE MEMORIES."
- **Reveal on scroll:** `.reveal` fades and rises 24px when it enters the viewport.
- **Pulse dot:** a lime dot with an expanding ring next to the hero kicker.

## Accessibility

- Decorative layers (canvas, marquee, orbs) are `aria-hidden` or carry no content.
- The form status uses `aria-live="polite"`.
- Reduced motion turns off animations and transitions.
- Check contrast for `--muted` (`#8b9bb5`) text at 9–10px; it is the weakest pairing.

## Event Archive style (Next.js app)

The deployed archive (`app/globals.css`) is louder and more zine-like:

| | `index.html` | Next.js archive |
| --- | --- | --- |
| Background | `#070912` + cyan grid | `#101014` + dot halftone |
| Accents | cyan `#00eaff`, lime `#c6ff00` | lime `#c6ff32`, red `#ff2948`, purple `#873cff` |
| Type | Space Grotesk / DM Sans / DM Mono | Arial / Helvetica, weight 900–1000 |
| Cards | dark, glowing, hairline | cream `#f5f1e8`, thick black border, hard purple offset shadow, slight rotation |
| Mood | neon, smooth | brutalist poster |

Archive-style components for the sections ported from `index.html`:

| Section | Treatment |
| --- | --- |
| About | Lime background, giant black headline, uppercase statement, values in three columns with a thick top rule |
| Founder | Cream `#f5f1e8` background with a black top border, purple italic accent word, quote in a black box with a red offset shadow and −1° tilt |
| Team | Same card as events: halftone sunburst header in lime / purple / red, big initials, cream body |
| Collaborate | Outlined type rows with lime ↗; square dark inputs with grey borders that turn lime on focus; lime `.cta` button |
| Contact | Large headline on the left, lime links aligned right (left on mobile) |

Below 760px the nav shows only Home, Archive, About and Contact, and the two-column sections stack.

The favicon and OG image (`app/icon.svg`, `app/opengraph-image.png`) follow the archive style. If the site moves to the `index.html` look, regenerate them in cyan and lime.
