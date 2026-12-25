"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/v2";
import { cx } from "./ui";

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-hair/70 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="BrandAlly home" onClick={() => setOpen(false)}>
            <span className="font-[family-name:var(--font-logo)] text-[25px] font-bold leading-none tracking-[-0.04em] text-[#171712] sm:text-[27px]">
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
          <nav className="lg:hidden border-t border-hair bg-paper px-4 pb-4">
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
