"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/v2";
import { cx } from "./ui";

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // At the top the bar is full width and melts into the page. Once scrolled it glides into a
  // centred floating glass pill: logo, links and CTA slide in close together (CreativeIntel style).
  const pill = scrolled || open;
  const ease = "cubic-bezier(0.22,1,0.36,1)";
  const t = `max-width .6s ${ease}, border-radius .6s ${ease}, background .4s ease, box-shadow .5s ease, border-color .4s ease`;
  return (
    <header className="sticky top-0 z-50 transition-[padding] duration-500" style={{ padding: pill ? "10px 12px 0" : "0", transitionTimingFunction: ease }}>
      <div
        className="mx-auto overflow-hidden"
        style={{
          maxWidth: pill ? "min(860px, 100%)" : "100%",
          borderRadius: pill ? (open ? 20 : 28) : 0,
          background: pill ? "linear-gradient(rgba(255,255,255,0.94), rgba(250,249,247,0.88))" : "linear-gradient(rgba(246,245,243,0.7), rgba(246,245,243,0.45))",
          border: `1px solid ${pill ? "rgba(43,36,35,0.08)" : "rgba(43,36,35,0)"}`,
          boxShadow: pill ? "inset 0 1px 0 rgba(255,255,255,0.8), 0 14px 36px -14px rgba(43,36,35,0.28), 0 2px 6px rgba(43,36,35,0.05)" : "inset 0 1px 0 rgba(255,255,255,0.5)",
          backdropFilter: "saturate(220%) blur(36px)",
          WebkitBackdropFilter: "saturate(220%) blur(36px)",
          transform: "translate3d(0,0,0)",
          transition: t,
        }}
      >
        <div
          className={cx("mx-auto flex max-w-6xl items-center justify-between transition-all duration-500", pill ? "h-[52px] pl-5 pr-2" : "h-16 px-4 sm:px-6")}
          style={{ transitionTimingFunction: ease }}
        >
          <Link href="/" aria-label="BrandAlly home" onClick={() => setOpen(false)}>
            <span className={cx("font-[family-name:var(--font-logo)] font-bold leading-none tracking-[-0.04em] text-[#171712] transition-all duration-500", pill ? "text-[22px]" : "text-[25px] sm:text-[27px]")}>
              brand<span className="text-[#5c7a1e]">ally</span>
            </span>
          </Link>
          <nav className={cx("hidden lg:flex items-center transition-all duration-500", pill ? "gap-5" : "gap-6")}>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cx("whitespace-nowrap text-[13px] transition hover:text-coal", pathname.startsWith(n.href) ? "text-coal" : "text-stone")}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={cx("whitespace-nowrap bg-rust px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white shadow-[0_6px_20px_-6px_rgba(220,68,65,0.7)] transition-all duration-500 hover:bg-rust-dark", pill ? "rounded-full" : "rounded-lg")}
            >
              Book free audit
            </Link>
            <button
              className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-hair text-coal"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <span className="text-lg leading-none">{open ? "×" : "≡"}</span>
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-hair/60 px-4 pb-4">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-hair/60 py-3 font-display text-lg text-coal">
                {n.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="block py-3 font-display text-lg text-coal">
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
