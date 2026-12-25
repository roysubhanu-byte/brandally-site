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
        // The play button and headline are part of the poster image; this ring sits on top of the drawn button.
        <button onClick={start} className="group absolute inset-0" aria-label={`Play: ${label}`}>
          <span className="animate-pulse-ring absolute left-[8.1%] top-[73.3%] aspect-square w-[7.3%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rust/40" />
          <span className="absolute left-[8.1%] top-[73.3%] aspect-square w-[7.3%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-0 ring-white/70 transition group-hover:ring-4" />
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
