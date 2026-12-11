# CLAUDE.md

@AGENTS.md

## Project

Website for **FREKVNCY**, an independent offline social community in Lucknow, India. It is deployed to GitHub Pages at https://frekvncy.github.io.

There are two front ends in this repo:

1. **Next.js Event Archive (deployed).** It uses the App Router with `output: "export"`, so it is static HTML in `./out`.
   - `app/layout.tsx`: metadata (title, description, Open Graph, Twitter, `metadataBase`)
   - `app/page.tsx`: page sections (hero, archive, about, founder, team, collaborate, contact)
   - `lib/site.ts`: **site copy and settings** (`site`, `ticker`, `about`, `founder`, `team`, `collab`)
   - `components/EventArchive.tsx`: client component with the filters, cards and detail dialog
   - `components/CollabForm.tsx`: client component; POSTs to `site.formEndpoint`, otherwise falls back to `mailto:`
   - `lib/events.ts`: **event data** (`events` array and `FrekvncyEvent` type)
   - `app/globals.css`: all styles (plain CSS, no Tailwind)
   - `app/icon.svg`, `app/apple-icon.png`, `app/opengraph-image.png` (+ `.alt.txt`): favicon and share image (static files)
2. **`index.html` (not deployed).** The original standalone one-page design, with inline CSS and JS and a cyberpunk palette. `docs/` was written from it, and its content is now in `lib/site.ts`. It is not part of the build; keep it only as a reference.

Reference docs: `docs/` (content, brand, people, events, configuration) and `DESIGN.md` (visual system).

## Commands

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static export to ./out; run before pushing
npm run preview   # serve ./out
```

There are no tests or linter. `npm run build` also type-checks.

## Rules

- **Static export only.** No server features: no request-time APIs, route handlers that need a server, or `next/image` optimisation (`images.unoptimized` is set). A generated metadata route such as `opengraph-image.tsx` must set `export const dynamic = "force-static"`. Prefer committed image files, because GitHub Pages serves extensionless files with the wrong content type.
- Static assets go in `public/` and are referenced from `/` (e.g. `/events/photo.jpg`).
- Read `node_modules/next/dist/docs/` before using Next.js APIs. This is Next 16, and APIs differ from older versions.
- Keep the visual language in `DESIGN.md`. The archive uses lime `#c6ff32`, red `#ff2948`, purple `#873cff` and dark `#101014`.
- Brand name is always **FREKVNCY** in capitals. Contact email is `frequency@gmail.com`.
- Content changes go in `lib/site.ts` / `lib/events.ts` **and** the matching file in `docs/` (the mapping is in `docs/README.md`). Don't hard-code copy in `app/page.tsx`.
- Optional content (Instagram URL, founder photo) is hidden while empty. Keep that pattern rather than shipping placeholder links.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, then `npm run build`, then it uploads `out/` to Pages. Work on a feature branch and open a PR.
