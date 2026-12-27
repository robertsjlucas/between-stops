"use client";

import { useRef, useState, type FormEvent } from "react";

const labels = { general: "General enquiries", walks: "Walks", rides: "Rides", drives: "Drives" } as const;
type Brand = keyof typeof labels;

export function ContactForm({ sourceBrand }: { sourceBrand: Brand }) {
  const [brand, setBrand] = useState<Brand>(sourceBrand);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const requestId = useRef<string | null>(null);
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    inFlight.current = true;
    setSending(true);
    setStatus(null);
    requestId.current ||= crypto.randomUUID();
    let sourcePath = "";
    try {
      const referrer = new URL(document.referrer);
      if (["www.beyondthestops.com","beyondthestops.com","walks.beyondthestops.com"].includes(referrer.hostname)) sourcePath = referrer.pathname;
    } catch { /* no referrer */ }
    try {
      const result = await fetch("/walks/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"), email: fields.get("email"), message: fields.get("message"),
          website: fields.get("website"), brand, sourceBrand, sourcePath, requestId: requestId.current,
        }),
      });
      const data = await result.json().catch(() => null);
      if (!result.ok) throw new Error(data?.message || "Your message could not be sent. Please try again or email us directly.");
      setStatus({ kind: "success", text: data?.message || "Thank you. Your message has been sent." });
      form.reset();
      setBrand(sourceBrand);
      requestId.current = null;
    } catch (error) {
      setStatus({ kind: "error", text: error instanceof Error ? error.message : "Your message could not be sent. Please try again or email us directly." });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <label htmlFor="contact-brand">Enquiry about</label>
    <select id="contact-brand" value={brand} onChange={event => setBrand(event.target.value as Brand)}>
      {Object.entries(labels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}
    </select>
    <label htmlFor="contact-name">Your name</label>
    <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
    <label htmlFor="contact-email">Your email</label>
    <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
    <label htmlFor="contact-message">Message</label>
    <textarea id="contact-message" name="message" rows={6} minLength={5} maxLength={4000} required />
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this blank</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <p className="contact-note">We’ll only use your details to respond to your enquiry.</p>
    <button className="bts-home-button" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
    {status && <p className={`contact-status contact-status--${status.kind}`} role={status.kind === "error" ? "alert" : "status"}>{status.text}</p>}
  </form>;
}
