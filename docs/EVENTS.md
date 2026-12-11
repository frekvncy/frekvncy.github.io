# Events

## Current events

| ID | Title | Date | Time | City | Venue | Status | Description |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `frek-diwali-2026` | Diwali House Party | 2026-11-07 | Evening | Lucknow | Private venue | PAST | A private festive gathering for music, conversations, games and unexpected connections. |
| `frek-thxgiving-2026` | THXGIVING '26 | 2026-11-21 | 7 PM onwards | Lucknow | Ashiana, Lucknow | PAST | A toast to the beautifully lost. A night celebrating connections, unexpected friendships and the people who make life interesting. |

Neither event has a price or image yet.

## Where events live

`lib/events.ts`, the `events` array. Photos go in `public/events/` and are referenced as `/events/photo.jpg`. To add an event, add an entry, run `npm run build` to check it, and push.

## Event fields

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Unique, e.g. `frek-<name>-<year>` |
| `title` | string | Required |
| `date` | `YYYY-MM-DD` | Required. Cards display it as `07 NOV 2026` (en-IN). Missing → "DATE TO BE ANNOUNCED". |
| `time` | string | Free text ("Evening", "7 PM onwards"). Missing → "DETAILS SOON". |
| `city` | string | Defaults to Lucknow |
| `status` | `UPCOMING` \| `PAST` \| `ANNOUNCEMENT` | Drives the filters |
| `venue` | string | Can be "Shared with registered guests" |
| `price` | string | Ticket price or range |
| `image` | string | Cover image URL / path |
| `description` | string | Required |

Display-only fields: `images` (gallery in the event dialog), `symbol` (big character on a card without an image) and `color` (card background).

Sort order: **newest first**, and the cards are numbered FILE / 01, 02, … in that order.

## Browser-saved events (legacy)

An earlier one-page design had a browser-only "Event Studio" that saved events to `localStorage` under the key `frekvncy_events_v2`. The archive still reads that key, so a browser that used the Studio sees its saved list instead of `lib/events.ts`. Visitors are not affected. To reset it, clear the site's storage in that browser. To drop support, remove the `localStorage` read in `components/EventArchive.tsx`.
