# FREKVNCY docs

Reference for the FREKVNCY site's content. The docs are the source of truth; the site reads its copy from **`lib/site.ts`** and its events from `lib/events.ts`.

| File | What it covers |
| --- | --- |
| [brand.md](brand.md) | Who FREKVNCY is, voice, taglines, values |
| [content.md](content.md) | Copy for each section of the page, in order |
| [people.md](people.md) | Founder and team |
| [events.md](events.md) | Event list, event data fields, the Event Studio tool |
| [configuration.md](configuration.md) | Site settings, contact, forms, and open items before launch |

Visual design (colours, type, components) is in [`../DESIGN.md`](../DESIGN.md).

## Where each doc lives in the code

When you change a doc, change the matching code too (and the other way round).

| Doc | Code |
| --- | --- |
| brand.md (ticker phrases, values) | `lib/site.ts`: `ticker`, `about.values` |
| content.md (section copy) | `app/page.tsx`, `lib/site.ts`: `about`, `collab`, `signal` |
| people.md | `lib/site.ts`: `founder`, `team` |
| events.md | `lib/events.ts` |
| configuration.md (email, Instagram, form endpoint) | `lib/site.ts`: `site` |
