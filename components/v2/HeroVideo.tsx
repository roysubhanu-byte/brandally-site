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
      {!playing && (
        <button onClick={start} className={`group absolute inset-0 grid place-items-center ${wide ? "content-end pb-[2%] sm:pb-[7%]" : ""}`} aria-label={`Play: ${label}`}>
          <span className={`relative grid ${wide ? "h-10 w-10 sm:h-16 sm:w-16" : "h-16 w-16"} place-items-center`}>
            <span className="animate-pulse-ring absolute inset-0 rounded-full bg-rust/50" />
            <span className={`relative grid ${wide ? "h-10 w-10 sm:h-16 sm:w-16" : "h-16 w-16"} place-items-center rounded-full bg-rust text-white shadow-lg transition group-hover:scale-105 ${wide ? "text-base sm:text-2xl" : "text-2xl"}`}>▶</span>
          </span>
          <span className={`absolute ${wide ? "top-4 hidden sm:block" : "bottom-4"} left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-[12px] text-coal shadow`}>
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
