/**
 * Collaboration enquiry → email. The form (components/CollabForm.tsx) composes
 * an email in the visitor's own email app; nothing is sent from the site.
 * Pure functions, unit-tested in tests/enquiry.test.ts.
 */
import { site } from "./site";

/**
 * Max length of the whole mailto: URL (subject + body, encoded). Some
 * browsers and mail apps drop or cut links over ~2,000 characters.
 */
export const URL_MAX = 1900;
export const SHORTENED_NOTE = "…\n[Message shortened. Please paste the rest here.]";
export const SUBJECT_NAME_MAX = 40;

/** Field order and labels in the email, with per-field length caps (also set as maxLength on the inputs). */
export const FIELDS = [
  { key: "name", label: "Name", max: 60 },
  { key: "email", label: "Email", max: 254 },
  { key: "phone", label: "Phone / WhatsApp", max: 30 },
  { key: "category", label: "Enquiry type", max: 60 },
  { key: "organization", label: "Brand / organization", max: 80 },
] as const;

export type FieldKey = (typeof FIELDS)[number]["key"];
export const MAX = Object.fromEntries(FIELDS.map((f) => [f.key, f.max])) as Record<FieldKey, number>;

export type Draft = { subject: string; body: string };

/** Clip to n characters (adding "…") without splitting emoji / surrogate pairs. */
export function clip(s: string, n: number): string {
  const chars = Array.from(s);
  return chars.length > n ? chars.slice(0, n - 1).join("") + "…" : s;
}

export function mailtoUrl({ subject, body }: Draft, to: string = site.contactEmail): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Gmail's web compose window, for visitors with no email app set up. */
export function gmailUrl({ subject, body }: Draft, to: string = site.contactEmail): string {
  const q = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${q}`;
}

/**
 * Turn the form fields into a readable email that always fits in a mailto:
 * link. Every field is capped; if the link is still too long, the message is
 * shortened (counting encoded length, since non-Latin text and emoji grow
 * up to ~9x when encoded), and as a last resort the longest detail fields.
 */
export function composeEmail(data: Record<string, string>): Draft {
  const vals = Object.fromEntries(
    FIELDS.map((f) => [f.key, clip((data[f.key] || "").trim(), f.max)]),
  ) as Record<string, string>;
  const subject = `${vals.category || "Enquiry"} — ${clip(vals.name || "a visitor", SUBJECT_NAME_MAX)} via frekvncy.github.io`;
  const build = (message: string): Draft => {
    const details = FIELDS.filter((f) => vals[f.key])
      .map((f) => `${f.label}: ${vals[f.key]}`)
      .join("\n");
    return { subject, body: `Hi FREKVNCY team,\n\n${message}\n\n—\n${details}\n` };
  };
  const fits = (message: string) => mailtoUrl(build(message)).length <= URL_MAX;

  const message = (data.message || "").trim();
  if (fits(message)) return build(message);

  // Last resort for pathological input: shrink the longest detail field until
  // even an empty message (plus the note) fits.
  while (!fits(SHORTENED_NOTE)) {
    const longest = FIELDS.map((f) => f.key as string).reduce((a, b) =>
      Array.from(vals[a]).length >= Array.from(vals[b]).length ? a : b,
    );
    const len = Array.from(vals[longest]).length;
    if (len <= 8) break;
    vals[longest] = clip(vals[longest], Math.floor(len * 0.8));
  }

  // Keep as much of the message as fits.
  const chars = Array.from(message);
  let lo = 0;
  let hi = chars.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (fits(chars.slice(0, mid).join("") + SHORTENED_NOTE)) lo = mid;
    else hi = mid - 1;
  }
  return build(chars.slice(0, lo).join("") + SHORTENED_NOTE);
}
