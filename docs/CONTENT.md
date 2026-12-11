# Page content

The site's copy, section by section, in page order. Anchors are shown as `#id`. Copy lives in `lib/site.ts` unless noted otherwise.

## Head (`app/layout.tsx`)

- **Title:** FREKVNCY — Find Your FREKVNCY
- **Description:** FREKVNCY — an independent offline social community in Lucknow for music, culture, creative experiences and real human connection. Explore the event archive.
- **Share image:** `app/opengraph-image.png`, with alt text in `app/opengraph-image.alt.txt`

## Sections

| # | Section | Anchor | Source |
| --- | --- | --- | --- |
| — | Hero (with FM signal art) + ticker | `#` | `app/page.tsx`, `signal`, `ticker` |
| 01 | The case files: Event archive | `#archive` | `lib/events.ts` |
| 02 | The idea | `#about` | `about` |
| 03 | A note from the founder | `#founder` | `founder` |
| 04 | The people making it happen | `#team` | `team` |
| 05 | Open to good ideas | `#collaborate` | `collab`, `components/CollabForm.tsx` |
| 06 | Say hello | `#contact` | `site` |

## Header

Logo `FREKVNCY`. Links: Home · Archive · About · Founder · Team · Collaborate · Contact.

## Hero

- **Eyebrow:** THE EVENT ARCHIVE / VOL. 01 · LUCKNOW, INDIA
- **Headline:** FIND YOUR / FREK.
- **Text:** Every gathering has a story. Explore the nights, the music, the people and the unexpected connections that make FREKVNCY what it is. Less screen time. More life happening.
- **Button:** EXPLORE THE ARCHIVE ↗

### FM signal (hero art)

A frequency-modulation diagram drawn into the hero art (`signal` in `lib/site.ts`):

- **Rows:** 01 / MESSAGE — The people · 02 / CARRIER — The music · 03 / FM SIGNAL — The night
- **Readout:** β = 4.0 · SLIDE ACROSS TO MODULATE
- **Alt text (screen readers):** Animated frequency-modulation diagram: a slow message wave (the people), a fast carrier wave (the music), and the lime FM signal (the night), whose waves bunch together wherever the message peaks.

## Ticker

PEOPLE OVER SCREENS / MUSIC WITHOUT BOUNDARIES / STRANGERS TO STORIES / CREATIVE FREEDOM / THE CITY IS BETTER OFFLINE

## 01 / The case files — `#archive`

- **Heading:** EVENT ARCHIVE.
- **Intro:** House parties, underground sounds, creative sessions and community-led experiences. Filter by upcoming or past, then select an event to open its case file.
- **Empty state:** No events in this section just yet. Keep an eye on this space.
- **Dialog, no photos:** Photographs and recaps from this night will be added here.
- Events: see [EVENTS.md](EVENTS.md).

## 02 / The idea — `#about`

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

## 03 / A note from the founder — `#founder`

- **Heading:** THE PERSON BEHIND THE FREKVNCY.
- **Letter:** opens "FREKVNCY started with a simple thought — what if meeting people could feel a little more natural, meaningful, and real?" and signs off "With love, Mugdha Roy". The full text is in [PEOPLE.md](PEOPLE.md#founders-letter).
- **Closing quote:** "I didn't want to build another party page…"

## 04 / The people making it happen — `#team`

- **Heading:** A SMALL TEAM. BIG FREKVNCY.
- **Intro:** Different strengths, one shared idea: building a community that feels better experienced offline.
- Team cards: see [PEOPLE.md](PEOPLE.md#team).
- **Footnote:** BUILT BY PEOPLE. POWERED BY CONNECTION.

## 05 / Open to good ideas — `#collaborate`

- **Heading:** LET'S CREATE THE NEXT THING.
- **Intro:** Have a brand that belongs in our world? Want to sponsor an experience, play a set, bring a venue into the mix or build something unexpected together? Choose a category and tell us about it. The FREKVNCY team would love to hear from you.
- **Collaboration types:** Brand collaborations · Sponsorships & partnerships · Artists, DJs & performers · Venue & experience partners · Creators & community ideas
- **Form: "Send a collaboration enquiry"**
  - Name (required), Email (required), Phone / WhatsApp (optional)
  - Enquiry type (required): Brand collaboration · Sponsorship · Artist / DJ collaboration · Venue partnership · Creator / influencer collaboration · Community / volunteer · Other
  - Brand / organization (optional), Message (required)
  - Button: COMPOSE EMAIL ↗. Help text: "Opens your email app with your enquiry ready to send to frekvncy@gmail.com."
  - How submission works: see [CONFIGURATION.md](CONFIGURATION.md#collaboration-form).

## 06 / Say hello — `#contact`

- **Heading:** STAY IN THE LOOP.
- **Text:** General questions, event enquiries or just a note—our inbox is open.
- **Details:** FREKVNCY · LUCKNOW, INDIA · `frekvncy@gmail.com` · [Instagram](https://www.instagram.com/frekvncy/)

## Footer

FREKVNCY · The city is better offline · © 2026 FREKVNCY · Lucknow, India · email · BACK TO TOP ↑

Credit line below: **Made by Mridul Roy with ❤️**. The name links to https://d4rkr0n1n.github.io and opens in a new tab (`site.credit` in `lib/site.ts`).

---

## Unused copy

Approved lines from the earlier one-page design that aren't on the site yet. Use them in new sections, social posts or event pages.

- **Alternative hero:** FIND YOUR PEOPLE. FEEL THE FREK. / "A culture built around music, alternative experiences, creative expression and genuine human connection." / Kicker: INDEPENDENT OFFLINE SOCIAL COMMUNITY · LUCKNOW, INDIA
- **Hero side note:** NOT ANOTHER CLUB. NOT ANOTHER SCROLL. JUST REAL LIFE, IN REAL TIME.
- **Scroll cue:** SCROLL TO TUNE IN ↓
- **Visual band:** MAKE SPACE. MAKE MEMORIES.
- **Events heading:** THE NEXT TRANSMISSION. / "Discover upcoming gatherings, explore the details and find the experience that feels like your kind of night."
- **Memory bank:** GOOD NIGHTS. BETTER STORIES. / "Not just a list of events. A living archive of the people, moments, sounds and little details that make every gathering its own thing." / Panels: The people / the connections · The sound / the selectors · The night / the energy · The details / the art · The afterglow / the stories
- **Gallery:** THE SCENES WE CREATE. (eyebrow: THE VISUAL FREKVNCY) / "A visual diary of the FREKVNCY universe—music, people, art, spaces and everything in between." / Frames: Community / in real life · House / techno / sound · Creative expression · Unexpected connections · The city after dark

The Memory bank and Gallery need real photos before they can go on the site.
