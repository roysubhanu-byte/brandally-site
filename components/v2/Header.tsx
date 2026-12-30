"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/v2";
import { cx } from "./ui";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cx("h-3 w-3 transition-transform duration-200", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close the Resources dropdown on Escape or a click/tap outside it.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menu]);

  // Close the dropdown after navigating to another page.
  useEffect(() => {
    setMenu(null);
    setOpen(false);
  }, [pathname]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMenu(null), 160);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // At the top the bar is full width and melts into the page. Once scrolled it glides into a
  // centred floating glass pill: logo, links and CTA slide in close together (CreativeIntel style).
  const pill = scrolled || open;
  const ease = "cubic-bezier(0.22,1,0.36,1)";
  const t = `max-width .6s ${ease}, border-radius .6s ${ease}, background .4s ease, box-shadow .5s ease, border-color .4s ease`;
  return (
    <header className="sticky top-0 z-50 transition-[padding] duration-500" style={{ padding: pill ? "10px 12px 0" : "0", transitionTimingFunction: ease }}>
      <div
        className={cx("mx-auto", menu ? "overflow-visible" : "overflow-hidden")}
        style={{
          maxWidth: pill ? "min(860px, 100%)" : "100%",
          borderRadius: pill ? (open ? 20 : 28) : 0,
          background: pill ? "linear-gradient(rgba(255,255,255,0.94), rgba(250,249,247,0.88))" : "linear-gradient(rgba(246,245,243,0.7), rgba(246,245,243,0.45))",
          border: `1px solid ${pill ? "rgba(43,36,35,0.08)" : "rgba(43,36,35,0)"}`,
          boxShadow: pill ? "inset 0 1px 0 rgba(255,255,255,0.8), 0 14px 36px -14px rgba(43,36,35,0.28), 0 2px 6px rgba(43,36,35,0.05)" : "inset 0 1px 0 rgba(255,255,255,0.5)",
          backdropFilter: "saturate(160%) blur(14px)",
          WebkitBackdropFilter: "saturate(160%) blur(14px)",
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
            {NAV.map((n) => {
              if (n.children) {
                const groupActive = n.children.some((c) => isActive(c.href));
                const isOpen = menu === n.label;
                return (
                  <div
                    key={n.label}
                    ref={menuRef}
                    className="relative"
                    onMouseEnter={() => {
                      cancelClose();
                      setMenu(n.label);
                    }}
                    onMouseLeave={scheduleClose}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setMenu(null);
                    }}
                  >
                    <button
                      ref={menuButtonRef}
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      aria-controls={`nav-${n.label.toLowerCase()}`}
                      onClick={() => setMenu(isOpen ? null : n.label)}
                      onFocus={() => setMenu(n.label)}
                      className={cx(
                        "inline-flex items-center gap-1 whitespace-nowrap text-[13px] transition hover:text-coal",
                        groupActive || isOpen ? "text-coal" : "text-stone"
                      )}
                    >
                      {n.label}
                      <Chevron open={isOpen} />
                    </button>
                    {/* Kept in the DOM (visually hidden when closed) so the links are crawlable without JavaScript. */}
                    <div
                      id={`nav-${n.label.toLowerCase()}`}
                      className={cx(
                        "absolute left-1/2 top-full z-50 mt-3 w-52 -translate-x-1/2 rounded-xl border border-hair bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(43,36,35,0.35)] transition duration-150",
                        isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                      )}
                    >
                      <span aria-hidden="true" className="absolute -top-3 left-0 h-3 w-full" />
                      {n.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          tabIndex={isOpen ? 0 : -1}
                          aria-current={isActive(c.href) ? "page" : undefined}
                          onClick={() => setMenu(null)}
                          className={cx(
                            "block rounded-lg px-3 py-2 text-[13px] transition hover:bg-paper hover:text-coal",
                            isActive(c.href) ? "bg-paper text-coal" : "text-stone"
                          )}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              const href = n.href ?? "/";
              return (
                <Link
                  key={href}
                  href={href}
                  className={cx("whitespace-nowrap text-[13px] transition hover:text-coal", pathname.startsWith(href) ? "text-coal" : "text-stone")}
                >
                  {n.label}
                </Link>
              );
            })}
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
            {NAV.map((n) =>
              n.children ? (
                <div key={n.label} className="border-b border-hair/60 py-3">
                  <p className={cx("font-display text-lg", n.children.some((c) => isActive(c.href)) ? "text-rust" : "text-coal")}>{n.label}</p>
                  <div className="mt-1 border-l border-hair pl-4">
                    {n.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(c.href) ? "page" : undefined}
                        className={cx("block py-2 font-display text-lg", isActive(c.href) ? "text-rust" : "text-coal")}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={n.href} href={n.href ?? "/"} onClick={() => setOpen(false)} className="block border-b border-hair/60 py-3 font-display text-lg text-coal">
                  {n.label}
                </Link>
              )
            )}
            <Link href="/contact" onClick={() => setOpen(false)} className="block py-3 font-display text-lg text-coal">
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
