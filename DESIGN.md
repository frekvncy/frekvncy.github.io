# FREKVNCY design

The visual system of the site (`app/globals.css`): a loud, zine-like, **brutalist poster** look. Think a gig flyer more than a club website.

## Principles

- **Poster, not template.** Heavy uppercase type, hard edges, offset shadows and slight rotations, as if it were cut out and pasted down.
- **Few colours, used at full strength.** Dark ink, cream paper, and three loud accents. No gradients for decoration except the halftone and sunburst textures.
- **Big type, small labels.** Huge, tightly tracked headlines paired with tiny, widely spaced uppercase labels (eyebrows).
- **Sections change the paper.** Dark sections alternate with a lime About section and a cream Founder section, so each part of the story feels distinct.
- **Calm motion.** Small hover lifts and tilts, plus the slow FM signal animation in the hero. Everything stops under `prefers-reduced-motion`.

## Colour

| Name | Value | Use |
| --- | --- | --- |
| Ink | `#101014` | Page background, borders, text on light sections |
| Paper | `#f5f1e8` | Main text on dark; card and Founder backgrounds |
| Lime | `#c6ff32` | Logo, eyebrows, primary button, active filters, links, About background |
| Red | `#ff2948` | Hero sunburst, accent full stops, quote shadow |
| Purple | `#873cff` | Ticker band, offset shadows on cards and buttons, Founder accent |
| Muted | `#bcb9c1` | Secondary text on dark |
| Hairline | `#ffffff35` / `#777` | Header rule, section dividers, input and chip borders |

Event cards without a photo use the event's `color`, or cycle through `#ff2948 #c6ff32 #873cff #24c8ff #ffb83e #ff70ac` (`lib/events.ts`).

## Typography

The site uses system fonts only (`Arial, Helvetica, sans-serif`): nothing to load, and it renders the same everywhere.

| Role | Setting |
| --- | --- |
| Hero h1 | `clamp(76px,14vw,190px)`, weight 1000, line-height .76, letter-spacing `-.09em`, uppercase, 5px ink text-shadow. The second line is lime italic. |
| Section h2 | `clamp(42px,7vw,90px)`, line-height .9, letter-spacing `-.07em`, uppercase |
| Eyebrow | 12px, weight 900, letter-spacing 3px, lime. Pattern: `NN / SECTION NAME` |
| Body | 14–20px, line-height 1.5–1.7 |
| Meta / labels | 10–13px, weight 900, uppercase, letter-spacing 1–3px |

- An **accent word** is the last key word of a heading, set in a contrasting colour, often italic ("FREK.", "FREKVNCY.", "BIG FREKVNCY.").
- An **accent full stop**: headings end in a red (or lime) `.` ("EVENT ARCHIVE.").

## Layout

- Sections have `70px 6%` padding (`48px` on small screens). The header is `20px 5%` with a hairline bottom border.
- About, Founder and Collaborate are **two-column grids** that stack below 760px.
- Event and team grids: 3 columns, then 2 below 760px, then 1 below 480px.
- Below 760px the nav shows only Home, Archive, About and Contact; below 480px it also hides Home.

## Components

| Component | Notes |
| --- | --- |
| **Primary button** `.cta` | Lime fill, ink text, weight 900, 5px purple offset shadow, rotated −2° |
| **Filter chip** | Ink background, grey border, uppercase 13px. Active: lime fill, ink text |
| **Event / team card** | Cream body, 3px ink border, 5px purple offset shadow. The top is a halftone sunburst in the accent colour (or a cover photo) with a big rotated initial and a small `FILE / 01` tag. Event cards lift and tilt −1° on hover. |
| **Event dialog** | Native `<dialog>`, cream with a 4px ink border, 8px purple shadow, and a photo gallery in 2 columns |
| **Ticker** | Purple band, white uppercase 16px, letter-spacing 3px, rotated −1° |
| **Hero FM signal** | `components/FmWave.tsx`: a canvas behind the hero copy (`z-index:-1`, above the sunburst). Three stacked traces, each with an ink label tag such as `01 / MESSAGE — THE PEOPLE`. Message: ink 4px on wide screens, purple on narrow. Carrier: paper 2px. FM signal: lime 4px with a 4px hard offset shadow. **Wide (>1000px):** drawn straight onto the red sunburst, from 53–95% across and 42–93% down, below the headline's first line. **≤1000px:** across the bottom of the hero (the hero gets 330px of bottom padding), inside an ink "scope" panel with a 3px paper border and 6px purple shadow. Pointer x anywhere in the hero sets the modulation index β (0.5–9), shown in a lime readout tag. The carrier bunches tightest where the message peaks (message = cos, FM phase = β·sin). The breakpoint is the same media query in CSS and JS (`NARROW_QUERY`), so the canvas always matches the reserved padding. Pauses off-screen; under reduced motion it draws a still frame that still responds to the pointer. |
| **Values** | Three columns with a 3px ink top rule (on the lime About section) |
| **Founder portrait** | 4:5 frame, 4px ink border, 8px purple shadow, −1.5° tilt, lime-on-ink caption tag |
| **Founder letter** | Right column, centred against the portrait. The first paragraph is the lead (22px bold), the rest 18px. It ends with a sign-off below a 3px ink rule: "With love," in italic, the name in large purple italic weight 1000, and the role in small caps. |
| **Quote** | Ink box with paper text, 6px red offset shadow, lime uppercase citation. In the Founder section it spans both columns as a closing strip (20–30px, −0.6° tilt). |
| **Collab type row** | Grey-bordered row, uppercase 13px, lime ↗ on the right |
| **Inputs** | Square corners, ink fill, 2px grey border that turns lime on focus |

## Background and texture

- **Dot halftone:** a fixed 7px radial-dot pattern (`#ffffff18`) behind the whole page.
- **Hero sunburst:** a red `repeating-conic-gradient`, skewed −14°, filling the right half of the hero. The FM signal traces are drawn on top of it.
- **Card art:** a conic sunburst plus a 6px dot overlay on the accent colour.

## Brand assets

- `app/icon.svg`: lime italic "F" with a purple slash on ink (favicon)
- `app/apple-icon.png`: 180×180, lime "F" on ink
- `app/opengraph-image.png`: 1200×630 share card matching the hero. "FIND YOUR FREK." on ink, the red slab carrying the three labelled FM traces, and a purple "PEOPLE OVER SCREENS" tag, set in Arial Black. It is a static PNG, rendered once with `next/og` (generated routes don't work on GitHub Pages). Replace it with any 1200×630 PNG and keep `opengraph-image.alt.txt` in step.

## Accessibility

- Decorative layers (ticker, textures) are `aria-hidden` or carry no content.
- The filter buttons use `aria-pressed`. The dialog has a labelled close button and closes on a backdrop click.
- Form fields have `aria-label`s, and the form status uses `aria-live="polite"`.
- Reduced motion turns off smooth scrolling and transitions.
- Check contrast of muted `#bcb9c1` text at small sizes.

## Earlier direction (retired)

The first one-page design (the removed `index.html`, which is still in git history) used a neon "cyberpunk" look: ink `#070912`, cyan `#00eaff` and lime `#c6ff00` with magenta glows; Space Grotesk / DM Sans / DM Mono; a cyan line grid, a glowing orb, particles and clipped-corner buttons. Its content now lives on the current site; the visual style was not carried over.
