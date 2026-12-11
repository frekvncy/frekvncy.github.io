"use client";

import { useState } from "react";
import { composeEmail, gmailUrl, mailtoUrl, MAX, type Draft } from "@/lib/enquiry";
import { collab, site } from "@/lib/site";

/**
 * Collaboration enquiry form. Submitting composes an email to
 * site.contactEmail in the visitor's own email app, prefilled with the
 * enquiry (see lib/enquiry.ts). Nothing is sent from the site itself.
 */
export default function CollabForm() {
  const [draft, setDraft] = useState<Draft | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const next = composeEmail(data);
    setDraft(next);
    // Runs inside the click, so browsers allow opening the email app.
    window.location.href = mailtoUrl(next);
  }

  return (
    <form
      className="collab-form"
      onSubmit={onSubmit}
      // Editing after a submit makes the saved draft stale: hide its links until the next submit.
      onChange={() => draft && setDraft(null)}
    >
      <div className="form-row">
        <input name="name" placeholder="Your name" aria-label="Your name" maxLength={MAX.name} required />
        <input name="email" type="email" placeholder="Email address" aria-label="Email address" maxLength={MAX.email} required />
      </div>
      <input name="phone" type="tel" placeholder="Phone / WhatsApp (optional)" aria-label="Phone or WhatsApp" maxLength={MAX.phone} />
      <select name="category" aria-label="Enquiry type" required defaultValue="">
        <option value="" disabled>
          Select enquiry type
        </option>
        {collab.enquiryTypes.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <input name="organization" placeholder="Brand / organization (optional)" aria-label="Brand or organization" maxLength={MAX.organization} />
      <textarea
        name="message"
        placeholder="Tell us about your idea, proposal or partnership..."
        aria-label="Message"
        required
      />
      <button className="cta" type="submit">
        COMPOSE EMAIL ↗
      </button>
      <p className="form-help">Opens your email app with your enquiry ready to send to {site.contactEmail}.</p>
      <p className="form-status" aria-live="polite">
        {draft && (
          <>
            Your email is ready. Just press send in your email app. Nothing opened?{" "}
            <a href={mailtoUrl(draft)}>Try again</a> ·{" "}
            <a href={gmailUrl(draft)} target="_blank" rel="noopener noreferrer">
              Open in Gmail
            </a>{" "}
            · or write to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </>
        )}
      </p>
    </form>
  );
}
