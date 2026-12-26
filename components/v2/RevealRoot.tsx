"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Premium entrance motion for every page, no per-page markup needed.
// Each section's blocks (headings, paragraphs, buttons, cards, media) fade up with a
// soft blur, one after another. The first section plays on load; the rest as they
// scroll in. Content stays visible without JS (hide rules apply only under html.js)
// and for visitors who prefer reduced motion.
const SKIP = "nav, header, footer, script, style, [data-no-reveal]";

function blocks(root: Element, out: HTMLElement[], depth = 0) {
  for (const el of Array.from(root.children) as HTMLElement[]) {
    if (el.matches(SKIP)) continue;
    // phone carousels: cards sit off to the side, so never hide them
    if (el.matches("[data-snap]") && window.innerWidth < 768) continue;
    const isGrid = /(^|\s)(grid|flex)(\s|$)/.test(el.className?.toString?.() ?? "") && el.children.length > 1;
    if (isGrid && depth < 4) {
      // cards and columns stagger individually
      for (const c of Array.from(el.children) as HTMLElement[]) {
        if (c.querySelector(".grid") && depth < 3) blocks(c, out, depth + 1);
        else out.push(c);
      }
    } else if ((el.children.length === 1 && depth < 3 && !el.matches("a, button, figure, video, img, svg")) || (depth <= 1 && el.children.length > 1) || (el.querySelector(".grid") && depth < 4)) {
      // always open the section's container so its heading, text and buttons stagger
      blocks(el, out, depth + 1);
    } else {
      out.push(el);
    }
  }
}

export default function RevealRoot() {
  const pathname = usePathname();
  useEffect(() => {
    const html = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    html.classList.add("js");
    // the hero (first section) is never animated: it must paint instantly
    const sections = Array.from(document.querySelectorAll("main section")).slice(1);
    const fold = window.innerHeight;
    const groups: HTMLElement[][] = [];
    sections.forEach((sec) => {
      const list: HTMLElement[] = [];
      blocks(sec, list);
      const fresh = list.filter((el) => !el.closest("[data-r]") && !el.classList.contains("is-in") && el.getBoundingClientRect().top > fold);
      // stagger within each parent: blocks of a section step 90ms, big grids (logos, cards) ripple at 55ms
      const byParent = new Map<Element | null, HTMLElement[]>();
      fresh.forEach((el) => {
        const k = el.parentElement;
        byParent.set(k, [...(byParent.get(k) ?? []), el]);
      });
      let base = 0;
      byParent.forEach((items) => {
        const step = items.length > 6 ? 55 : 90;
        items.forEach((el, i) => {
          el.setAttribute("data-r", "");
          el.style.setProperty("--r-delay", `${Math.min(base + i * step, 1400)}ms`);
        });
        base = Math.min(base + 90, 360);
      });
      if (fresh.length) groups.push(fresh);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.classList.add("is-in");
            io.unobserve(el);
            // once the entrance is done, hand the element back to normal snappy hover transitions
            const d = parseInt(el.style.getPropertyValue("--r-delay")) || 0;
            setTimeout(() => el.classList.add("r-done"), d + 950);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    groups.flat().forEach((el) => io.observe(el));
    const all = groups.flat();
    const t = setTimeout(() => all.forEach((el) => { el.classList.add("is-in"); setTimeout(() => el.classList.add("r-done"), 2400); }), 6000);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [pathname]);
  return null;
}
