import { JsonLd, breadcrumbSchema, collectionPageSchema } from "@/components/v2/schema";
import { CASE_STUDY_PAGES } from "@/lib/caseStudies";
import type { Metadata } from "next";
import Link from "next/link";
import { Section, Container, SectionHead, CTABand, Button, cx } from "@/components/v2/ui";
import PortfolioTable from "@/components/v2/PortfolioTable";
import { STUDIES, study, type Segment } from "@/lib/v2";
import Testimonials from "@/components/v2/Testimonials";
import BeforeAfter, { lift } from "@/components/v2/BeforeAfter";

export const metadata: Metadata = {
  title: "Paid Media Case Studies & Client Results",
  description:
    "BrandAlly paid media case studies for D2C brands, dog trainers, local businesses and B2B companies: the starting problem, what we changed and the results.",
  alternates: { canonical: "/case-studies" },
};

const TABS: { key: string; label: string; match: (s: Segment[]) => boolean }[] = [
  { key: "all", label: "All", match: () => true },
  { key: "d2c", label: "D2C & Ecommerce", match: (s) => s.includes("d2c") },
  { key: "dog", label: "Dog Training", match: (s) => s.includes("dog") },
  { key: "local", label: "Local Services", match: (s) => s.includes("local") },
  { key: "b2b", label: "B2B & High-Ticket", match: (s) => s.includes("b2b") || s.includes("coaching") },
  // kept so the shared link /case-studies?type=leadgen still works
  { key: "leadgen", label: "Lead gen", match: (s) => !s.includes("d2c") },
];

export default async function CaseStudiesPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const active = TABS.find((t) => t.key === type) ?? TABS[0];
  const featured = study(active.key === "dog" || active.key === "local" ? "dog-local" : active.key === "b2b" || active.key === "leadgen" ? "proptech-saas" : "baby-formula");
  const showFeatured = active.match(featured.segment);
  const list = STUDIES.filter((s) => active.match(s.segment) && (!showFeatured || s.slug !== featured.slug));

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Case Studies", path: "/case-studies" }])} />
      <JsonLd
        data={collectionPageSchema({
          name: "Paid Media Case Studies & Client Results",
          description:
            "BrandAlly paid media case studies for D2C brands, dog trainers, local businesses and B2B companies: the starting problem, what we changed and the results.",
          path: "/case-studies",
          items: CASE_STUDY_PAGES.map((c) => ({ name: c.seoTitle, path: `/case-studies/${c.slug}` })),
        })}
      />
      <section className="bg-paper pt-12 sm:pt-16 pb-14">
        <Container className="text-center">
          <h1 className="mx-auto max-w-4xl text-[2.4rem] leading-[1.08] sm:text-6xl text-coal">
            Paid Media Case Studies &amp; <em>Verified</em> Client Results
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-stone">
            Real accounts, real numbers. BrandAlly case studies for D2C brands, dog trainers, local businesses and B2B companies, with the starting
            problem, what we changed and the results from client dashboards. Learn more{" "}
            <Link href="/about" className="text-coal underline underline-offset-2 hover:text-rust">About BrandAlly</Link>.
          </p>
          <div className="mt-8"><Button href="/contact">Book free audit</Button></div>

          <div className="no-scrollbar mt-10 flex justify-start gap-2 overflow-x-auto sm:justify-center">
            {TABS.filter((t) => t.key !== "leadgen" || active.key === "leadgen").map((t) => (
              <Link
                key={t.key}
                href={t.key === "all" ? "/case-studies" : `/case-studies?type=${t.key}`}
                scroll={false}
                className={cx(
                  "shrink-0 rounded-full border px-4 py-2 text-[13px] transition",
                  active.key === t.key ? "border-coal bg-coal text-white" : "border-hair bg-white text-coal hover:border-coal"
                )}
              >
                {t.label}
              </Link>
            ))}
          </div>

          {showFeatured && (
            <div className="mt-10 grid items-stretch gap-5 text-left lg:grid-cols-[1.3fr_1fr]">
              <div className="relative flex flex-col overflow-hidden rounded-2xl bg-coal p-7 text-white sm:p-9">
                <div aria-hidden="true" data-no-reveal className="pointer-events-none absolute -right-32 -top-32 h-96 w-96" style={{ background: "radial-gradient(closest-side, rgba(220,68,65,0.22), rgba(220,68,65,0))" }} />
                <div className="relative flex items-center justify-between gap-4">
                  {featured.logo && (
                    <span className="inline-flex h-10 items-center rounded-lg bg-white px-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={featured.logo} alt={featured.brand} className="h-6 w-auto max-w-[140px] object-contain brightness-0" />
                    </span>
                  )}
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-wider text-white/60">Featured</span>
                </div>
                <p className="relative mt-6 text-[10px] uppercase tracking-wider text-[#ff8a87]">{featured.tagline}</p>
                <h2 className="relative mt-3 text-3xl leading-tight sm:text-4xl">{featured.title}</h2>
                <p className="relative mt-3 text-sm leading-relaxed text-white/65">{featured.blurb}</p>
                {featured.compare && featured.compare.rows.some((r) => lift(r)) ? (
                  <div className="relative mt-7 grid grid-cols-3 gap-2 sm:gap-3">
                    {featured.compare.rows.filter((r) => lift(r)).slice(0, 3).map((r) => (
                      <div key={r.label} className="rounded-xl bg-white/[0.06] p-3 sm:p-4 ring-1 ring-inset ring-white/10">
                        <p className="font-display text-2xl leading-none text-white sm:text-3xl">{lift(r)}</p>
                        <p className="mt-2 text-[11px] leading-snug text-white/55">{r.label}</p>
                        <p className="mt-1 text-[11px] tabular-nums text-white/80">{r.before} → {r.after}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative mt-7 inline-block self-start rounded-xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10">
                    <p className="font-display text-3xl">{featured.accent}</p>
                    <p className="text-[11px] text-white/55">{featured.accentLabel}</p>
                  </div>
                )}
                <div className="relative mt-auto pt-8"><div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                  <a href={featured.img} target="_blank" rel="noopener noreferrer" className="group/shot flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={featured.img} alt="Dashboard screenshot" className="h-14 w-20 rounded-md object-cover object-left-top ring-1 ring-white/20 transition group-hover/shot:ring-white/60" />
                    <span className="text-[12px] leading-snug text-white/60 group-hover/shot:text-white">Real dashboard<br />screenshot</span>
                  </a>
                  <Link href={featured.href} className="ml-auto rounded-full bg-white px-5 py-2.5 text-[12px] font-bold text-coal transition hover:bg-paper">Read full case study</Link>
                </div></div>
              </div>
              {featured.compare ? (
                <div className="rounded-2xl bg-white p-2"><BeforeAfter c={featured.compare} /></div>
              ) : (
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={featured.img} alt={`${featured.brand ?? featured.client} dashboard`} className="h-full min-h-[260px] w-full rounded-xl object-cover object-left-top" />
              </div>
              )}
            </div>
          )}
        </Container>
      </section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="All case studies" title="More paid media case studies" sub="Each figure comes from the client's ad account or store dashboard. Click a row for the full report." />
          {list.length ? (
            <PortfolioTable studies={list} total={active.key === "all" && showFeatured ? list.length + 1 : undefined} />
          ) : (
            <p className="text-center text-stone">The featured case above is our current proof for this category.</p>
          )}
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHead eyebrow="Reviews" title="What clients said after working with our founders" />
          <Testimonials limit={3} />
        </Container>
      </Section>

      <CTABand title={<>Want results like <em>these</em>?</>} sub="Book a free audit and see what we would change in your ad accounts first." />
    </>
  );
}
