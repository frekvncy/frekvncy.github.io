# Configuration and launch checklist

## Site settings (`lib/site.ts`)

```ts
export const site = {
  name: "FREKVNCY",
  location: "Lucknow, India",
  contactEmail: "frekvncy@gmail.com",
  instagramUrl: "",   // empty → Instagram link hidden
  formEndpoint: "",   // empty → enquiries open the visitor's email app
};
```

## Contact

- **Email:** `frekvncy@gmail.com`
- **Instagram:** not set yet; the link stays hidden until `instagramUrl` is set.
- **Location:** Lucknow, India

## Collaboration form

`components/CollabForm.tsx`. When it's submitted, the form builds a payload with `name, email, phone, category, organization, message`, plus `brand: "FREKVNCY"` and `submittedAt`.

1. If `formEndpoint` is set, it POSTs the payload as JSON. On success it shows "Thank you — your enquiry has been sent."
2. Otherwise, or if the POST fails, it opens the visitor's email app with a `mailto:` addressed to `contactEmail`.

To receive submissions without relying on the visitor's email app, set `formEndpoint` (`site.formEndpoint` in `lib/site.ts`) to a form service that accepts JSON POSTs, such as Formspree, Basin or Getform.

## Open items before launch

- [x] Founder portrait added (`public/founder/mugdha-roy.jpeg`).
- [ ] Set the real Instagram URL (`site.instagramUrl`).
- [x] Contact email set to `frekvncy@gmail.com`.
- [ ] Optionally connect a form endpoint.
- [x] Sections numbered 01–06.
- [x] Event Studio retired (it only saved to one browser).
- [x] About, Founder, Team, Collaborate and Contact content on the site; the old one-page `index.html` removed.
- [ ] Replace the Memory and Gallery placeholders: unused copy for them is in [content.md](content.md#unused-copy), and they need real photos.
