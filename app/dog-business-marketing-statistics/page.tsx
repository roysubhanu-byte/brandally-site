import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Inline } from "@/components/blog/Inline";
import { BarList, BarTable, ChartFigure, DataTable, GroupedBars, Panels, PriceBars, ServiceCards } from "@/components/report/Charts";
import CopyCitation from "@/components/report/CopyCitation";
import { DesktopToc, MobileToc } from "@/components/report/Toc";
import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import { Button, Container, cx } from "@/components/v2/ui";
import { REPORT_BYLINE, REPORT_FAQ, REPORT_INTRO, REPORT_META as META, REPORT_SECTIONS as S, REPORT_TITLE } from "@/lib/dogReport";
import * as C from "@/lib/dogReportCharts";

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

// Headline number for each top statistic, in draft order. The sentence itself comes from the draft.
const TOP_NUMBERS = ["43.7%", "88.9 million", "$158 billion", "$14.3 billion", "45%", "97%", "158", "182", "48%"];

type Tone = "paper" | "white" | "deep";
const TONES: Record<Tone, string> = { paper: "bg-paper", white: "bg-white", deep: "bg-paper-2" };

// Content is offset on desktop so the sticky contents list has its own column.
// data-no-reveal keeps the site-wide entrance motion from hiding any numbers.
function Band({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  return (
    <div data-no-reveal className={cx(TONES[tone], "py-12 sm:py-16", className)}>
      <Container>
        <div className="lg:pl-[280px]">{children}</div>
      </Container>
    </div>
  );
}

function H2({ id }: { id: string }) {
  return (
    <h2 id={id} className="max-w-3xl scroll-mt-32 text-[2.1rem] leading-[1.08] text-coal sm:text-[2.75rem] lg:scroll-mt-28">
      {S[id].heading}
    </h2>
  );
}

function H3({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className="scroll-mt-32 text-[1.6rem] leading-[1.15] text-coal sm:text-[1.95rem] lg:scroll-mt-28">
      {children}
    </h3>
  );
}

function P({ children, lead }: { children: string; lead?: boolean }) {
  return (
    <p className={cx("mt-4 max-w-[68ch] text-coal/85", lead ? "text-[18px] leading-[1.65]" : "text-[16.5px] leading-[1.75]")}>
      <Inline text={children} />
    </p>
  );
}

function KeyNumber({ value, children, className }: { value: string; children: ReactNode; className?: string }) {
  return (
    <aside className={cx("h-fit rounded-2xl bg-coal p-6 text-white", className)}>
      <p className={cx("whitespace-nowrap font-display leading-none", value.length > 7 ? "text-[2.4rem]" : "text-[3.2rem]")}>{value}</p>
      <p className="mt-3 text-[15px] leading-snug text-white/80">{children}</p>
    </aside>
  );
}

const SPLIT = "grid gap-6 xl:grid-cols-[minmax(0,1fr)_250px] xl:gap-10";

function Photo({ src, alt, width, height, className }: { src: string; alt: string; width: number; height: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={cx("h-auto w-full rounded-2xl object-cover", className)} />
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

  // The case study paragraph and the audit paragraph are laid out in pieces, wording unchanged.
  const [caseDaycare, caseRest] = next.p[0].split(/ (?=In our \[board)/);
  const [caseTrain, caseMore] = caseRest.split(/ (?=You can read more)/);
  const [ctaLead, ctaBody] = next.p[1].split(/ (?=We start with)/);

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={breadcrumbSchema([{ name: "Dog Business Marketing Statistics", path: META.path }])} />
      <JsonLd data={faqSchema} />

      <section className="bg-coal text-white">
        <Container className="pb-10 pt-8 sm:pb-14 sm:pt-12">
          <nav className="text-xs text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-white">Dog Business Marketing Statistics</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            <div>
              <h1 className="text-[2.35rem] leading-[1.05] text-white sm:text-[3.4rem]">{REPORT_TITLE}</h1>
              <p className="mt-5 text-[14px] text-white/70">{REPORT_BYLINE}</p>
              {REPORT_INTRO.map((t, i) => (
                <p key={t} className={cx("max-w-[64ch] leading-[1.7]", i === 0 ? "mt-6 text-[17.5px] text-white" : "mt-4 text-[16px] text-white/80")}>
                  {t}
                </p>
              ))}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/reports/dog-training-agility.webp"
              alt="Border collie walking down an agility ramp during a dog training session"
              width={640}
              height={850}
              fetchPriority="high"
              className="aspect-[4/3] h-auto w-full rounded-2xl object-cover object-[50%_45%] lg:aspect-[3/4]"
            />
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-y-6 border-t border-white/20 pt-7 sm:grid-cols-4">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-[14px] text-white/70">{s.label}</dt>
                <dd className="font-display text-[2.6rem] leading-none text-white sm:text-[3.2rem]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <div className="relative">
        <div className="sticky top-16 z-20 lg:hidden">
          <MobileToc items={TOC} />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
          <Container className="h-full pt-16">
            <div className="pointer-events-auto sticky top-24 w-[240px]">
              <DesktopToc items={TOC} />
            </div>
          </Container>
        </div>

        <section aria-labelledby="top-statistics">
          <Band tone="paper">
            <H2 id="top-statistics" />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {S["top-statistics"].list.map((item, i) => {
                const [, text, source] = item.match(/^(.*?) \((.*)\)$/) as RegExpMatchArray;
                const big = TOP_NUMBERS[i];
                return (
                  <li key={big + i} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-hair">
                    <p className="flex-1 text-[15.5px] leading-[1.55] text-coal/85">
                      <span className="mb-3 block font-display text-[2.7rem] leading-none text-rust">{big}</span>
                      {text.startsWith(big) ? text.slice(big.length).trim() : text}
                    </p>
                    <p className="mt-5 border-t border-hair pt-3 text-[13px] text-stone">
                      <Inline text={source} />
                    </p>
                  </li>
                );
              })}
            </ol>
          </Band>
        </section>

        <section aria-labelledby="dog-industry-size">
          <Band tone="white">
            <H2 id="dog-industry-size" />
            <div className={cx(SPLIT, "mt-2")}>
              <div>
                <P lead>{size.p[0]}</P>
                <P>{size.p[1]}</P>
                <P>{size.p[2]}</P>
                <P>{size.p[3]}</P>
              </div>
              <KeyNumber value="58.9 million" className="xl:mt-6">dog-owning households in 2026, up from 56.3 million in 2025</KeyNumber>
            </div>
            <ChartFigure id="chart-revenue" title={C.REVENUE_MIX.title} source={C.REVENUE_MIX.source} className="mt-9 bg-paper">
              <BarList bars={C.REVENUE_MIX.bars} max={C.REVENUE_MIX.max} />
            </ChartFigure>
            <div className="mt-6">
              <P>{size.p[4]}</P>
              <P>{size.p[5]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="how-owners-find-businesses">
          <Band tone="deep">
            <H2 id="how-owners-find-businesses" />
            <div className={cx(SPLIT, "mt-2")}>
              <div>
                <P lead>{find.p[0]}</P>
                <P>{find.p[1]}</P>
              </div>
              <KeyNumber value="72%" className="xl:mt-6">look at three or fewer businesses before they choose</KeyNumber>
            </div>
          </Band>
          <Band tone="white">
            <H3 id={ai.id}>{ai.heading}</H3>
            <P>{ai.p[0]}</P>
            <ChartFigure id="chart-ai" title={C.AI_VISIBILITY.title} source={C.AI_VISIBILITY.source} className="my-9 bg-paper">
              <BarList bars={C.AI_VISIBILITY.bars} max={C.AI_VISIBILITY.max} />
            </ChartFigure>
            <P>{ai.p[1]}</P>
            <P>{ai.p[2]}</P>
            <P>{ai.p[3]}</P>
          </Band>
        </section>

        <section aria-labelledby="google-reviews">
          <Band tone="paper">
            <H2 id="google-reviews" />
            <div className={cx(SPLIT, "mt-2")}>
              <P lead>{maps.p[0]}</P>
              <KeyNumber value="95%" className="xl:mt-6">of the rated businesses we found scored 4.5 stars or higher</KeyNumber>
            </div>
            <div className="mt-8">
              <DataTable table={maps.tables[0]} label="Median reviews and rating by business type" />
            </div>
            <div className="mt-4">
              <P>{maps.p[1]}</P>
              <P>{maps.p[2]}</P>
            </div>
            <div className="mt-8 space-y-6">
              <DataTable table={maps.tables[1]} label="Median reviews by map position" />
              <ChartFigure id="chart-position" title={C.MAP_POSITION.title} source={C.MAP_POSITION.source}>
                <GroupedBars groups={C.MAP_POSITION.groups} series={C.MAP_POSITION.series} max={C.MAP_POSITION.max} />
              </ChartFigure>
            </div>
            <div className="mt-6">
              <P>{maps.p[3]}</P>
              <P>{maps.p[4]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="what-owners-say">
          <Band tone="white">
            <H2 id="what-owners-say" />
            <div className="mt-2 grid gap-8 xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-10">
              <div>
                <P lead>{say.p[0]}</P>
                <P>{say.p[1]}</P>
              </div>
              <Photo src="/images/reports/dog-grooming-table.webp" alt="Small cream-colored dog sitting on a grooming table while a groomer holds clippers" width={960} height={640} className="aspect-[3/2] xl:mt-6 xl:aspect-[4/5]" />
            </div>
          </Band>

          <Band tone="deep">
            <H3 id={why.id}>{why.heading}</H3>
            <p className="mb-6 mt-2 text-[14.5px] text-stone">{C.WHY_OWNERS_BOOK.title}</p>
            <ServiceCards cards={C.WHY_OWNERS_BOOK.cards} max={C.WHY_OWNERS_BOOK.max} />
            <p className="mt-4 text-[12.5px] text-stone">Source: {C.WHY_OWNERS_BOOK.source}</p>
            <P>{why.p[0]}</P>
          </Band>

          <Band tone="paper">
            <H3 id={pain.id}>{pain.heading}</H3>
            <P>{pain.p[0]}</P>
            <p className="mb-6 mt-6 text-[14.5px] text-stone">{C.PAIN_POINTS.title}</p>
            <ServiceCards cards={C.PAIN_POINTS.cards} max={C.PAIN_POINTS.max} />
            <p className="mt-4 text-[12.5px] text-stone">Source: {C.PAIN_POINTS.source}</p>
            <ChartFigure id="chart-pain" title={C.TOP_PAIN_POINT.title} source={C.TOP_PAIN_POINT.source} className="mt-8">
              <BarList bars={C.TOP_PAIN_POINT.bars} max={C.TOP_PAIN_POINT.max} />
            </ChartFigure>
            <div className="mt-6">
              <P>{pain.p[1]}</P>
              <P>{pain.p[2]}</P>
            </div>
          </Band>

          <Band tone="white">
            <H3 id={worry.id}>{worry.heading}</H3>
            <div className={SPLIT}>
              <P>{worry.p[0]}</P>
              <KeyNumber value="37%" className="xl:mt-4">of the 685 reviews that mention a worry: a bad experience with another business</KeyNumber>
            </div>
            <ChartFigure id="chart-worries" title={C.WORRIES.title} source={C.WORRIES.source} className="mt-8 bg-paper">
              <BarTable head={worry.tables[0].head} bars={C.WORRIES.bars} max={C.WORRIES.max} />
            </ChartFigure>
            <div className="mt-6">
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
            <figure aria-labelledby="chart-praise-title" className="mt-2">
              <figcaption className="mb-6 text-[14.5px] text-stone">
                <span id="chart-praise-title" className="block text-coal">{C.PRAISE.title}</span>
                {praise.tables[0].head[1]}
              </figcaption>
              <ServiceCards cards={C.PRAISE.cards} max={C.PRAISE.max} />
              <p className="mt-4 text-[12.5px] text-stone">Source: {C.PRAISE.source}</p>
            </figure>
            <div className="mt-6 grid items-center gap-8 xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-10">
              <div>
                <P>{praise.p[0]}</P>
                <P>{praise.p[1]}</P>
              </div>
              <Photo src="/images/reports/dog-daycare-dalmatian.webp" alt="Happy Dalmatian on a leash in a daycare play yard with artificial turf" width={760} height={507} className="aspect-[3/2] xl:aspect-square" />
            </div>
          </Band>

          <Band tone="white">
            <H3 id={wrong.id}>{wrong.heading}</H3>
            <div className={SPLIT}>
              <P>{wrong.p[0]}</P>
              <KeyNumber value="48%" className="xl:mt-4">of the 280 critical reviews mention poor communication</KeyNumber>
            </div>
            <ChartFigure id="chart-complaints" title={C.COMPLAINTS.title} source={C.COMPLAINTS.source} className="mt-8 bg-paper">
              <BarTable head={wrong.tables[0].head} bars={C.COMPLAINTS.bars} max={C.COMPLAINTS.max} />
            </ChartFigure>
            <div className="mt-6">
              <P>{wrong.p[1]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="websites">
          <Band tone="paper">
            <H2 id="websites" />
            <div className={cx(SPLIT, "mt-2")}>
              <div>
                <P lead>{web.p[0]}</P>
                <P>{web.p[1]}</P>
              </div>
              <KeyNumber value="76%" className="xl:mt-6">of the 634 websites show at least one price</KeyNumber>
            </div>
            <div className="mt-8 space-y-6">
              <DataTable table={web.tables[0]} label="Website features by business type" />
              <ChartFigure id="chart-websites" title={C.WEBSITE_FEATURES.title} source={C.WEBSITE_FEATURES.source}>
                <Panels panels={C.WEBSITE_FEATURES.panels} max={C.WEBSITE_FEATURES.max} />
              </ChartFigure>
            </div>
            <div className="mt-6">
              <P>{web.p[2]}</P>
              <P>{web.p[3]}</P>
              <P>{web.p[4]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="prices">
          <Band tone="white">
            <H2 id="prices" />
            <div className="mt-2">
              <P lead>{prices.p[0]}</P>
            </div>
            <div className="mt-8">
              <DataTable table={prices.tables[0]} label="Median price by service" />
            </div>
            <ChartFigure id="chart-prices" title={C.PRICES.title} source={C.PRICES.source} className="mt-6 bg-paper">
              <PriceBars rows={C.PRICES.rows} max={C.PRICES.max} ticks={C.PRICES.ticks} />
              <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 rounded-xl bg-coal p-6 text-white">
                <div>
                  <p className="text-[15px] text-white/80">{C.PRICES.boardAndTrain.label}</p>
                  <p className="mt-2 font-display text-[3.2rem] leading-none">{C.PRICES.boardAndTrain.display}</p>
                </div>
                <p className="text-[15px] leading-snug text-white/80">
                  Middle half of businesses
                  <br />
                  <span className="font-bold text-white">{C.PRICES.boardAndTrain.range}</span>
                </p>
              </div>
            </ChartFigure>
            <div className="mt-6">
              <P>{prices.p[1]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="advertising">
          <Band tone="deep">
            <H2 id="advertising" />
            <div className={cx(SPLIT, "mt-2")}>
              <P lead>{ads.p[0]}</P>
              <KeyNumber value="$19.48" className="xl:mt-6">per dog training lead on Facebook and Instagram, across 4,615 leads, 2025 to 2026</KeyNumber>
            </div>
            <div className="mt-12">
              <H3 id={cpl.id}>{cpl.heading}</H3>
              <div className="mt-6 space-y-6">
                <DataTable table={cpl.tables[0]} label="Cost per lead by channel and service" />
                <ChartFigure id="chart-cpl" title={C.COST_PER_LEAD.title} source={C.COST_PER_LEAD.source}>
                  <BarList bars={C.COST_PER_LEAD.bars} max={C.COST_PER_LEAD.max} />
                </ChartFigure>
              </div>
              <P>{cpl.p[0]}</P>
            </div>
          </Band>
          <Band tone="white">
            <H3 id={cpc.id}>{cpc.heading}</H3>
            <div className="mt-6">
              <DataTable table={cpc.tables[0]} label="Google Search cost per click by service" />
            </div>
            <P>{cpc.p[0]}</P>
            <div className="mt-12">
              <H3 id={localiq.id}>{localiq.heading}</H3>
              <P>{localiq.p[0]}</P>
              <div className="mt-6">
                <DataTable table={localiq.tables[0]} label="LocaliQ search advertising benchmarks" />
              </div>
              <P>{localiq.p[1]}</P>
            </div>
          </Band>
        </section>

        <section aria-labelledby="takeaways">
          <Band tone="paper">
            <H2 id="takeaways" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {next.list.map((l) => (
                <li key={l} className="rounded-2xl bg-white p-6 text-[16px] leading-[1.65] text-coal/85 ring-1 ring-hair">
                  <Inline text={l} />
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[caseDaycare, caseTrain].map((t) => (
                <div key={t} className="rounded-2xl bg-[#fbeeed] p-6 text-[17px] leading-[1.65] text-coal ring-1 ring-rust/20 sm:p-7">
                  <Inline text={t} />
                </div>
              ))}
            </div>
            <P>{caseMore}</P>
          </Band>
          <div data-no-reveal className="bg-coal py-14 text-white sm:py-20">
            <Container>
              <div className="lg:pl-[280px]">
                <p className="max-w-2xl font-display text-[2rem] leading-[1.12] sm:text-[2.8rem] [&_a]:font-normal [&_a]:text-white [&_a]:decoration-rust [&_a]:decoration-2">
                  <Inline text={ctaLead} />
                </p>
                <p className="mt-5 max-w-[64ch] text-[16.5px] leading-[1.7] text-white/80">{ctaBody}</p>
                <div className="mt-8">
                  <Button href="/contact" variant="white">Book a free audit</Button>
                </div>
              </div>
            </Container>
          </div>
        </section>

        <section aria-labelledby="faq">
          <Band tone="white">
            <H2 id="faq" />
            <div className="mt-8 divide-y divide-hair border-y border-hair">
              {REPORT_FAQ.map((f, i) => (
                <details key={f.q} open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[1.3rem] leading-snug text-coal">{f.q}</h3>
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
            <div className="mt-5 max-w-[78ch] space-y-4 text-[14px] leading-[1.7] text-stone">
              {method.p.map((t) => (
                <p key={t}>
                  <Inline text={t} />
                </p>
              ))}
            </div>
          </Band>
        </section>

        <section aria-labelledby="cite">
          <Band tone="paper">
            <h2 id="cite" className="scroll-mt-32 text-[1.7rem] leading-tight text-coal lg:scroll-mt-28">{S["cite"].heading}</h2>
            <div className="mt-5 flex flex-col items-start gap-5 rounded-2xl bg-white p-6 ring-1 ring-hair sm:flex-row sm:items-center sm:justify-between">
              <p className="min-w-0 text-[15px] leading-[1.65] text-coal [overflow-wrap:anywhere]">{citation}</p>
              <CopyCitation text={citation} />
            </div>
          </Band>
        </section>
      </div>
    </>
  );
}
