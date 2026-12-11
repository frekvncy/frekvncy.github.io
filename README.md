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

## Test

```bash
npm run typecheck  # type-check with tsc (CI lint job)
npm test           # run the unit tests once (Vitest)
npm run test:watch # re-run on file changes
```

The tests in `tests/` cover the enquiry email composer (`lib/enquiry.ts`), the FM maths behind the hero art (`lib/fm.ts`), event sorting and dates (`lib/events.ts`), and content checks on `lib/site.ts`, such as the founder photo existing and team initials being unique. The deploy workflow runs them before building, so a failing test stops a deploy.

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
  enquiry.ts               enquiry form → email composer
  fm.ts                    FM maths for the hero art
  site.ts                  site copy, founder, team, contact email, Instagram
  events.ts                event data
public/founder/            founder portrait
docs/                      content, brand, people, events and configuration notes
tests/                     unit tests (Vitest)
DESIGN.md                  visual design system
CLAUDE.md / AGENTS.md      instructions for AI coding agents
```

## Editing content

- **Events:** `lib/events.ts`. Put event photos in `public/events/` and reference them as `/events/photo.jpg` (`image` for the cover, `images` for the gallery). The field reference is in [docs/EVENTS.md](docs/EVENTS.md).
- **Copy, founder, team, contact details:** `lib/site.ts`. Section layout is in `app/page.tsx`. The approved copy is in [docs/](docs/README.md).
- **Instagram:** set `instagramUrl` in `lib/site.ts`; the link is hidden while empty.
- **Enquiry form:** composes an email to `contactEmail` in the visitor's email app (see [docs/CONFIGURATION.md](docs/CONFIGURATION.md#collaboration-form)).
- **Founder photo:** `public/founder/mugdha-roy.jpeg`; the path is `founder.photo` in `lib/site.ts`.
- **Styles:** `app/globals.css`. See [DESIGN.md](DESIGN.md).
- **Share preview / favicon:** replace `app/opengraph-image.png` (1200×630) and `app/icon.svg`. The title and description are in `app/layout.tsx`.

## Docs

| | |
| --- | --- |
| [docs/BRAND.md](docs/BRAND.md) | Identity, voice, taglines, values |
| [docs/CONTENT.md](docs/CONTENT.md) | Copy for each section of the page |
| [docs/PEOPLE.md](docs/PEOPLE.md) | Founder and team |
| [docs/EVENTS.md](docs/EVENTS.md) | Events and data fields |
| [docs/CONFIGURATION.md](docs/CONFIGURATION.md) | Settings, contact, form, launch checklist |
| [DESIGN.md](DESIGN.md) | Colours, type, layout, components |

## Deploy

Pull requests run `.github/workflows/ci.yml` (type-check and tests). Pushing to `main` runs `.github/workflows/deploy.yml`, which runs the same checks and then builds and publishes `./out`.
In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
