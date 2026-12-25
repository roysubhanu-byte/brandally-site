"use client";

import { useState } from "react";
import { TESTIMONIALS, LINKEDIN, type Testimonial } from "@/lib/testimonials";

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
      <blockquote className={`mt-4 text-[14px] leading-relaxed text-coal ${!open && t.quote.length > 260 ? "line-clamp-6" : ""}`}>
        &ldquo;<Quote text={t.quote} />
        {t.truncated ? "…" : ""}&rdquo;
      </blockquote>
      {(t.quote.length > 260 || t.truncated) && (
        <div className="mt-auto pt-4">
          {t.quote.length > 260 ? (
            <button onClick={() => setOpen(!open)} className="text-[11px] uppercase tracking-wider text-rust underline">
              {open ? "Less" : "Read more"}
            </button>
          ) : (
            <a href={LINKEDIN[t.about]} target="_blank" rel="noopener noreferrer" className="text-[11px] uppercase tracking-wider text-rust underline">
              Full text
            </a>
          )}
        </div>
      )}
    </figure>
  );
}

export default function Testimonials({ limit }: { limit?: number }) {
  const shown = TESTIMONIALS;
  const list = limit ? shown.slice(0, limit) : shown;
  return (
    <div>
      <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => <Card key={t.name} t={t} />)}
      </div>
    </div>
  );
}
