"use client";

import { useEffect, useState } from "react";
import LeadMagnetForm from "./LeadMagnetForm";

export default function PlaybookCTA({ slug, cover, dark = false }: { slug: string; cover: string; dark?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="text-center">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full max-w-md flex-col items-center rounded-xl bg-rust px-6 py-4 text-white shadow-[0_14px_30px_-12px_rgba(220,68,65,0.7)] transition hover:-translate-y-0.5 hover:bg-rust-dark"
      >
        <span className="text-[17px] font-bold uppercase tracking-wide sm:text-[19px]">Send me the free playbook</span>
        <span className="mt-1 text-[12px] text-white/85">25 pages. Free. Straight to your inbox.</span>
      </button>
      <p className={`mt-3 text-[12px] ${dark ? "text-white/60" : "text-stone"}`}>No spam. Unsubscribe any time.</p>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Get the playbook"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-6 text-left shadow-2xl sm:rounded-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-stone hover:bg-paper hover:text-coal"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" />
              </svg>
            </button>
            <div className="mb-5 flex items-center gap-4 pr-8">
              <img src={cover} alt="The Million Dollar Dog Business playbook cover" width={64} height={83} className="w-16 rounded shadow-md" />
              <div>
                <p className="font-display text-2xl leading-tight text-coal">Where should we send it?</p>
                <p className="mt-1 text-[13px] text-stone">We&apos;ll email you the download link.</p>
              </div>
            </div>
            <LeadMagnetForm slug={slug} />
          </div>
        </div>
      )}
    </div>
  );
}
