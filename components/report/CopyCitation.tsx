"use client";

import { useState } from "react";

export default function CopyCitation({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded-lg bg-coal px-5 py-3 text-[13px] font-bold text-white transition hover:bg-coal-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
    >
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select the text to copy" : "Copy citation"}</span>
    </button>
  );
}
