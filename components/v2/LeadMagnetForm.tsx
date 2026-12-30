"use client";

import { useState } from "react";

const field =
  "w-full rounded-lg border border-hair bg-paper px-4 py-3 text-sm text-coal placeholder-stone/60 outline-none transition focus:border-coal focus:bg-white";

type W = { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

export default function LeadMagnetForm({ slug }: { slug: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const d = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/kit-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          website_url: d.get("website_url"),
          business_name: d.get("business_name"),
          email: d.get("email"),
          company_fax: d.get("company_fax"),
          referrer: window.location.href,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error();
      setStatus("sent");
      const w = window as unknown as W;
      w.gtag?.("event", "generate_lead", { lead_magnet: slug });
      w.fbq?.("trackCustom", "LeadMagnetDownload", { lead_magnet: slug });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl bg-paper px-5 py-8 text-center" role="status">
        <p className="font-display text-2xl text-coal">Thanks!</p>
        <p className="mt-3 text-sm leading-relaxed text-stone">
          Check your inbox for an email from Subhanu at BrandAlly with your download link. If you don&apos;t see it, take a look in spam.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <L label="Website URL">
        <input name="website_url" required maxLength={300} placeholder="yourbusiness.com" inputMode="url" autoComplete="url" className={field} />
      </L>
      <L label="Business name">
        <input name="business_name" required maxLength={150} placeholder="Your business name" autoComplete="organization" className={field} />
      </L>
      <L label="Email">
        <input name="email" type="email" required maxLength={254} placeholder="you@yourbusiness.com" autoComplete="email" className={field} />
      </L>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && <p className="text-sm text-rust">Something went wrong. Please try again.</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-rust py-3.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-rust-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Email me the playbook"}
      </button>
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
