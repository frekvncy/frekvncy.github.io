# Page content

Copy from `index.html`, section by section, in page order. Anchors are shown as `#id`.

## On the deployed Next.js site

| # | Section | Anchor | Copy source |
| --- | --- | --- | --- |
| — | Hero ("Find your Freq.") + ticker | `#` | `app/page.tsx`, `lib/site.ts` `ticker` |
| 01 | The case files: Event archive | `#archive` | `lib/events.ts` |
| 02 | The idea: Not built for the algorithm | `#about` | `lib/site.ts` `about` |
| 03 | A note from the founder | `#founder` | `lib/site.ts` `founder` |
| 04 | The people making it happen | `#team` | `lib/site.ts` `team` |
| 05 | Open to good ideas: collaboration form | `#collaborate` | `lib/site.ts` `collab`, `components/CollabForm.tsx` |
| 06 | Say hello | `#contact` | `lib/site.ts` `site` |

The hero keeps the archive's own copy ("THE EVENT ARCHIVE / VOL. 01", "Every gathering has a story…"). The Memory bank and Gallery sections, and the Event Studio, are not on the Next.js site yet because they are placeholders.

Page title: **FREKVNCY — Find Your Frequency** (`app/layout.tsx`).

---

## `index.html` copy

## Head

- **Title:** FREKVNCY — Find Your Frequency
- **Meta description:** FREKVNCY — an independent offline social community for music, culture, creative experiences and real human connection.
- **Theme colour:** `#070912`

## Header / navigation

Logo `FREKVNCY` → `#home`. Links: HOME · ABOUT · EVENTS · MEMORIES · GALLERY · FOUNDER · TEAM · COLLABORATE · CONTACT. Button: **EXPLORE EVENTS ↗** → `#events`. Below 900px the links collapse behind a **MENU** button.

## Hero — `#home`

- **Kicker:** INDEPENDENT OFFLINE SOCIAL COMMUNITY · LUCKNOW, INDIA
- **Headline:** FIND YOUR / PEOPLE. (outlined) / FEEL THE FREQ. (accent)
- **Description:** A culture built around music, alternative experiences, creative expression and genuine human connection. Less screen time. More life happening.
- **Buttons:** DISCOVER EXPERIENCES ↗ (`#events`) · WHAT IS FREKVNCY? (`#about`)
- **Side note:** NOT ANOTHER CLUB. / NOT ANOTHER SCROLL. / JUST REAL LIFE, IN REAL TIME.
- **Scroll cue:** SCROLL TO TUNE IN ↓

## Marquee

PEOPLE OVER SCREENS · MUSIC WITHOUT BOUNDARIES · STRANGERS TO STORIES · CREATIVE FREEDOM · THE CITY IS BETTER OFFLINE (repeated, scrolling)

## 01 / The idea — `#about`

- **Heading:** NOT BUILT FOR THE ALGORITHM.
- **Intro:** FREKVNCY is an independent offline social community creating spaces for people to meet beyond the usual nightlife routine.
- **Statement:** WE'RE HERE FOR THE PEOPLE YOU HAVEN'T MET YET.
- **Body:**
  > It started with a simple question: what if meeting new people didn't have to mean going to another ordinary club or scrolling through another social platform?
  >
  > FREKVNCY brings together people who are curious about music, culture and new experiences. We host thoughtfully curated gatherings—from house parties and underground sounds to creative sessions and community-led experiences.
  >
  > We care about the energy in a room, the conversations that happen unexpectedly and the feeling of finding your people. We're building a culture, not just filling a venue.
- **Values:** Real connection (people first) · Open culture (music & creativity) · Offline energy (experience it IRL)

## Visual band

MAKE SPACE. / MAKE MEMORIES.

## 02 / What's happening — `#events`

- **Heading:** THE NEXT TRANSMISSION.
- **Intro:** Discover upcoming gatherings, explore the details and find the experience that feels like your kind of night. New events will appear here as they're added.
- **Filters:** ALL EVENTS · UPCOMING · PAST EVENTS
- **Empty state:** No events in this section just yet. Keep an eye on this space.
- Event cards: see [events.md](events.md).

## 03 / The memory bank — `#memories`

- **Heading:** GOOD NIGHTS. BETTER STORIES.
- **Intro:** Not just a list of events. A living archive of the people, moments, sounds and little details that make every gathering its own thing.
- **Panels (placeholders):** 01 The people / the connections · 02 The sound / the selectors · 03 The night / the energy · 04 The details / the art · 05 The afterglow / the stories
- **Note:** Add event photographs, videos and recaps through your event content workflow. These visual panels are editable design placeholders.

## 04 / The visual frequency — `#gallery`

- **Heading:** THE SCENES WE CREATE.
- **Intro:** A visual diary of the FREKVNCY universe—music, people, art, spaces and everything in between.
- **Frames (placeholders):** 01 Community / in real life · 02 House / techno / sound · 03 Creative expression · 04 Unexpected connections · 05 The city after dark
- **Note:** Replace these art-directed placeholders with approved event images and video clips as your archive grows.

## 05 / A note from the founder — `#founder`

See [people.md](people.md#founder).

## 06 / The people making it happen — `#team`

- **Heading:** A SMALL TEAM. BIG FREQUENCY.
- **Intro:** Different strengths, one shared idea: building a community that feels better experienced offline.
- Team cards: see [people.md](people.md#team).
- **Footnote:** BUILT BY PEOPLE. POWERED BY CONNECTION.

## 06 / Open to good ideas — `#collaborate`

> In `index.html` the eyebrow repeats "06". The Next.js site numbers its sections 01–06 in order.

- **Heading:** LET'S CREATE THE NEXT THING.
- **Intro:** Have a brand that belongs in our world? Want to sponsor an experience, play a set, bring a venue into the mix or build something unexpected together? Choose a category and tell us about it. The FREKVNCY team would love to hear from you.
- **Collaboration types:** Brand collaborations · Sponsorships & partnerships · Artists, DJs & performers · Venue & experience partners · Creators & community ideas
- **Form: "Send a collaboration enquiry"**
  - Name (required), Email (required), Phone / WhatsApp (optional)
  - Enquiry type (required): Brand collaboration · Sponsorship · Artist / DJ collaboration · Venue partnership · Creator / influencer collaboration · Community / volunteer · Other
  - Brand / organization (optional), Message (required)
  - Submit: SEND TO FREKVNCY ↗
  - How submission works: see [configuration.md](configuration.md#collaboration-form).

## 07 / Say hello — `#contact`

- **Heading:** STAY IN THE LOOP.
- **Text:** General questions, event enquiries or just a note—our inbox is open.
- **Details:** FREKVNCY · LUCKNOW, INDIA · Official email `frequency@gmail.com` · Instagram link

## Footer

FREKVNCY · THE CITY IS BETTER OFFLINE. · © 2026 FREKVNCY · LUCKNOW, INDIA
