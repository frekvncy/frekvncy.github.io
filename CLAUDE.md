# CLAUDE.md

@AGENTS.md

## Project

Website for **FREKVNCY**, an independent offline social community in Lucknow, India. It is deployed to GitHub Pages at https://frekvncy.github.io.

A single Next.js site. It uses the App Router with `output: "export"`, so it is static HTML in `./out`.

- `app/layout.tsx`: metadata (title, description, Open Graph, Twitter, `metadataBase`)
- `app/page.tsx`: page sections (hero, archive, about, founder, team, collaborate, contact)
- `lib/site.ts`: **site copy and settings** (`site`, `ticker`, `signal`, `about`, `founder`, `team`, `collab`)
- `components/EventArchive.tsx`: client component with the filters, cards and detail dialog
- `components/FmWave.tsx`: client component; animated FM signal canvas drawn inside the hero (maths in `lib/fm.ts`, copy from `signal` in `lib/site.ts`)
- `components/CollabForm.tsx`: client component; composes a prefilled email (`mailto:`) to `site.contactEmail` using `lib/enquiry.ts`. Nothing is sent from the site, because GitHub Pages has no backend.
- `lib/enquiry.ts`, `lib/fm.ts`: pure logic (email composer, FM maths), unit-tested in `tests/`
- `lib/events.ts`: **event data** (`events` array and `FrekvncyEvent` type)
- `app/globals.css`: all styles (plain CSS, no Tailwind)
- `app/icon.svg`, `app/apple-icon.png`, `app/opengraph-image.png` (+ `.alt.txt`): favicon and share image (static files)
- `public/founder/mugdha-roy.jpeg`: founder portrait (`founder.photo`)

Reference docs: `docs/` (`CONTENT.md`, `BRAND.md`, `PEOPLE.md`, `EVENTS.md`, `CONFIGURATION.md`, `README.md`) and `DESIGN.md` (visual system). Doc filenames are in CAPITALS: name new docs the same way, and match the case exactly in links (GitHub is case-sensitive).

## Commands

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static export to ./out; run before pushing
npm run preview   # serve ./out
npm run typecheck # tsc --noEmit (the "lint" job in ci.yml)
npm test          # unit tests (Vitest), the "test" job in ci.yml
npm run test:watch
```

There is no ESLint. `npm run typecheck` is the lint step; `npm run build` also type-checks.

## Tests

- Tests live in `tests/*.test.ts` and run in Node (`vitest.config.mts`, with the same `@/` alias as tsconfig). They cover pure logic, not React rendering.
- Keep logic out of components so it can be tested: the email composer is `lib/enquiry.ts`, and the FM maths is `lib/fm.ts`. Components only wire them to the DOM.
- `tests/site.test.ts` and `tests/events.test.ts` also check content: the founder photo file exists, team names and initials are unique, event ids are unique, dates are valid. A content edit that breaks these fails CI and blocks the deploy.
- When you change behaviour in `lib/`, update or add a test. Run `npm test` and `npm run build` before pushing.

## Rules

- **Static export only.** No server features: no request-time APIs, route handlers that need a server, or `next/image` optimisation (`images.unoptimized` is set). A generated metadata route such as `opengraph-image.tsx` must set `export const dynamic = "force-static"`. Prefer committed image files, because GitHub Pages serves extensionless files with the wrong content type.
- Static assets go in `public/` and are referenced from `/` (e.g. `/events/photo.jpg`).
- Read `node_modules/next/dist/docs/` before using Next.js APIs. This is Next 16, and APIs differ from older versions.
- Keep the visual language in `DESIGN.md`. The site uses lime `#c6ff32`, red `#ff2948`, purple `#873cff` and dark `#101014`.
- Brand name is always **FREKVNCY** in capitals. Contact email is `frekvncy@gmail.com`.
- Content changes go in `lib/site.ts` / `lib/events.ts` **and** the matching file in `docs/` (the mapping is in `docs/README.md`). Don't hard-code copy in `app/page.tsx`.
- Optional content (Instagram URL, founder photo) is hidden while empty. Keep that pattern rather than shipping placeholder links.

## Deploy

Every PR runs `.github/workflows/ci.yml` (jobs: `lint` = type-check, `test` = Vitest). Pushing to `main` runs `.github/workflows/deploy.yml`, the only deploy workflow: it calls `ci.yml`, and only if that passes does it `npm ci`, `npm run build` and publish `out/` to Pages. Work on a feature branch and open a PR.
