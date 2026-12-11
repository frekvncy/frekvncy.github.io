import { describe, expect, it } from "vitest";
import {
  clip,
  composeEmail,
  FIELDS,
  gmailUrl,
  mailtoUrl,
  MAX,
  SHORTENED_NOTE,
  SUBJECT_NAME_MAX,
  URL_MAX,
} from "@/lib/enquiry";
import { site } from "@/lib/site";

const base = {
  name: "Asha",
  email: "asha@example.com",
  phone: "",
  category: "Venue partnership",
  organization: "Cafe Lucknow",
  message: "We'd love to host a night.",
};

const deva = (n: number) => "नमस्ते".repeat(n);

describe("composeEmail", () => {
  it("builds a readable email from the form", () => {
    const { subject, body } = composeEmail(base);
    expect(subject).toBe("Venue partnership — Asha via frekvncy.github.io");
    expect(body).toBe(
      [
        "Hi FREKVNCY team,",
        "",
        "We'd love to host a night.",
        "",
        "—",
        "Name: Asha",
        "Email: asha@example.com",
        "Enquiry type: Venue partnership",
        "Brand / organization: Cafe Lucknow",
        "",
      ].join("\n"),
    );
  });

  it("leaves out empty optional fields", () => {
    const { body } = composeEmail({ ...base, organization: "  " });
    expect(body).not.toContain("Phone / WhatsApp:");
    expect(body).not.toContain("Brand / organization:");
  });

  it("lists details in the documented field order", () => {
    const { body } = composeEmail({ ...base, phone: "+91 90000 00000" });
    const positions = FIELDS.map((f) => body.indexOf(`${f.label}:`));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("trims whitespace and falls back when name or type is missing", () => {
    const { subject } = composeEmail({ message: "  hi  " });
    expect(subject).toBe("Enquiry — a visitor via frekvncy.github.io");
    expect(composeEmail({ message: "  hi  " }).body.startsWith("Hi FREKVNCY team,\n\nhi\n")).toBe(true);
  });

  it("caps the name in the subject", () => {
    const { subject } = composeEmail({ ...base, name: "N".repeat(60) });
    const name = subject.split(" — ")[1].replace(" via frekvncy.github.io", "");
    expect(Array.from(name)).toHaveLength(SUBJECT_NAME_MAX);
    expect(name.endsWith("…")).toBe(true);
  });

  it("caps each detail field at its max length", () => {
    const { body } = composeEmail({ ...base, organization: "x".repeat(1500) });
    const line = body.split("\n").find((l) => l.startsWith("Brand / organization: "))!;
    expect(Array.from(line.replace("Brand / organization: ", ""))).toHaveLength(MAX.organization);
  });

  it("keeps a short message whole and adds no note", () => {
    expect(composeEmail(base).body).not.toContain(SHORTENED_NOTE);
  });

  const worstCases: Record<string, Record<string, string>> = {
    "long English message": { ...base, message: "word ".repeat(2000) },
    "long Hindi message": { ...base, message: deva(1000) },
    "long emoji message": { ...base, message: "🎶".repeat(3000) },
    "long Hindi name + long message": { ...base, name: deva(60), message: "m".repeat(1400) },
    "every field oversized": {
      name: deva(100),
      email: "a".repeat(240) + "@b.co",
      phone: "9".repeat(40),
      category: "Other",
      organization: deva(100),
      message: "🎶".repeat(3000),
    },
  };

  for (const [label, data] of Object.entries(worstCases)) {
    it(`always fits in a mailto: link (${label})`, () => {
      const draft = composeEmail(data);
      expect(mailtoUrl(draft).length).toBeLessThanOrEqual(URL_MAX);
      expect(draft.body).toContain(SHORTENED_NOTE);
      expect(draft.body.startsWith("Hi FREKVNCY team,")).toBe(true);
    });
  }

  it("uses as much of a long message as fits", () => {
    const draft = composeEmail({ ...base, message: "word ".repeat(2000) });
    // Within a few characters of the limit, not cut far shorter.
    expect(mailtoUrl(draft).length).toBeGreaterThan(URL_MAX - 20);
  });

  it("never splits an emoji when shortening", () => {
    const { body } = composeEmail({ ...base, message: "🎶".repeat(3000) });
    expect(body).not.toMatch(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/); // no lone high surrogate
    expect(() => encodeURIComponent(body)).not.toThrow();
  });
});

describe("clip", () => {
  it("returns short strings unchanged", () => {
    expect(clip("abc", 5)).toBe("abc");
    expect(clip("abcde", 5)).toBe("abcde");
  });
  it("cuts to n characters including the ellipsis", () => {
    expect(clip("abcdef", 4)).toBe("abc…");
  });
  it("counts emoji as one character", () => {
    expect(clip("🎶🎶🎶🎶", 3)).toBe("🎶🎶…");
  });
});

describe("mailtoUrl / gmailUrl", () => {
  const draft = { subject: "Hi & bye?", body: "Line 1\nLine 2 — ok" };

  it("addresses the site's contact email and round-trips subject and body", () => {
    const url = new URL(mailtoUrl(draft));
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(site.contactEmail);
    expect(decodeURIComponent(url.search.match(/subject=([^&]*)/)![1])).toBe(draft.subject);
    expect(decodeURIComponent(url.search.match(/body=([^&]*)/)![1])).toBe(draft.body);
  });

  it("builds a Gmail compose link with the same email", () => {
    const url = new URL(gmailUrl(draft));
    expect(url.origin + url.pathname).toBe("https://mail.google.com/mail/");
    expect(url.searchParams.get("view")).toBe("cm");
    expect(url.searchParams.get("to")).toBe(site.contactEmail);
    expect(url.searchParams.get("su")).toBe(draft.subject);
    expect(url.searchParams.get("body")).toBe(draft.body);
  });
});
