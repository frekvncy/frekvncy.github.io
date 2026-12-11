export type EventStatus = "UPCOMING" | "PAST" | "ANNOUNCEMENT" | (string & {});

export interface FrekvncyEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string;
  city?: string;
  status?: EventStatus;
  venue?: string;
  price?: string;
  description: string;
  /** Cover image path, e.g. "/events/diwali.jpg" (place files in /public). */
  image?: string;
  /** Extra gallery images. */
  images?: string[];
  /** Big character shown on the card when there is no image. */
  symbol?: string;
  /** Card background colour. */
  color?: string;
}

/** Edit this list to add, change or remove events. */
export const events: FrekvncyEvent[] = [
  {
    id: "frek-diwali-2026",
    title: "Diwali House Party",
    date: "2026-11-07",
    time: "Evening",
    city: "Lucknow",
    status: "PAST",
    venue: "Private venue",
    color: "#ffb83e",
    description:
      "A private festive gathering for music, conversations, games and unexpected connections.",
  },
  {
    id: "frek-thxgiving-2026",
    title: "THXGIVING '26",
    date: "2026-11-21",
    time: "7 PM onwards",
    city: "Lucknow",
    status: "PAST",
    venue: "Ashiana, Lucknow",
    color: "#ff2948",
    description:
      "A toast to the beautifully lost. A night celebrating connections, unexpected friendships and the people who make life interesting.",
  },
];

/** Events saved by the old Event Studio in this browser override the list above. */
export const STORE_KEY = "frekvncy_events_v2";

const palette = ["#ff2948", "#c6ff32", "#873cff", "#24c8ff", "#ffb83e", "#ff70ac"];

export interface ArchiveRecord extends FrekvncyEvent {
  n: number;
  symbol: string;
  color: string;
  gallery: string[];
}

export function toRecords(list: FrekvncyEvent[]): ArchiveRecord[] {
  const seedById = Object.fromEntries(events.map((e) => [e.id, e]));
  return [...list]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .map((e, i) => {
      const seed = seedById[e.id] ?? {};
      return {
        ...e,
        n: i + 1,
        symbol: e.symbol || seed.symbol || String(e.title || "F").trim().charAt(0).toUpperCase(),
        color: e.color || seed.color || palette[i % palette.length],
        gallery: [...(e.image ? [e.image] : []), ...(Array.isArray(e.images) ? e.images : [])],
      };
    });
}

export function prettyDate(d?: string) {
  if (!d) return "Date to be announced";
  const x = new Date(d + "T12:00:00");
  return isNaN(x.getTime())
    ? d
    : x.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
