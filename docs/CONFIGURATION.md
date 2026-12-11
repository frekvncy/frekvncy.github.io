# Configuration and launch checklist

## Site settings (`lib/site.ts`)

```ts
export const site = {
  name: "FREKVNCY",
  location: "Lucknow, India",
  contactEmail: "frekvncy@gmail.com",
  instagramUrl: "https://www.instagram.com/frekvncy/",   // empty → Instagram link hidden
};
```

## Contact

- **Email:** `frekvncy@gmail.com`
- **Instagram:** [@frekvncy](https://www.instagram.com/frekvncy/) (the link is hidden if `instagramUrl` is empty)
- **Location:** Lucknow, India

## Collaboration form

`components/CollabForm.tsx`. The form **composes an email**; nothing is sent from the site itself.

When the visitor presses **COMPOSE EMAIL ↗**, their email app opens a new message to `contactEmail`, ready to send:

```text
To:      frekvncy@gmail.com
Subject: <Enquiry type> — <Name> via frekvncy.github.io

Hi FREKVNCY team,

<Message>

—
Name: …
Email: …
Phone / WhatsApp: …        (only if filled in)
Enquiry type: …
Brand / organization: …    (only if filled in)
```

- Very long messages are shortened to fit email-link limits, with a note asking the visitor to paste the rest.
- After pressing the button, the form shows: "Your email is ready…", plus a **Try again** link, an **Open in Gmail** link (for visitors with no email app set up) and the plain address.
- Replies go to the visitor's own address, because the email comes from their account.

## Open items before launch

- [x] Founder portrait added (`public/founder/mugdha-roy.jpeg`).
- [x] Set the real Instagram URL (`site.instagramUrl`).
- [x] Contact email set to `frekvncy@gmail.com`.
- [x] Sections numbered 01–06.
- [x] Event Studio retired (it only saved to one browser).
- [x] About, Founder, Team, Collaborate and Contact content on the site; the old one-page `index.html` removed.
- [ ] Replace the Memory and Gallery placeholders: unused copy for them is in [CONTENT.md](CONTENT.md#unused-copy), and they need real photos.
