# FREKVNCY docs

Reference material taken from the one-page site design in [`../index.html`](../index.html). The deployed Next.js site now uses this content. Its copy lives in **`lib/site.ts`**, and events live in `lib/events.ts`.

| File | What it covers |
| --- | --- |
| [brand.md](brand.md) | Who FREKVNCY is, voice, taglines, values |
| [content.md](content.md) | Copy for each section of the page, in order |
| [people.md](people.md) | Founder and team |
| [events.md](events.md) | Event list, event data fields, the Event Studio tool |
| [configuration.md](configuration.md) | Site settings, contact, forms, and open items before launch |

Visual design (colours, type, components) is in [`../DESIGN.md`](../DESIGN.md).

## How `index.html` relates to the Next.js app

- `index.html` at the repo root is a **standalone static page**: plain HTML, CSS and JS with no build step. It is not part of the Next.js build and is **not deployed**, because the deploy publishes only `./out`.
- The deployed site is the Next.js app (`app/page.tsx`). It has the same sections, apart from the Memory/Gallery placeholders and the Event Studio, in a punchier style: Arial, lime / red / purple.
- **Source of truth for content:** these docs, mirrored in `lib/site.ts` (copy, people, settings) and `lib/events.ts` (events). `index.html` is kept as a design reference and is not updated automatically.

| Doc | Code |
| --- | --- |
| brand.md (ticker phrases, values) | `lib/site.ts`: `ticker`, `about.values` |
| content.md (section copy) | `app/page.tsx`, `lib/site.ts`: `about`, `collab` |
| people.md | `lib/site.ts`: `founder`, `team` |
| events.md | `lib/events.ts` |
| configuration.md (email, Instagram, form endpoint) | `lib/site.ts`: `site` |
