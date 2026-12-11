"use client";

import { useState } from "react";
import { collab, site } from "@/lib/site";

/**
 * Collaboration enquiry form. POSTs JSON to site.formEndpoint when one is set;
 * otherwise (or if the POST fails) opens the visitor's email app.
 */
export default function CollabForm() {
  const [status, setStatus] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const payload = { ...data, brand: site.name, submittedAt: new Date().toISOString() };

    if (site.formEndpoint) {
      try {
        const r = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!r.ok) throw new Error(String(r.status));
        setStatus("Thank you — your enquiry has been sent.");
        form.reset();
        return;
      } catch {
        setStatus("Online submission failed. Opening your email app instead.");
      }
    }

    const subject = encodeURIComponent(`${data.category ? data.category + " — " : ""}FREKVNCY enquiry`);
    const body = encodeURIComponent(
      Object.entries(payload)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n"),
    );
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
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
        {status}
      </p>
    </form>
  );
}
