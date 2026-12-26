import Link from "next/link";
import type { ReactNode } from "react";
import { BRANDS, REVIEWS, type Study } from "@/lib/v2";

export function cx(...c: (string | false | undefined | null)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>;
}

export function Section({
  children,
  tone = "paper",
  className,
  id,
}: {
  children: ReactNode;
  tone?: "paper" | "white" | "coal";
  className?: string;
  id?: string;
}) {
  const bg = tone === "white" ? "bg-white" : tone === "coal" ? "bg-coal text-white" : "bg-paper";
  return (
    <section id={id} className={cx(bg, "py-16 sm:py-24 scroll-mt-24", className)}>
      <div>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cx("text-xs tracking-[0.14em] uppercase", light ? "text-white/80" : "text-coal")}>
      <span className="text-rust mr-1.5">/</span>
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  light,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={cx("mb-10 sm:mb-12", align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-2xl")}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={cx("mt-3 text-3xl sm:text-[2.6rem] leading-[1.1]", light ? "text-white" : "text-coal")}>{title}</h2>
      {sub && <p className={cx("mt-4 text-base", light ? "text-white/70" : "text-stone")}>{sub}</p>}
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "dark",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "outline" | "white" | "red";
  className?: string;
}) {
  const styles = {
    dark: "bg-coal text-white hover:bg-coal-2",
    outline: "border border-coal text-coal hover:bg-coal hover:text-white",
    white: "bg-white text-coal hover:bg-paper",
    red: "bg-rust text-white hover:bg-rust-dark shadow-[0_6px_20px_-6px_rgba(220,68,65,0.7)]",
  }[variant];
  const dot = variant === "dark" || variant === "white";
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-[13px] font-bold uppercase tracking-wide transition",
        styles,
        className
      )}
    >
      {dot && <span className="h-2.5 w-2.5 rounded-full bg-rust" aria-hidden />}
      {children}
    </Link>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded-full border border-hair bg-white px-4 py-1.5 text-xs text-stone", className)}>
      {children}
    </span>
  );
}

export function RatingBadge({ className }: { className?: string }) {
  return (
    <div className={cx("inline-flex items-center gap-3 rounded-full border border-hair bg-white py-1.5 pl-1.5 pr-4 text-left shadow-[0_6px_18px_-12px_rgba(43,36,35,0.35)]", className)}>
      <div className="flex">
        {REVIEWS.faces.map((f, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f} src={f} alt="" className={cx("h-8 w-8 rounded-full border-2 border-white object-cover", i > 0 && "-ml-2.5")} />
        ))}
      </div>
      <div>
        <p className="text-[12px] leading-none tracking-[0.12em] text-rust" aria-label={`${REVIEWS.rating} out of 5 stars`}>★★★★★</p>
        <p className="mt-1 text-[12px] leading-none text-stone">Rated {REVIEWS.rating}/5 from {REVIEWS.count} reviews</p>
      </div>
    </div>
  );
}

function BrandMark({ b }: { b: (typeof BRANDS)[number] }) {
  if (b.logo)
    // eslint-disable-next-line @next/next/no-img-element
    {
    // optical sizing: every logo gets roughly the same ink area
    const h = Math.round(Math.max(24, Math.min(56, Math.sqrt(3900 / (b.ar ?? 4)))));
    return <img src={b.logo} alt={b.name} loading="lazy" style={{ height: h }} className="w-auto max-w-[160px] object-contain brightness-0 opacity-75 transition duration-300 group-hover/logo:opacity-100" />;
  }
  if (b.icon)
    return (
      <span className="flex items-center gap-1.5 opacity-80" aria-label={b.name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.icon} alt={b.name} className="h-7 w-7 brightness-0" />
        <span className="text-[24px] font-bold lowercase tracking-tight text-black">{b.name}</span>
      </span>
    );
  if (b.badge)
    return (
      <span className="flex items-center gap-2 opacity-85" aria-label={b.name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.badge} alt={b.name} className="h-11 w-11 grayscale contrast-125" />
        <span className={cx("max-w-[92px] text-black/80", b.wordmark)}>{b.name}</span>
      </span>
    );
  if (b.wordmark) return <span className={cx("whitespace-nowrap text-black/80", b.wordmark)}>{b.name}</span>;
  return <span className="font-display text-2xl text-black/80">{b.name}</span>;
}

export function BrandStrip({ label = "Brands our team has worked with", only }: { label?: string; only?: string[] }) {
  const list = only ? BRANDS.filter((b) => only.includes(b.name)) : BRANDS;
  // Two rows sliding in opposite directions (one row for short lists). Each set is padded to
  // at least 10 logos so wide screens never show a gap, then doubled for a seamless loop.
  const half = Math.ceil(list.length / 2);
  const rows = list.length >= 12 ? [list.slice(0, half), list.slice(half)] : [list];
  const pad = (r: typeof list) => {
    const out = [...r];
    while (out.length < 10) out.push(...r);
    return out;
  };
  return (
    <section className="overflow-hidden border-y border-hair bg-paper-2/60 py-12 sm:py-14">
      <Container>
        <p className="text-center text-xs uppercase tracking-[0.14em] text-coal">{label}</p>
      </Container>
      <div
        className="logo-marquee mt-8 space-y-6"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}
      >
        {rows.map((r, ri) => {
          const set = pad(r);
          return (
            <div key={ri} data-no-reveal className={cx("logo-track flex w-max items-center", ri === 1 && "logo-track-rev")}>
              {[...set, ...set].map((b, i) => (
                <div
                  key={`${b.name}-${i}`}
                  title={b.name}
                  aria-hidden={i >= set.length || undefined}
                  className="group/logo flex h-14 w-[150px] shrink-0 items-center justify-center px-4 transition duration-300 hover:scale-105 sm:h-16 sm:w-[200px] sm:px-6"
                >
                  <BrandMark b={b} />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Hero({
  pill,
  title,
  sub,
  primary = { href: "/contact", label: "Book free audit" },
  secondary,
  crumbs,
  children,
}: {
  pill?: ReactNode;
  title: ReactNode;
  sub: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-paper pt-12 sm:pt-16 pb-14 sm:pb-20">
      <Container className="text-center">
        {crumbs && (
          <nav className="mb-5 text-xs text-stone" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <span className="mx-1.5">/</span>}
                {i < crumbs.length - 1 ? (
                  <Link href={c.href} className="hover:text-coal">{c.label}</Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <RatingBadge className="mt-2 mb-5" />
        {pill && <div><Pill>{pill}</Pill></div>}
        <h1 className="mx-auto mt-5 max-w-4xl text-[2.4rem] leading-[1.08] sm:text-6xl text-coal">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-[17px] leading-relaxed text-stone">{sub}</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href={primary.href}>{primary.label}</Button>
          {secondary && (
            <span className="hidden sm:inline-flex"><Button href={secondary.href} variant="outline">
              {secondary.label}
            </Button></span>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function CategoryStrip({ label, items }: { label: string; items: string[] }) {
  return (
    <section className="bg-paper-2/60 py-12 border-y border-hair">
      <Container className="text-center">
        <p className="text-xs uppercase tracking-[0.14em] text-coal">{label}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {items.map((i) => (
            <span key={i} className="rounded-lg border border-hair bg-white px-4 py-2.5 font-display text-lg text-stone">
              {i}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-stone/80">Brand names kept private. Every client is a real account we run or ran.</p>
      </Container>
    </section>
  );
}

export function StatCard({ value, label, dark }: { value: string; label: string; dark?: boolean }) {
  return (
    <div className={cx("rounded-xl border p-5", dark ? "border-white/15 bg-white/5" : "border-hair bg-white")}>
      <p className={cx("font-display text-3xl sm:text-4xl", dark ? "text-white" : "text-rust")}>{value}</p>
      <p className={cx("mt-1.5 text-xs leading-snug", dark ? "text-white/60" : "text-stone")}>{label}</p>
    </div>
  );
}

export function ProofPanel({ s, className }: { s: Study; className?: string }) {
  return (
    <div className={cx("relative aspect-[16/9] overflow-hidden rounded-lg bg-paper-2", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={s.img}
        alt={`${s.client} dashboard`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-coal/85 via-coal/25 to-transparent" />
      <div className="absolute bottom-3 left-3 right-3">
        <p className="font-display text-[1.9rem] leading-none text-white drop-shadow">{s.accent}</p>
        <p className="mt-1 text-[10px] uppercase tracking-wider text-white/75">{s.accentLabel}</p>
      </div>
      {s.logo && (
        <span className="absolute left-2 top-2 flex h-9 items-center rounded-lg bg-white px-2.5 shadow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt={s.brand} style={{ height: Math.round(Math.max(16, Math.min(28, Math.sqrt(900 / (s.logoAr ?? 4))))) }} className="w-auto max-w-[110px] object-contain brightness-0" />
        </span>
      )}
      <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] uppercase tracking-wider text-coal">Real dashboard</span>
    </div>
  );
}

export function CaseCard({ s }: { s: Study }) {
  const external = s.href.endsWith(".pdf");
  return (
    <article className="group flex h-full flex-col rounded-xl border border-hair bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(43,36,35,0.35)]">
      <ProofPanel s={s} />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <p className="text-[10px] uppercase tracking-wider text-rust">{s.tagline}</p>
        <h3 className="mt-2 text-2xl leading-tight text-coal">{s.title}</h3>
        <p className="mt-2 text-sm text-coal">{s.brand ?? s.client}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-stone">{s.blurb}</p>
        <Link
          href={s.href}
          target={external ? "_blank" : undefined}
          className="mt-auto pt-4 text-[13px] text-rust hover:underline"
        >
          Read full case study {external ? "(PDF)" : ""} -&gt;
        </Link>
      </div>
    </article>
  );
}

export function CTABand({ title, sub, label = "Book free audit", href = "/contact" }: { title: ReactNode; sub: ReactNode; label?: string; href?: string }) {
  return (
    <section className="bg-coal py-20 sm:py-24 text-center">
      <Container>
        <Eyebrow light>Get started</Eyebrow>
        <h2 className="mx-auto mt-4 max-w-3xl text-[2.2rem] sm:text-5xl leading-[1.1] text-white">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-white/70">{sub}</p>
        <div className="mt-8">
          <Button href={href} variant="white">{label}</Button>
        </div>
      </Container>
    </section>
  );
}

export function Card({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={cx("rounded-xl border p-6", dark ? "border-coal bg-coal text-white" : "border-hair bg-white", className)}>
      {children}
    </div>
  );
}

export function SplitIntro({
  eyebrow,
  title,
  boxed,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  boxed: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl sm:text-[2.4rem] leading-[1.1] text-coal">{title}</h2>
      <div className="mt-5 rounded-lg border border-hair bg-white/70 p-4 text-sm leading-relaxed text-coal">{boxed}</div>
      {children}
    </div>
  );
}

export function DotList({ items }: { items: { t: string; d: string }[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((i) => (
        <li key={i.t} className="relative pl-5">
          <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-rust" />
          <p className="font-display text-lg text-coal">{i.t}</p>
          <p className="text-[13px] text-stone">{i.d}</p>
        </li>
      ))}
    </ul>
  );
}

export function NumberedList({ items }: { items: { t: string; d: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((i, n) => (
        <div key={i.t} className="rounded-xl border border-hair bg-white p-4">
          <p className="flex items-center gap-3 font-display text-lg text-coal">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-coal font-sans text-[11px] text-white">{n + 1}</span>
            {i.t}
          </p>
          <p className="mt-1 pl-9 text-[13px] text-stone">{i.d}</p>
        </div>
      ))}
    </div>
  );
}

export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
