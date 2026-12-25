"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Adds a gentle fade-up to every [data-reveal] block as it scrolls in.
// Content stays visible without JS (the hide rule only applies under html.js).
export default function RevealRoot() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    // safety: never leave anything hidden
    const t = setTimeout(() => els.forEach((el) => el.classList.add("is-in")), 4000);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [pathname]);
  return null;
}
