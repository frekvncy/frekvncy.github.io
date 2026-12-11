import { describe, expect, it } from "vitest";
import { events, prettyDate, toRecords, type FrekvncyEvent } from "@/lib/events";

const ev = (over: Partial<FrekvncyEvent>): FrekvncyEvent => ({
  id: over.id ?? Math.random().toString(36),
  title: "Night",
  date: "2026-01-01",
  description: "d",
  ...over,
});

describe("toRecords", () => {
  it("sorts newest first and numbers cards in that order", () => {
    const recs = toRecords([ev({ id: "a", date: "2026-01-05" }), ev({ id: "b", date: "2026-03-01" }), ev({ id: "c", date: "2025-12-31" })]);
    expect(recs.map((r) => r.id)).toEqual(["b", "a", "c"]);
    expect(recs.map((r) => r.n)).toEqual([1, 2, 3]);
  });

  it("does not mutate the input list", () => {
    const list = [ev({ id: "a", date: "2026-01-01" }), ev({ id: "b", date: "2026-02-01" })];
    const copy = structuredClone(list);
    toRecords(list);
    expect(list).toEqual(copy);
  });

  it("falls back to the title's first letter for the card symbol", () => {
    expect(toRecords([ev({ title: "  diwali night" })])[0].symbol).toBe("D");
    expect(toRecords([ev({ title: "x", symbol: "★" })])[0].symbol).toBe("★");
  });

  it("uses the event colour, else cycles through the palette", () => {
    const recs = toRecords([ev({ id: "a", date: "2026-03-01", color: "#123456" }), ev({ id: "b", date: "2026-02-01" })]);
    expect(recs[0].color).toBe("#123456");
    expect(recs[1].color).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("keeps seed colours for browser-saved copies of seed events", () => {
    const seed = events[0];
    const saved = { ...seed, color: undefined };
    expect(toRecords([saved])[0].color).toBe(seed.color);
  });

  it("puts the cover image first in the gallery", () => {
    const [r] = toRecords([ev({ image: "/events/cover.jpg", images: ["/events/1.jpg", "/events/2.jpg"] })]);
    expect(r.gallery).toEqual(["/events/cover.jpg", "/events/1.jpg", "/events/2.jpg"]);
    expect(toRecords([ev({})])[0].gallery).toEqual([]);
  });
});

describe("prettyDate", () => {
  it("formats ISO dates in Indian English", () => {
    expect(prettyDate("2026-11-21")).toBe(
      new Date("2026-11-21T12:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    );
    expect(prettyDate("2026-11-21")).toMatch(/21/);
    expect(prettyDate("2026-11-21")).toMatch(/2026/);
  });
  it("handles missing and invalid dates", () => {
    expect(prettyDate()).toBe("Date to be announced");
    expect(prettyDate("soon")).toBe("soon");
  });
});

describe("event data", () => {
  it("has unique ids and valid required fields", () => {
    const ids = events.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of events) {
      expect(e.title.trim()).not.toBe("");
      expect(e.description.trim()).not.toBe("");
      expect(e.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(new Date(e.date + "T12:00:00").getTime())).toBe(false);
      if (e.status) expect(["UPCOMING", "PAST", "ANNOUNCEMENT"]).toContain(e.status);
    }
  });
});
