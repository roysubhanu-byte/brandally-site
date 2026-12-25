"use client";

import { useState } from "react";

// Click a dashboard screenshot to see it full size.
export default function ProofImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-hair bg-paper p-1.5 text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="w-full rounded" />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] grid cursor-zoom-out place-items-center bg-coal/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-[92vh] max-w-[96vw] rounded bg-white" />
        </div>
      )}
    </>
  );
}
