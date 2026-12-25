"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type Slide = { media: ReactNode; title: string; desc: string; tag?: string };

const SPEED = 0.45; // px per frame (~27px/s)

export default function Carousel({ slides, aspect = "portrait" }: { slides: Slide[]; aspect?: "portrait" | "square" }) {
  const square = aspect === "square";
  const ref = useRef<HTMLDivElement>(null);
  const hold = useRef(0); // timestamp until which autoplay waits
  const [hover, setHover] = useState(false);
  const loop = [...slides, ...slides];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let visible = true;
    let pos = el.scrollLeft;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const tick = (t: number) => {
      if (visible && !hover && t > hold.current) {
        const half = el.scrollWidth / 2;
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // user scrolled
        pos += SPEED;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [hover]);

  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    hold.current = performance.now() + 2500;
    const half = el.scrollWidth / 2;
    let target = el.scrollLeft + dir * Math.min(el.clientWidth * 0.7, 560);
    if (target < 0) target += half;
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={ref}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onTouchStart={() => (hold.current = performance.now() + 4000)}
          className="no-scrollbar carousel-pad flex gap-4 overflow-x-auto pb-2"
        >
          {loop.map((s, i) => (
            <article
              key={i}
              aria-hidden={i >= slides.length}
              className="w-[74vw] max-w-[260px] shrink-0 rounded-xl border border-hair bg-white p-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className={`relative ${square ? "aspect-square" : "aspect-[4/5]"} overflow-hidden rounded-lg bg-paper-2`}>{s.media}</div>
              {s.tag && <p className="mt-3 text-[10px] uppercase tracking-wider text-rust">{s.tag}</p>}
              <h3 className="mt-1.5 font-display text-lg leading-snug text-coal">{s.title}</h3>
              <p className="mt-1 text-[12.5px] leading-snug text-stone">{s.desc}</p>
            </article>
          ))}
        </div>
        <div aria-hidden className="edge-blur edge-blur-left" />
        <div aria-hidden className="edge-blur edge-blur-right" />
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button onClick={() => go(-1)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-coal text-coal hover:bg-coal hover:text-white">
          &lt;
        </button>
        <button onClick={() => go(1)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full bg-coal text-white hover:bg-coal-2">
          &gt;
        </button>
      </div>
    </div>
  );
}

export function SlideImage({ src, alt, fit = "cover" }: { src: string; alt: string; fit?: "cover" | "contain" }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`} />;
}

export function SlideVideo({ src, poster }: { src: string; poster: string }) {
  return (
    <video
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
