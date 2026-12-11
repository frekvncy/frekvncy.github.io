"use client";

import { useState } from "react";
import { collab, site } from "@/lib/site";

/** Max encoded body length, keeping the mailto: URL under the ~2,000-character limit some clients have. */
const MAILTO_BODY_MAX = 1500;
const SHORTENED_NOTE = "…\n\n[Message shortened. Please paste the rest here.]";

type Status = { text: string; mailto?: string };

/** Build a prefilled mailto: URL, shortening the body to fit client limits. */
function buildMailto(data: Record<string, string>, payload: Record<string, string>) {
  const subject = encodeURIComponent(`${data.category ? data.category + " — " : ""}FREKVNCY enquiry`);
  let text = Object.entries(payload)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  // Long mailto: URLs are silently dropped or cut by some browsers and mail
  // apps. Measure the *encoded* length: non-ASCII text grows up to ~9x.
  if (encodeURIComponent(text).length > MAILTO_BODY_MAX) {
    const budget = MAILTO_BODY_MAX - encodeURIComponent(SHORTENED_NOTE).length;
    const chars = Array.from(text); // don't split emoji / surrogate pairs
    let lo = 0;
    let hi = chars.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (encodeURIComponent(chars.slice(0, mid).join("")).length <= budget) lo = mid;
      else hi = mid - 1;
    }
    text = chars.slice(0, lo).join("") + SHORTENED_NOTE;
  }
  return `mailto:${site.contactEmail}?subject=${subject}&body=${encodeURIComponent(text)}`;
}

/**
 * Collaboration enquiry form.
 * - With site.formEndpoint: POSTs JSON. If that fails, it shows a clickable
 *   "email us instead" link: browsers block opening a mail app after an async
 *   wait, but always allow a link the visitor clicks.
 * - Without an endpoint: opens the visitor's email app straight from the
 *   submit (still within the click), and also shows the link as a fallback.
 */
export default function CollabForm() {
  const [status, setStatus] = useState<Status>({ text: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const payload = { ...data, brand: site.name, submittedAt: new Date().toISOString() };
    const mailto = buildMailto(data, payload);

    if (site.formEndpoint) {
      setStatus({ text: "Sending…" });
      try {
        const r = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!r.ok) throw new Error(String(r.status));
        setStatus({ text: "Thank you — your enquiry has been sent." });
        form.reset();
      } catch {
        setStatus({ text: "Online submission failed. Your message is still here —", mailto });
      }
      return;
    }

    // No await above on this path, so this navigation still counts as part of the click.
    setStatus({ text: "Opening your email app… If nothing opens, use this link:", mailto });
    window.location.href = mailto;
  }

  return (
    <form className="collab-form" onSubmit={onSubmit}>
      <div className="form-row">
        <input name="name" placeholder="Your name" aria-label="Your name" required />
        <input name="email" type="email" placeholder="Email address" aria-label="Email address" required />
      </div>
      <input name="phone" type="tel" placeholder="Phone / WhatsApp (optional)" aria-label="Phone or WhatsApp" />
      <select name="category" aria-label="Enquiry type" required defaultValue="">
        <option value="" disabled>
          Select enquiry type
        </option>
        {collab.enquiryTypes.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <input name="organization" placeholder="Brand / organization (optional)" aria-label="Brand or organization" />
      <textarea
        name="message"
        placeholder="Tell us about your idea, proposal or partnership..."
        aria-label="Message"
        required
      />
      <button className="cta" type="submit">
        SEND TO FREKVNCY ↗
      </button>
      <p className="form-status" aria-live="polite">
        {status.text}
        {status.mailto && (
          <>
            {" "}
            <a href={status.mailto}>email us instead at {site.contactEmail} ↗</a>
          </>
        )}
      </p>
    </form>
  );
}
