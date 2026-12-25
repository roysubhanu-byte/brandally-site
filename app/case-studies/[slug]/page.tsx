import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, CTABand, Button } from "@/components/v2/ui";
import { CASE_STUDY_PAGES, caseStudyPage } from "@/lib/caseStudies";
import ProofImage from "@/components/v2/ProofImage";

export function generateStaticParams() {
  return CASE_STUDY_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudyPage(slug);
  if (!c) return {};
  return {
    title: { absolute: c.seoTitle },
    description: c.metaDescription,
    alternates: { canonical: `/case-studies/${c.slug}` },
    openGraph: {
      title: c.seoTitle,
      description: c.metaDescription,
      url: `/case-studies/${c.slug}`,
      type: "article",
      siteName: "BrandAlly",
      locale: "en_US",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BrandAlly - Founder-Led Paid Media Agency" }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.seoTitle,
      description: c.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

function Num({ n, children }: { n: string; children: string }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.14em] text-rust">
      {n} · {children}
    </p>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudyPage(slug);
  if (!c) notFound();
  const i = CASE_STUDY_PAGES.findIndex((x) => x.slug === c.slug);
  const prev = CASE_STUDY_PAGES[(i - 1 + CASE_STUDY_PAGES.length) % CASE_STUDY_PAGES.length];
  const next = CASE_STUDY_PAGES[(i + 1) % CASE_STUDY_PAGES.length];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.lede,
    image: "https://brandally.net/og-image.png",
    datePublished: "2026-12-25",
    dateModified: "2026-12-26",
    mainEntityOfPage: `https://brandally.net/case-studies/${c.slug}`,
    author: { "@id": "https://brandally.net/#organization" },
    publisher: { "@id": "https://brandally.net/#organization" },
  };

  const crumbs = breadcrumbSchema([
    { name: "Case Studies", path: "/case-studies" },
    { name: c.brand ?? c.facts[0].v, path: `/case-studies/${c.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <JsonLd data={crumbs} />

      <section className="bg-paper pt-10 pb-12 sm:pt-14">
        <Container>
          <nav className="text-xs text-stone" aria-label="Breadcrumb">
            <Link href="/case-studies" className="hover:text-coal">Case studies</Link>
            <span className="mx-1.5">/</span>
            <span className="text-coal">{c.brand ?? c.facts[0].v}</span>
          </nav>
          {c.logo && (
            <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-hair bg-white px-4 py-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.logo} alt={c.brand} className="h-7 w-auto max-w-[160px] object-contain brightness-0" />
            </div>
          )}
          <p className="mt-6 text-[11px] uppercase tracking-[0.14em] text-rust">{c.label}</p>
          <h1 className="mt-3 max-w-4xl text-[2.4rem] leading-[1.06] sm:text-6xl text-coal">{c.title}</h1>
          <p className="mt-5 max-w-3xl text-[15px] sm:text-base leading-relaxed text-stone">{c.lede}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {c.stats.map((s) => (
              <div key={s.l} className="rounded-lg border-t-2 border-coal bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                <p className="font-display text-3xl sm:text-[2.2rem] leading-none text-coal">{s.v}</p>
                <p className="mt-2 text-[11px] uppercase tracking-wider text-stone">{s.l}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <article className="min-w-0 space-y-12">
            <div>
              <Num n="01">Situation</Num>
              <h2 className="mt-2 text-3xl leading-tight text-coal">{c.situation.title}</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone">{c.situation.body}</p>
            </div>

            <div>
              <Num n="02">{c.broken.title === "The hypothesis" ? "Hypothesis" : "Starting point"}</Num>
              <h2 className="mt-2 text-3xl leading-tight text-coal">{c.broken.title}</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {c.broken.items.map((b, k) => (
                  <div key={b.t} className="rounded-lg border border-hair bg-paper p-5">
                    <p className="font-display text-2xl text-rust">0{k + 1}</p>
                    <p className="mt-1 font-display text-xl text-coal">{b.t}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-stone">{b.d}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Num n="03">Method</Num>
              <h2 className="mt-2 text-3xl leading-tight text-coal">{c.method.title}</h2>
              <ul className="mt-4 space-y-3">
                {c.method.items.map((m) => (
                  <li key={m.t} className="flex gap-3 text-[15px] leading-relaxed text-stone">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coal" />
                    <span><b className="font-bold text-coal">{m.t}:</b> {m.d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-l-4 border-rust bg-[#fbeeed] px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-rust">Finding</p>
                <p className="mt-1 font-display text-xl sm:text-2xl leading-snug text-coal">{c.finding}</p>
              </div>
            </div>

            <div>
              <Num n="04">Result</Num>
              <h2 className="mt-2 text-3xl leading-tight text-coal">{c.result.title}</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone">{c.result.body}</p>

              {c.table && (
                <div className="mt-6 rounded-lg border border-hair">
                  <div className="divide-y divide-hair sm:hidden">
                    {c.table.rows.map((r) => (
                      <div key={r[0]} className="px-4 py-3">
                        <p className="text-[11px] uppercase tracking-wider text-stone">{r[0]}</p>
                        <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                          <p><span className="text-stone">{c.table!.head[1]}: </span><span className="text-coal">{r[1]}</span></p>
                          <p><span className="text-stone">{c.table!.head[2]}: </span><b className="font-bold text-coal">{r[2]}</b></p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <table className="hidden w-full text-sm sm:table">
                    <thead className="bg-paper text-left text-[11px] uppercase tracking-wider text-stone">
                      <tr>{c.table.head.map((h) => <th key={h} className="px-4 py-3 font-normal">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {c.table.rows.map((r) => (
                        <tr key={r[0]} className="border-t border-hair">
                          <td className="px-4 py-3 text-stone">{r[0]}</td>
                          <td className="px-4 py-3 text-coal">{r[1]}</td>
                          <td className="px-4 py-3 font-bold text-coal">{r[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {c.table.note && <p className="border-t border-hair px-4 py-3 text-xs text-stone">{c.table.note}</p>}
                </div>
              )}

              <div className="mt-8 space-y-8">
                {c.proof.map((p) => (
                  <figure key={p.src}>
                    <ProofImage src={p.src} alt={p.caption} />
                    <figcaption className="mt-2 text-[11px] uppercase tracking-wider text-stone">{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </article>

          <aside className="lg:sticky lg:top-32 h-fit">
            <div className="rounded-lg border-t-2 border-coal bg-paper p-5">
              {c.facts.map((f) => (f.k === "Client" && c.brand ? { ...f, v: `${c.brand} (${f.v})` } : f)).map((f) => (
                <div key={f.k} className="border-b border-hair py-3 first:pt-0 last:border-0">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-stone">{f.k}</p>
                  <p className="mt-1 text-sm text-coal">{f.v}</p>
                </div>
              ))}
              {c.relatedServices.length > 0 && (
                <div className="border-b border-hair py-3">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-stone">Related service</p>
                  <ul className="mt-1 space-y-1">
                    {c.relatedServices.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className="text-sm text-rust hover:underline">{r.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="pt-4">
                <Button href="/contact" className="w-full">Book free audit</Button>
              </div>
            </div>
            <p className="mt-3 px-1 text-[11px] leading-relaxed text-stone">
              Numbers come straight from the ad accounts, Shopify or HubSpot.
            </p>
          </aside>
        </Container>
      </section>

      <section className="bg-paper py-8">
        <Container>
          <div className="grid gap-4 border-t border-coal pt-5 sm:grid-cols-2">
            <Link href={`/case-studies/${prev.slug}`} className="group">
              <Eyebrow>Previous case study</Eyebrow>
              <p className="mt-1 font-display text-lg text-coal group-hover:text-rust">{prev.title}</p>
            </Link>
            <Link href={`/case-studies/${next.slug}`} className="group sm:text-right">
              <p className="text-xs uppercase tracking-[0.14em] text-coal">Next case study <span className="text-rust">/</span></p>
              <p className="mt-1 font-display text-lg text-coal group-hover:text-rust">{next.title}</p>
            </Link>
          </div>
        </Container>
      </section>

      <CTABand title={<>Want results like <em>these</em>?</>} sub="Book a free audit and we'll show you where your account is leaking and what to fix first." />
    </>
  );
}
