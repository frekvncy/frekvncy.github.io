# frekvncy.github.io

FREKVNCY event archive, built with Next.js (App Router) and exported as a static site for GitHub Pages.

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

## Editing content

- **Events:** `lib/events.ts`. Put event photos in `public/events/` and reference them as `/events/photo.jpg` (`image` for the cover, `images` for the gallery).
- **Page text:** `app/page.tsx`
- **Styles:** `app/globals.css`

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `./out`.
In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
