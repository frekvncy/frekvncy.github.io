import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FIELDS } from "@/lib/enquiry";
import { about, collab, founder, signal, site, team, ticker } from "@/lib/site";

const root = join(__dirname, "..");

describe("site settings", () => {
  it("has a valid contact email", () => {
    expect(site.contactEmail).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
  });
  it("uses https links for Instagram (when set) and the footer credit", () => {
    if (site.instagramUrl) expect(site.instagramUrl).toMatch(/^https:\/\//);
    expect(site.credit.url).toMatch(/^https:\/\//);
    expect(site.credit.name.trim()).not.toBe("");
  });
});

describe("founder", () => {
  it("points to a portrait that exists in public/", () => {
    if (!founder.photo) return; // empty hides the portrait
    expect(founder.photo.startsWith("/")).toBe(true);
    expect(existsSync(join(root, "public", founder.photo))).toBe(true);
  });
  it("has a letter and sign-off", () => {
    expect(founder.note.length).toBeGreaterThan(0);
    expect(founder.signoff.trim()).not.toBe("");
    expect(founder.quote.trim()).not.toBe("");
  });
});

describe("team", () => {
  it("has unique names and unique card initials", () => {
    expect(new Set(team.map((m) => m.name)).size).toBe(team.length);
    expect(new Set(team.map((m) => m.initials)).size).toBe(team.length);
  });
  it("uses 1–2 uppercase letters for initials", () => {
    for (const m of team) expect(m.initials).toMatch(/^[A-Z]{1,2}$/);
  });
});

describe("copy", () => {
  it("has three FM rows, one per trace", () => {
    expect(signal.rows).toHaveLength(3);
    expect(signal.alt.trim()).not.toBe("");
  });
  it("has the three values and the ticker phrases", () => {
    expect(about.values).toHaveLength(3);
    expect(ticker.length).toBeGreaterThan(0);
  });
  it("fits every enquiry type inside the email field cap", () => {
    const max = FIELDS.find((f) => f.key === "category")!.max;
    for (const t of collab.enquiryTypes) expect(Array.from(t).length).toBeLessThanOrEqual(max);
  });
});
