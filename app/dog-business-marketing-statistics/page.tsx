import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Inline } from "@/components/blog/Inline";
import { BarTable, ChartFigure, DataTable, GroupedTable, PanelTables, PriceTable, ServiceTables } from "@/components/report/Charts";
import CopyCitation from "@/components/report/CopyCitation";
import { DesktopToc, MobileToc } from "@/components/report/Toc";
import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import { Container, cx } from "@/components/v2/ui";
import {
  REPORT_BYLINE,
  REPORT_FAQ,
  REPORT_INTRO,
  REPORT_META as META,
  REPORT_METHOD_SUMMARY,
  REPORT_SECTIONS as S,
  REPORT_SOURCES,
  REPORT_TITLE,
  REPORT_TOP_STATS,
} from "@/lib/dogReport";
import * as C from "@/lib/dogReportCharts";
import { REPORT_IMAGES as IMG } from "@/lib/dogReportImages";

const URL_FULL = `https://brandally.net${META.path}`;
const OG = { url: META.ogImage, width: 1200, height: 630, alt: REPORT_TITLE };

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: { absolute: META.seoTitle },
  description: META.description,
  alternates: { canonical: META.path },
  openGraph: {
    title: META.seoTitle,
    description: META.description,
    url: META.path,
    type: "article",
    siteName: "BrandAlly",
    locale: "en_US",
    publishedTime: META.datePublished,
    modifiedTime: META.dateModified,
    images: [OG],
  },
  twitter: { card: "summary_large_image", title: META.seoTitle, description: META.description, images: [OG] },
};

const TOC = Object.values(S).map((s) => ({ id: s.id, label: s.heading }));

const HERO_STATS = [
  { value: "1,116", label: "businesses" },
  { value: "50", label: "cities" },
  { value: "634", label: "websites" },
  { value: "4,619", label: "reviews" },
];

// The full H1 stays in one element; the services sit on their own line in a lighter style.
const [TITLE_MAIN, TITLE_SERVICES] = REPORT_TITLE.split(/(?<=:) /);

type Tone = "paper" | "white" | "deep";
const TONES: Record<Tone, string> = { paper: "bg-paper", white: "bg-white", deep: "bg-paper-2" };

// Content is offset on desktop so the sticky contents list has its own column.
// data-no-reveal keeps the site-wide entrance motion from hiding any numbers.
function Band({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  return (
    <div data-no-reveal className={cx(TONES[tone], "py-8 sm:py-11", className)}>
      <Container>
        <div className="lg:pl-[280px]">{children}</div>
      </Container>
    </div>
  );
}

function H2({ id }: { id: string }) {
  return (
    <h2 id={id} className="max-w-3xl scroll-mt-32 text-[1.9rem] leading-[1.1] text-coal sm:text-[2.35rem] lg:scroll-mt-28">
      {S[id].heading}
    </h2>
  );
}

function H3({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className="scroll-mt-32 text-[1.45rem] leading-[1.15] text-coal sm:text-[1.7rem] lg:scroll-mt-28">
      {children}
    </h3>
  );
}

function P({ children, lead }: { children: string; lead?: boolean }) {
  return (
    <p className={cx("mt-3 max-w-[68ch] text-coal/85", lead ? "text-[17.5px] leading-[1.6]" : "text-[16px] leading-[1.7]")}>
      <Inline text={children} />
    </p>
  );
}

const WITH_PHOTO = "grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_260px] md:gap-8 xl:grid-cols-[minmax(0,1fr)_300px]";

function Photo({ image, eager, className }: { image: { src: string; alt: string }; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      alt={image.alt}
      width={900}
      height={900}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={cx("aspect-square h-auto w-full rounded-xl object-cover", className)}
    />
  );
}

export default function DogBusinessStatisticsPage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${URL_FULL}#article`,
    headline: REPORT_TITLE,
    description: META.description,
    image: `https://brandally.net${META.ogImage}`,
    datePublished: META.datePublished,
    dateModified: META.dateModified,
    inLanguage: "en-US",
    mainEntityOfPage: { "@type": "WebPage", "@id": URL_FULL },
    author: { "@type": "Organization", "@id": "https://brandally.net/#organization", name: "BrandAlly", url: "https://brandally.net" },
    publisher: {
      "@type": "Organization",
      "@id": "https://brandally.net/#organization",
      name: "BrandAlly",
      logo: { "@type": "ImageObject", url: "https://brandally.net/icon.png" },
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: REPORT_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const size = S["dog-industry-size"];
  const find = S["how-owners-find-businesses"];
  const ai = find.sub["ai-search"];
  const maps = S["google-reviews"];
  const say = S["what-owners-say"];
  const why = say.sub["why-owners-book"];
  const pain = say.sub["pain-points-before-they-found-this-business"];
  const worry = say.sub["objections-and-worries-before-booking"];
  const praise = say.sub["what-owners-praise"];
  const wrong = say.sub["what-goes-wrong-complaints-in-critical-reviews"];
  const web = S["websites"];
  const prices = S["prices"];
  const ads = S["advertising"];
  const cpl = ads.sub["cost-per-lead"];
  const cpc = ads.sub["google-search-cost-per-click"];
  const localiq = ads.sub["localiq-benchmarks"];
  const next = S["takeaways"];
  const method = S["methodology"];
  const citation = S["cite"].p[0];

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={breadcrumbSchema([{ name: "Dog Business Marketing Statistics", path: META.path }])} />
      <JsonLd data={faqSchema} />

      <section className="border-b border-hair bg-white">
        <Container className="pb-8 pt-5 sm:pb-10 sm:pt-7">
          <nav className="text-xs text-stone" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-coal">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-coal">Dog Business Marketing Statistics</span>
          </nav>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-bold text-rust-dark">Research report</p>
              <h1 className="mt-2 text-balance text-[2.2rem] leading-[1.06] text-coal sm:text-[2.4rem] lg:text-[3rem]">
                {TITLE_MAIN}{" "}
                <span className="mt-2 block text-[1.25rem] leading-snug tracking-normal text-stone lg:text-[1.6rem]">{TITLE_SERVICES}</span>
              </h1>
              <p className="mt-4 max-w-[62ch] text-[16.5px] leading-[1.65] text-coal/85">{REPORT_INTRO}</p>
              <p className="mt-4 text-[13.5px] text-stone">{REPORT_BYLINE}</p>
              <dl className="mt-5 grid max-w-[440px] grid-cols-4 gap-3 border-t border-hair pt-4">
                {HERO_STATS.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse justify-end">
                    <dt className="text-[12.5px] text-stone">{s.label}</dt>
                    <dd className="text-[18px] font-bold leading-snug tabular-nums text-coal">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Photo image={IMG.hero} eager />
          </div>
        </Container>
      </section>

      <div className="relative">
        <div className="sticky top-16 z-20 lg:hidden">
          <MobileToc items={TOC} />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
          <Container className="h-full pt-11">
            <div className="pointer-events-auto sticky top-24 w-[240px]">
              <DesktopToc items={TOC} />
            </div>
          </Container>
        </div>

        <section aria-labelledby="top-statistics">
          <Band tone="paper">
            <H2 id="top-statistics" />
            <ul className="mt-5 grid border-t border-hair md:grid-cols-3">
              {REPORT_TOP_STATS.map((s) => (
                <li key={s.value} className="border-b border-hair py-4 md:px-4 md:[&:nth-child(3n)]:pr-0 md:[&:nth-child(3n+1)]:pl-0 md:[&:not(:nth-child(3n))]:border-r">
                  <p className="font-display text-[28px] leading-none text-coal">{s.value}</p>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-coal/85 md:text-[13.5px] md:tracking-[-0.01em]">{s.text}</p>
                  <p className="mt-1 text-[12px] text-stone">{s.source}</p>
                </li>
              ))}
            </ul>
          </Band>
        </section>

        <section aria-labelledby="dog-industry-size">
          <Band tone="white">
            <H2 id="dog-industry-size" />
            <P lead>{size.p[0]}</P>
            <P>{size.p[1]}</P>
            <P>{size.p[2]}</P>
            <P>{size.p[3]}</P>
            <P>{size.p[4]}</P>
            <ChartFigure id="chart-revenue" title={C.REVENUE_MIX.title} source={C.REVENUE_MIX.source} className="mt-6">
              <BarTable head={["Service", "Share of revenue"]} bars={C.REVENUE_MIX.bars} max={C.REVENUE_MIX.max} headHidden />
            </ChartFigure>
            <div className="mt-5">
              <P>{size.p[5]}</P>
              <P>{size.p[6]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="how-owners-find-businesses">
          <Band tone="deep">
            <H2 id="how-owners-find-businesses" />
            <P lead>{find.p[0]}</P>
            <P>{find.p[1]}</P>
          </Band>
          <Band tone="white">
            <H3 id={ai.id}>{ai.heading}</H3>
            <P>{ai.p[0]}</P>
            <ChartFigure id="chart-ai" title={C.AI_VISIBILITY.title} source={C.AI_VISIBILITY.source} className="my-6">
              <BarTable head={["Where", "Share of searches"]} bars={C.AI_VISIBILITY.bars} max={C.AI_VISIBILITY.max} headHidden />
            </ChartFigure>
            <P>{ai.p[1]}</P>
            <P>{ai.p[2]}</P>
            <P>{ai.p[3]}</P>
          </Band>
        </section>

        <section aria-labelledby="google-reviews">
          <Band tone="paper">
            <H2 id="google-reviews" />
            <P lead>{maps.p[0]}</P>
            <DataTable table={maps.tables[0]} label="Median reviews and rating by business type" className="mt-5" />
            <div className="mt-4">
              <P>{maps.p[1]}</P>
              <P>{maps.p[2]}</P>
            </div>
            <ChartFigure id="chart-position" title={C.MAP_POSITION.title} source={C.MAP_POSITION.source} className="mt-5">
              <GroupedTable groups={C.MAP_POSITION.groups} series={C.MAP_POSITION.series} max={C.MAP_POSITION.max} />
            </ChartFigure>
            <div className="mt-5">
              <P>{maps.p[3]}</P>
              <P>{maps.p[4]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="what-owners-say">
          <Band tone="white">
            <H2 id="what-owners-say" />
            <div className={WITH_PHOTO}>
              <div>
                <P lead>{say.p[0]}</P>
                <P>{say.p[1]}</P>
              </div>
              <Photo image={IMG.daycare} className="mt-3" />
            </div>
          </Band>

          <Band tone="deep">
            <H3 id={why.id}>{why.heading}</H3>
            <ServiceTables id="chart-why" title={C.WHY_OWNERS_BOOK.title} source={C.WHY_OWNERS_BOOK.source} cards={C.WHY_OWNERS_BOOK.cards} max={C.WHY_OWNERS_BOOK.max} />
            <div className="mt-5">
              <P>{why.p[0]}</P>
            </div>
          </Band>

          <Band tone="paper">
            <H3 id={pain.id}>{pain.heading}</H3>
            <P>{pain.p[0]}</P>
            <ServiceTables id="chart-pain" title={C.PAIN_POINTS.title} source={C.PAIN_POINTS.source} cards={C.PAIN_POINTS.cards} max={C.PAIN_POINTS.max} />
            <div className="mt-5">
              <P>{pain.p[1]}</P>
              <P>{pain.p[2]}</P>
            </div>
          </Band>

          <Band tone="white">
            <H3 id={worry.id}>{worry.heading}</H3>
            <P>{worry.p[0]}</P>
            <ChartFigure id="chart-worries" title={C.WORRIES.title} source={C.WORRIES.source} className="mt-5">
              <BarTable head={worry.tables[0].head} bars={C.WORRIES.bars} max={C.WORRIES.max} />
            </ChartFigure>
            <div className="mt-5">
              <P>{worry.p[1]}</P>
            </div>
            <ul className="mt-6 divide-y divide-hair border-y border-hair">
              {worry.list.map((l) => (
                <li key={l} className="py-4 text-[16px] leading-[1.65] text-coal/85">
                  <Inline text={l} />
                </li>
              ))}
            </ul>
            <P>{worry.p[2]}</P>
          </Band>

          <Band tone="deep">
            <H3 id={praise.id}>{praise.heading}</H3>
            <ServiceTables id="chart-praise" title={C.PRAISE.title} source={C.PRAISE.source} cards={C.PRAISE.cards} max={C.PRAISE.max} />
            <div className={cx(WITH_PHOTO, "mt-5")}>
              <div>
                <P>{praise.p[0]}</P>
                <P>{praise.p[1]}</P>
              </div>
              <Photo image={IMG.groomed} className="mt-3" />
            </div>
          </Band>

          <Band tone="white">
            <H3 id={wrong.id}>{wrong.heading}</H3>
            <P>{wrong.p[0]}</P>
            <ChartFigure id="chart-complaints" title={C.COMPLAINTS.title} source={C.COMPLAINTS.source} className="mt-5">
              <BarTable head={wrong.tables[0].head} bars={C.COMPLAINTS.bars} max={C.COMPLAINTS.max} />
            </ChartFigure>
            <div className="mt-5">
              <P>{wrong.p[1]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="websites">
          <Band tone="paper">
            <H2 id="websites" />
            <P lead>{web.p[0]}</P>
            <P>{web.p[1]}</P>
            <ChartFigure id="chart-websites" title={C.WEBSITE_FEATURES.title} source={C.WEBSITE_FEATURES.source} className="mt-5">
              <PanelTables panels={C.WEBSITE_FEATURES.panels} head={["Business type", "Share of websites"]} max={C.WEBSITE_FEATURES.max} />
            </ChartFigure>
            <div className="mt-5">
              <P>{web.p[2]}</P>
              <P>{web.p[3]}</P>
              <P>{web.p[4]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="prices">
          <Band tone="white">
            <H2 id="prices" />
            <P lead>{prices.p[0]}</P>
            <ChartFigure id="chart-prices" title={C.PRICES.title} source={C.PRICES.source} className="mt-5">
              <PriceTable rows={C.PRICES.rows} extra={C.PRICES.boardAndTrain} max={C.PRICES.max} ticks={C.PRICES.ticks} />
            </ChartFigure>
            <div className="mt-5">
              <P>{prices.p[1]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="advertising">
          <Band tone="deep">
            <H2 id="advertising" />
            <P lead>{ads.p[0]}</P>
            <div className="mt-8">
              <H3 id={cpl.id}>{cpl.heading}</H3>
              <ChartFigure id="chart-cpl" title={C.COST_PER_LEAD.title} source={C.COST_PER_LEAD.source} className="mt-4">
                <BarTable head={["Channel and service", "Cost per lead"]} bars={C.COST_PER_LEAD.bars} max={C.COST_PER_LEAD.max} headHidden />
              </ChartFigure>
              <div className="mt-5">
                <P>{cpl.p[0]}</P>
              </div>
            </div>
          </Band>
          <Band tone="white">
            <H3 id={cpc.id}>{cpc.heading}</H3>
            <DataTable table={cpc.tables[0]} label="Google Search cost per click by service" className="mt-4" />
            <div className="mt-8">
              <H3 id={localiq.id}>{localiq.heading}</H3>
              <P>{localiq.p[0]}</P>
              <DataTable table={localiq.tables[0]} label="LocaliQ search advertising benchmarks" className="mt-4" />
              <P>{localiq.p[1]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="takeaways">
          <Band tone="paper">
            <H2 id="takeaways" />
            <ul className="mt-5 grid gap-x-10 border-t border-hair md:grid-cols-2">
              {next.list.map((l) => (
                <li key={l} className="border-b border-hair py-4 text-[16px] leading-[1.65] text-coal/85">
                  <Inline text={l} />
                </li>
              ))}
            </ul>
          </Band>
        </section>

        <section aria-labelledby="faq">
          <Band tone="white">
            <H2 id="faq" />
            <div className="mt-5 divide-y divide-hair border-y border-hair">
              {REPORT_FAQ.map((f, i) => (
                <details key={f.q} open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[1.2rem] leading-snug text-coal">{f.q}</h3>
                    <span aria-hidden="true" className="mt-0.5 text-2xl leading-none text-rust">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="max-w-[68ch] pb-6 text-[16px] leading-[1.7] text-coal/85">{f.a}</p>
                </details>
              ))}
            </div>
          </Band>
        </section>

        <section aria-labelledby="methodology">
          <Band tone="deep">
            <h2 id="methodology" className="scroll-mt-32 text-[1.7rem] leading-tight text-coal lg:scroll-mt-28">{method.heading}</h2>
            <div className="mt-4 rounded-xl bg-white px-5 py-4 ring-1 ring-hair">
              {REPORT_METHOD_SUMMARY.map((t) => (
                <p key={t} className="py-1 text-[14.5px] leading-[1.55] text-coal">{t}</p>
              ))}
            </div>
            <div className="mt-5 max-w-[78ch] space-y-3 text-[14px] leading-[1.7] text-stone">
              {method.p.map((t) => (
                <p key={t}>
                  <Inline text={t} />
                </p>
              ))}
            </div>
          </Band>
        </section>

        <section aria-labelledby="sources">
          <Band tone="white">
            <h2 id="sources" className="scroll-mt-32 text-[1.7rem] leading-tight text-coal lg:scroll-mt-28">{S["sources"].heading}</h2>
            <dl className="mt-4 grid gap-x-10 gap-y-4 text-[13.5px] leading-[1.55] md:grid-cols-2">
              {REPORT_SOURCES.map((g) => (
                <div key={g.publisher}>
                  <dt className="font-bold text-coal">{g.publisher}</dt>
                  {g.items.map((it) => (
                    <dd key={it.title} className="mt-1 text-stone">
                      {it.title}
                      {it.url && (
                        <a href={it.url} target="_blank" rel="noopener noreferrer" className="block text-[12.5px] text-coal/80 underline decoration-hair underline-offset-2 [overflow-wrap:anywhere] hover:decoration-coal">
                          {it.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        </a>
                      )}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </Band>
        </section>

        <section aria-labelledby="cite">
          <Band tone="paper">
            <h2 id="cite" className="scroll-mt-32 text-[1.7rem] leading-tight text-coal lg:scroll-mt-28">{S["cite"].heading}</h2>
            <div className="mt-4 flex flex-col items-start gap-4 rounded-xl bg-white p-5 ring-1 ring-hair sm:flex-row sm:items-center sm:justify-between">
              <p className="min-w-0 text-[15px] leading-[1.65] text-coal [overflow-wrap:anywhere]">{citation}</p>
              <CopyCitation text={citation} />
            </div>
          </Band>
        </section>
      </div>
    </>
  );
}
