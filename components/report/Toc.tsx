"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/components/v2/ui";

type Item = { id: string; label: string };

function useCurrent(items: Item[]) {
  const [current, setCurrent] = useState(items[0].id);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = items[0].id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) next = id;
      }
      setCurrent(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);
  return current;
}

function Links({ items, current, onPick }: { items: Item[]; current: string; onPick?: () => void }) {
  return (
    <ol className="space-y-0.5">
      {items.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            onClick={onPick}
            aria-current={current === t.id ? "location" : undefined}
            className={cx(
              "block rounded-r-md border-l-2 py-1.5 pl-3 pr-2 text-[13px] leading-snug transition-colors",
              current === t.id ? "border-rust bg-paper font-bold text-coal" : "border-hair text-stone hover:border-stone hover:text-coal"
            )}
          >
            {t.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function DesktopToc({ items }: { items: Item[] }) {
  const current = useCurrent(items);
  return (
    <nav aria-label="Contents" className="max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl bg-white p-4 shadow-[0_18px_40px_-28px_rgba(43,36,35,0.5)] ring-1 ring-hair">
      <p className="mb-3 font-display text-lg text-coal">Contents</p>
      <Links items={items} current={current} />
    </nav>
  );
}

export function MobileToc({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const current = useCurrent(items);
  return (
    <details ref={ref} className="group border-b border-hair bg-white">
      <summary className="mx-auto flex max-w-6xl cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-[14px] text-coal sm:px-6 [&::-webkit-details-marker]:hidden">
        <span className="font-bold">Contents</span>
        <span aria-hidden="true" className="text-xl leading-none text-stone">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <nav aria-label="Contents" className="max-h-[60vh] overflow-y-auto px-4 pb-4 sm:px-6">
        <Links items={items} current={current} onPick={() => ref.current?.removeAttribute("open")} />
      </nav>
    </details>
  );
}
