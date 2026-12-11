# FREKVNCY docs

Reference for the FREKVNCY site's content. The docs are the source of truth; the site reads its copy from **`lib/site.ts`** and its events from `lib/events.ts`.

| File | What it covers |
| --- | --- |
| [BRAND.md](BRAND.md) | Who FREKVNCY is, voice, taglines, values |
| [CONTENT.md](CONTENT.md) | Copy for each section of the page, in order |
| [PEOPLE.md](PEOPLE.md) | Founder and team |
| [EVENTS.md](EVENTS.md) | Event list, event data fields, the Event Studio tool |
| [CONFIGURATION.md](CONFIGURATION.md) | Site settings, contact, forms, and open items before launch |

Visual design (colours, type, components) is in [`../DESIGN.md`](../DESIGN.md).

## Where each doc lives in the code

When you change a doc, change the matching code too (and the other way round).

| Doc | Code |
| --- | --- |
| BRAND.md (ticker phrases, values) | `lib/site.ts`: `ticker`, `about.values` |
| CONTENT.md (section copy) | `app/page.tsx`, `lib/site.ts`: `about`, `collab`, `signal` |
| PEOPLE.md | `lib/site.ts`: `founder`, `team` |
| EVENTS.md | `lib/events.ts` |
| CONFIGURATION.md (email, Instagram, enquiry email) | `lib/site.ts`: `site` |
