"use client";

import { useState } from "react";
import { TESTIMONIALS, type Testimonial } from "@/lib/testimonials";

function Quote({ text }: { text: string }) {
  const parts = text.split("{AGENCY}");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <span aria-label="agency name hidden" className="mx-0.5 inline-block select-none rounded bg-stone/25 px-1 align-baseline blur-[3px]">
              Agency Name
            </span>
          )}
        </span>
      ))}
    </>
  );
}

function Card({ t }: { t: Testimonial }) {
  const [open, setOpen] = useState(false);
  const long = t.quote.length > 260;
  const clamp = long ? "line-clamp-6" : "";
  return (
    <figure className="flex flex-col rounded-xl border border-hair border-t-2 border-t-rust bg-white p-5">
      <figcaption className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.photo} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover grayscale" />
        <div className="min-w-0">
          <p className="text-sm font-bold text-coal">{t.name}</p>
          <p className="text-[10.5px] uppercase leading-snug tracking-wider text-stone">{t.role}</p>
        </div>
      </figcaption>
      <blockquote className={`mt-4 text-[14px] leading-relaxed text-coal ${!open ? clamp : ""}`}>
        &ldquo;<Quote text={t.quote} />
        {t.truncated ? "…" : ""}&rdquo;
      </blockquote>
      {clamp && (
        <div className="mt-auto pt-4">
          <button onClick={() => setOpen(!open)} className="text-[11px] uppercase tracking-wider text-rust underline">
            {open ? "Less" : "Read more"}
          </button>
        </div>
      )}
    </figure>
  );
}

export default function Testimonials({ limit }: { limit?: number }) {
  // Moving row of every review (limit kept for API compatibility; a marquee needs the full set
  // to fill wide screens). Pauses on hover so people can read; reduced-motion users get a scroll row.
  void limit;
  const list = TESTIMONIALS;
  return (
    <div className="review-marquee group relative -mx-4 overflow-hidden px-4 py-3 sm:mx-0" style={{ maskImage: "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)" }}>
      <div data-no-reveal className="review-track flex w-max items-start gap-4">
        {[...list, ...list].map((t, i) => (
          <div key={`${t.name}-${i}`} className="w-[300px] shrink-0 sm:w-[380px]" aria-hidden={i >= list.length || undefined}>
            <Card t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}
