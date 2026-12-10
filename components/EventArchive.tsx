"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  events as seedEvents,
  prettyDate,
  STORE_KEY,
  toRecords,
  type ArchiveRecord,
  type FrekvncyEvent,
} from "@/lib/events";

const labels: Record<string, string> = {
  UPCOMING: "Upcoming",
  PAST: "Past events",
  ANNOUNCEMENT: "Announcements",
};

function Art({ r }: { r: ArchiveRecord }) {
  return (
    <div className="art" style={{ "--accent": r.color } as React.CSSProperties}>
      {r.gallery.length ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={r.gallery[0]} alt={r.title} />
      ) : (
        <strong>{r.symbol}</strong>
      )}
      <small>FILE / {String(r.n).padStart(2, "0")}</small>
    </div>
  );
}

export default function EventArchive() {
  const [list, setList] = useState<FrekvncyEvent[]>(seedEvents);
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<ArchiveRecord | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Read browser-saved events after hydration so server and client HTML match.
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (Array.isArray(stored)) setList(stored);
    } catch {}
  }, []);

  const records = useMemo(() => toRecords(list), [list]);
  const categories = useMemo(
    () => ["All", ...new Set(records.map((r) => r.status).filter(Boolean) as string[])],
    [records],
  );
  const visible = records.filter((r) => active === "All" || r.status === active);

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={c === active ? "active" : ""}
            aria-pressed={c === active}
            onClick={() => setActive(c)}
          >
            {labels[c] || c}
          </button>
        ))}
      </div>

      <div className="events">
        {visible.length ? (
          visible.map((r) => (
            <button key={r.id} className="event" onClick={() => setSelected(r)}>
              <Art r={r} />
              <div className="info">
                <div className="meta">
                  {prettyDate(r.date)} / {r.status || "Event"}
                </div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
                <div className="bottom">
                  <span>OPEN CASE FILE</span>
                  <span>↗</span>
                </div>
              </div>
            </button>
          ))
        ) : (
          <p className="empty">No events in this section just yet. Keep an eye on this space.</p>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button className="close" aria-label="Close event details" onClick={close}>
          ✕
        </button>
        {selected && (
          <>
            <Art r={selected} />
            <div className="detail">
              <div className="meta">
                {selected.status || "Event"} / {selected.city || "Lucknow"}
              </div>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <p>
                <b>Date:</b> {prettyDate(selected.date)}
                <br />
                <b>Time:</b> {selected.time || "Details soon"}
                <br />
                <b>Venue:</b> {selected.venue || "Shared with registered guests"}
                <br />
                <b>City:</b> {selected.city || "Lucknow"}
                {selected.price && (
                  <>
                    <br />
                    <b>Tickets:</b> {selected.price}
                  </>
                )}
              </p>
              <h3>Event gallery</h3>
              {selected.gallery.length ? (
                <div className="gallery">
                  {selected.gallery.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src + i} src={src} alt={`${selected.title} photograph ${i + 1}`} />
                  ))}
                </div>
              ) : (
                <p>Photographs and recaps from this night will be added here.</p>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
