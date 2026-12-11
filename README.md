# frekvncy.github.io

Website for **FREKVNCY**, an independent offline social community in Lucknow, India, built around music, culture, creative experiences and real human connection. *The city is better offline.*

Live at **https://frekvncy.github.io**. It is built with Next.js (App Router) and exported as a static site for GitHub Pages.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # static site in ./out
npm run preview    # serve ./out locally
```

## Project layout

```text
app/
  layout.tsx               metadata: title, description, Open Graph / Twitter
  page.tsx                 page sections and layout
  globals.css              all styles
  icon.svg                 favicon
  apple-icon.png           iOS home-screen icon
  opengraph-image.png      link-preview image (1200×630) + .alt.txt
components/
  EventArchive.tsx         event filters, cards and detail dialog
  FmWave.tsx               animated frequency-modulation art in the hero
  CollabForm.tsx           collaboration enquiry form
lib/
  site.ts                  site copy, founder, team, contact email, Instagram, form endpoint
  events.ts                event data
public/founder/            founder portrait
docs/                      content, brand, people, events and configuration notes
DESIGN.md                  visual design system
CLAUDE.md / AGENTS.md      instructions for AI coding agents
```

## Editing content

- **Events:** `lib/events.ts`. Put event photos in `public/events/` and reference them as `/events/photo.jpg` (`image` for the cover, `images` for the gallery). The field reference is in [docs/events.md](docs/events.md).
- **Copy, founder, team, contact details:** `lib/site.ts`. Section layout is in `app/page.tsx`. The approved copy is in [docs/](docs/README.md).
- **Instagram / form endpoint:** set `instagramUrl` and `formEndpoint` in `lib/site.ts`. Both are hidden or fall back to email while empty.
- **Founder photo:** `public/founder/mugdha-roy.jpeg`; the path is `founder.photo` in `lib/site.ts`.
- **Styles:** `app/globals.css`. See [DESIGN.md](DESIGN.md).
- **Share preview / favicon:** replace `app/opengraph-image.png` (1200×630) and `app/icon.svg`. The title and description are in `app/layout.tsx`.

## Docs

| | |
| --- | --- |
| [docs/brand.md](docs/brand.md) | Identity, voice, taglines, values |
| [docs/content.md](docs/content.md) | Copy for each section of the page |
| [docs/people.md](docs/people.md) | Founder and team |
| [docs/events.md](docs/events.md) | Events and data fields |
| [docs/configuration.md](docs/configuration.md) | Settings, contact, form, launch checklist |
| [DESIGN.md](DESIGN.md) | Colours, type, layout, components |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `./out`.
In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
