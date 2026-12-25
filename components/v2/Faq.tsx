"use client";

import { useState } from "react";
import { FaqSchema } from "./ui";

// Every answer stays in the DOM (and in the raw server HTML) so crawlers and
// AI search bots can read it. Closed answers are collapsed visually with CSS.
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-2.5">
      <FaqSchema items={items} />
      {items.map((i, n) => {
        const isOpen = open === n;
        return (
          <div key={i.q} className="rounded-xl border border-hair bg-white">
            <button
              onClick={() => setOpen(isOpen ? -1 : n)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${n}`}
            >
              <span className="font-display text-lg text-coal">{i.q}</span>
              <span className="text-xl text-stone" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div
              id={`faq-answer-${n}`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 -mt-1 text-sm leading-relaxed text-stone">{i.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
