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
  // At the top the bar melts into the page; once scrolled it turns into frosted glass and tightens.
  const glass = scrolled || open
    ? {
        background: "linear-gradient(rgba(246,245,243,0.92), rgba(246,245,243,0.78))",
        borderBottom: "1px solid rgba(43,36,35,0.07)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 8px 24px -10px rgba(43,36,35,0.16), 0 1px 2px rgba(43,36,35,0.04)",
      }
    : {
        background: "linear-gradient(rgba(246,245,243,0.7), rgba(246,245,243,0.45))",
        borderBottom: "1px solid rgba(43,36,35,0)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)",
      };
  return (
    <header className="sticky top-0 z-50">
      <div
        className="transition-all duration-300 ease-out"
        style={{ ...glass, backdropFilter: "saturate(220%) blur(36px)", WebkitBackdropFilter: "saturate(220%) blur(36px)", transform: "translate3d(0,0,0)", willChange: "backdrop-filter, background, box-shadow" }}
      >
        <div className={cx("mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 ease-out sm:px-6", scrolled ? "h-[54px]" : "h-16")}>
          <Link href="/" aria-label="BrandAlly home" onClick={() => setOpen(false)}>
            <span className={cx("font-[family-name:var(--font-logo)] font-bold leading-none tracking-[-0.04em] text-[#171712] transition-all duration-300 ease-out", scrolled ? "text-[23px] sm:text-[24px]" : "text-[25px] sm:text-[27px]")}>
              brand<span className="text-[#5c7a1e]">ally</span>
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cx("text-[13px] transition hover:text-coal", pathname.startsWith(n.href) ? "text-coal" : "text-stone")}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="rounded-lg bg-rust px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white shadow-[0_6px_20px_-6px_rgba(220,68,65,0.7)] hover:bg-rust-dark"
            >
              Book free audit
            </Link>
            <button
              className="lg:hidden grid h-10 w-10 place-items-center rounded-lg border border-hair text-coal"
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
