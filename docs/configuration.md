# Configuration and launch checklist

## Site settings

### Next.js site: `lib/site.ts`

```ts
export const site = {
  name: "FREKVNCY",
  location: "Lucknow, India",
  contactEmail: "frequency@gmail.com",
  instagramUrl: "",   // empty → Instagram link hidden
  formEndpoint: "",   // empty → enquiries open the visitor's email app
};
```

### `index.html`

The inline script begins with:

```js
const SITE_SETTINGS = {
  instagramUrl: "https://www.instagram.com/", // placeholder: set the real profile URL
  contactEmail: "frequency@gmail.com",
  formEndpoint: "",                          // optional: a form service URL
};
```

## Contact

- **Email:** `frequency@gmail.com`. Note that the address is spelled *frequency*, not *frekvncy*; confirm this is the intended inbox.
- **Instagram:** not set yet. `index.html` points to `instagram.com`; the Next.js site hides the link until `instagramUrl` is set.
- **Location:** Lucknow, India

## Collaboration form

Both sites behave the same way (Next.js: `components/CollabForm.tsx`). When it's submitted, the form builds a payload with `name, email, phone, category, organization, message`, plus `brand: "FREKVNCY"` and `submittedAt`.

1. If `formEndpoint` is set, it POSTs the payload as JSON. On success it shows "THANK YOU — YOUR ENQUIRY HAS BEEN SENT."
2. Otherwise, or if the POST fails, it opens the visitor's email app with a `mailto:` addressed to `contactEmail`.

To receive submissions without relying on the visitor's email app, set `formEndpoint` (`site.formEndpoint` in `lib/site.ts`) to a form service that accepts JSON POSTs, such as Formspree, Basin or Getform.

## Open items before launch

- [ ] Add the founder portrait (missing). For Next.js: `public/founder/…` + `founder.photo` in `lib/site.ts`.
- [ ] Set the real Instagram URL (`site.instagramUrl`).
- [ ] Confirm the contact email.
- [ ] Optionally connect a form endpoint.
- [x] Section numbering on the Next.js site is 01–06 (`index.html` still repeats "06").
- [ ] Replace the Memory and Gallery placeholder panels with real photos and video.
- [ ] Decide on the Event Studio: hide it in production or remove it (see [events.md](events.md#event-studio-indexhtml-only)).
- [x] About, Founder, Team, Collaborate and Contact content moved into the Next.js site.
- [ ] Decide what to do with `index.html` now that its content is on the Next.js site: keep it as a design reference, delete it, or adopt its visual style. It is not deployed.
- [ ] Settle on one visual style. `index.html` uses Google Fonts (Space Grotesk, DM Sans, DM Mono) with cyan and lime; the Next.js app uses Arial with lime, red and purple (see [DESIGN.md](../DESIGN.md)).
