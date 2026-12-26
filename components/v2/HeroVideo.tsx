"use client";

import { useRef, useState } from "react";

// Vertical founder video inside a 16:9 frame: the same clip, blurred, fills the sides.
export default function HeroVideo({ src, poster, label, wide = false }: { src: string; poster: string; label: string; wide?: boolean }) {
  const main = useRef<HTMLVideoElement>(null);
  const bg = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = main.current;
    if (!v) return;
    v.muted = false;
    v.controls = true;
    v.play();
    bg.current?.play();
    setPlaying(true);
  };

  return (
    <div className={wide ? "relative aspect-video overflow-hidden rounded-xl bg-coal" : "relative aspect-[4/5] overflow-hidden rounded-xl bg-coal sm:aspect-video"}>
      {!wide && (<>
      <video
        ref={bg}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-coal/70 via-transparent to-coal/30" />
      </>)}
      <video
        ref={main}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onPause={() => bg.current?.pause()}
        onPlay={() => bg.current?.play()}
        className={wide ? "absolute inset-0 h-full w-full object-cover" : "relative mx-auto h-full w-auto rounded-lg shadow-2xl"}
      />
      {!playing && wide && (
        // Real player chrome on top of the poster so it reads as a video, not a picture.
        <button onClick={start} className="group absolute inset-0" aria-label={`Play: ${label}`}>
          <span className="absolute left-1/2 top-[44%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center sm:h-20 sm:w-20">
            <span className="animate-pulse-ring absolute inset-0 rounded-full bg-rust/50" />
            <span className="relative grid h-full w-full place-items-center rounded-full bg-rust shadow-[0_12px_30px_-8px_rgba(220,68,65,0.8)] transition duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-white sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 via-black/50 to-transparent px-3 pb-2.5 pt-8 text-white sm:px-4 sm:pb-3.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
            <span className="shrink-0 text-[12px] font-bold tabular-nums sm:text-[13px]">{label.match(/\((\d+:\d+)\)/)?.[1] ?? "Play"}</span>
            <span className="relative h-1 flex-1 rounded-full bg-white/30"><span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white" /></span>
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider sm:text-[12px]">Tap to watch</span>
          </span>
        </button>
      )}
      {!playing && !wide && (
        <button onClick={start} className="group absolute inset-0 grid place-items-center" aria-label={`Play: ${label}`}>
          <span className="relative grid h-16 w-16 place-items-center">
            <span className="animate-pulse-ring absolute inset-0 rounded-full bg-rust/50" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-rust text-2xl text-white shadow-lg transition group-hover:scale-105">▶</span>
          </span>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-[12px] text-coal shadow">
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
