"use client";

import { useState } from "react";

const field =
  "w-full rounded-lg border border-hair bg-paper px-4 py-3 text-sm text-coal placeholder-stone/60 outline-none transition focus:border-coal focus:bg-white";

const SPEND = ["Under $5K / month", "$5K to $20K / month", "$20K to $50K / month", "$50K to $150K / month", "$150K+ / month", "Not running ads yet"];
const CHANNELS = ["Google", "Meta", "LinkedIn", "Not sure yet"];
const TYPES = ["D2C / ecommerce brand", "Dog training or daycare", "Local service business", "B2B / B2B SaaS", "Coaching / high-ticket", "Other"];

export default function AuditForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const d = new FormData(e.currentTarget);
    const eventId = crypto.randomUUID();
    const message = [`Monthly ad spend: ${d.get("spend")}`, `Primary channel: ${d.get("channel")}`, d.get("message") ? `Notes: ${d.get("message")}` : ""]
      .filter(Boolean)
      .join("\n");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.get("name"),
          business_email: d.get("email"),
          phone: d.get("phone"),
          website: d.get("website"),
          niche: d.get("type"),
          message,
          event_id: eventId,
          source_url: window.location.href,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      const w = window as unknown as { fbq?: (...a: unknown[]) => void };
      w.fbq?.("track", "Lead", {}, { eventID: eventId });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="py-10 text-center">
        <p className="font-display text-3xl text-coal">Got it.</p>
        <p className="mt-3 text-sm text-stone">Our founders will email you within 1 business day to set up the audit call.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <L label="Name"><input name="name" required placeholder="Your name" className={field} /></L>
      <L label="Work email"><input name="email" type="email" required placeholder="you@company.com" className={field} /></L>
      <L label="Phone"><input name="phone" type="tel" required placeholder="(555) 123-4567" className={field} /></L>
      <L label="Website URL"><input name="website" placeholder="https://" className={field} /></L>
      <L label="Business type">
        <select name="type" required defaultValue="" className={field}>
          <option value="" disabled>Select one</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </L>
      <div className="grid gap-4 sm:grid-cols-2">
        <L label="Monthly ad spend">
          <select name="spend" required defaultValue="" className={field}>
            <option value="" disabled>Select a range</option>
            {SPEND.map((t) => <option key={t}>{t}</option>)}
          </select>
        </L>
        <L label="Primary channel">
          <select name="channel" required defaultValue="" className={field}>
            <option value="" disabled>Google / Meta / LinkedIn</option>
            {CHANNELS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </L>
      </div>
      <L label="What should we look at first? (optional)">
        <textarea name="message" rows={3} className={field} placeholder="Where you're stuck, what you've tried" />
      </L>
      {status === "error" && <p className="text-sm text-rust">Something went wrong. Email support@brandally.net and we'll pick it up.</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-rust py-3.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-rust-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Claim free audit"}
      </button>
      <p className="text-center text-xs text-stone">
        Or email <a className="underline" href="mailto:support@brandally.net">support@brandally.net</a>
      </p>
    </form>
  );
}

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] text-coal">{label}</span>
      {children}
    </label>
  );
}
