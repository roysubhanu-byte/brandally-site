"use client";

import { useRef, type ReactNode } from "react";

// Phones: one card at a time, swipe or use the arrows. Tablet/desktop: normal grid.
export default function SnapRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth) + 16), behavior: "smooth" });
  };
  const arrow = "grid h-12 w-12 place-items-center rounded-xl border border-hair bg-white text-coal shadow-[0_1px_2px_rgba(43,36,35,0.06)] active:scale-95 transition";
  return (
    <div>
      <div
        ref={ref}
        data-snap
        className={`-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden [&>*]:w-[86%] [&>*]:shrink-0 [&>*]:snap-center md:[&>*]:w-auto ${className}`}
      >
        {children}
      </div>
      <div className="mt-6 flex justify-center gap-3 md:hidden">
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className={arrow}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M16 10H4m5-5l-5 5 5 5" /></svg>
        </button>
        <button type="button" aria-label="Next" onClick={() => go(1)} className={arrow}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 10h12m-5-5l5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}
