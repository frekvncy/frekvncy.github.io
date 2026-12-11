# Events

## Current events

| ID | Title | Date | Time | City | Venue | Status | Description |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `freq-diwali-2026` | Diwali House Party | 2026-11-07 | Evening | Lucknow | Private venue | PAST | A private festive gathering for music, conversations, games and unexpected connections. |
| `freq-thxgiving-2026` | THXGIVING '26 | 2026-11-21 | 7 PM onwards | Lucknow | Ashiana, Lucknow | PAST | A toast to the beautifully lost. A night celebrating connections, unexpected friendships and the people who make life interesting. |

Neither event has a price or image yet.

## Where events live

| Site | Source |
| --- | --- |
| Next.js archive (deployed) | `lib/events.ts`, the `events` array. Photos go in `public/events/`. |
| `index.html` | the `seedEvents` array in the inline `<script>`, plus anything saved in the browser by the Event Studio |

Keep both lists in sync until one of the two pages is retired.

## Event fields

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Unique, e.g. `freq-<name>-<year>` |
| `title` | string | Required |
| `date` | `YYYY-MM-DD` | Required. Cards display it as `07 NOV 2026` (en-IN). Missing → "DATE TO BE ANNOUNCED". |
| `time` | string | Free text ("Evening", "7 PM onwards"). Missing → "DETAILS SOON". |
| `city` | string | Defaults to Lucknow |
| `status` | `UPCOMING` \| `PAST` \| `ANNOUNCEMENT` | Drives the filters |
| `venue` | string | Can be "Shared with registered guests" |
| `price` | string | Ticket price or range |
| `image` | string | Cover image URL / path |
| `description` | string | Required |

Fields only in the Next.js app: `images` (gallery), `symbol` (big character on a card without an image) and `color` (card background).

Sort order: the Next.js archive shows **newest first** and numbers the cards FILE / 01, 02, … in that order; `index.html` shows oldest first.

## Event Studio (index.html only)

There's an **EVENT STUDIO ↗** button in the bottom-right corner. It opens a private preview tool where you can:

- add, edit and delete events (all fields above)
- export the list as `frekvncy-events.json` or import a JSON array

Limits:

- Data is saved only in **that browser's** `localStorage`, under the key `frekvncy_events_v2`. Visitors never see it, and it does not update the published page.
- There is no login. The button is visible to every visitor.
- The Next.js archive reads the same `localStorage` key, so events saved by the Studio in a browser also show up in that browser's archive.
- A real shared admin needs authentication and a database. On a static GitHub Pages site the practical workflow is to edit `lib/events.ts` and push.
