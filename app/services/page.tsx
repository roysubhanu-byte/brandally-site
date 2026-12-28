import { JsonLd, breadcrumbSchema, serviceSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import FeatureCard, { type IconKey } from "@/components/v2/FeatureCard";
import Link from "next/link";
import { Hero, Section, Container, SectionHead, CTABand, SplitIntro, NumberedList, cx } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";

export const metadata: Metadata = {
  title: "Google Ads, Meta Ads & LinkedIn Ads Management",
  description:
    "BrandAlly manages Google Ads, Meta Ads and LinkedIn Ads, and builds the ad creative, landing pages and tracking behind them. Month-to-month, founder-led.",
  alternates: { canonical: "/services" },
};

const CHANNELS = [
  {
    id: "google",
    n: "01",
    t: "Google Ads Management",
    s: "Search, Shopping, Performance Max and Maps placements.",
    b: [
      "Keyword and search term control, negative keywords, conversion tracking tied to sales, leads or bookings.",
      "Weekly changes, monthly reporting on cost per conversion and booked results.",
      "Best for: businesses with active search demand, including local services and ecommerce.",
    ],
    proof: { v: "$50 → <$10", l: "Cost per brand signup in 3 weeks, Fathom (AI notetaker), 4 markets" },
    proofHref: "/case-studies/ai-notetaker-saas",
  },
  {
    id: "meta",
    n: "02",
    t: "Meta Ads & Creative Testing",
    s: "Facebook and Instagram campaigns for D2C and lead generation.",
    b: [
      "In-house static, UGC and offer creative, weekly hook testing, Meta Pixel and Conversions API tracking.",
      "Weekly creative and cost reporting on purchases, leads and new customers.",
      "Best for: D2C brands and lead gen businesses that need demand creation.",
    ],
    proof: { v: "$65 → $25", l: "Cost per new customer, sports games brand, first 2 months" },
    proofHref: "/case-studies/sports-games",
  },
  {
    id: "linkedin",
    n: "03",
    t: "LinkedIn Ads for B2B & High-Ticket",
    s: "Sponsored content and lead gen forms aimed at job titles, industries and companies.",
    b: [
      "Audience and offer testing, landing pages, lead quality review with your sales team.",
      "Reporting on cost per lead and qualified pipeline, with CRM stages synced back.",
      "Best for: B2B and high-ticket offers selling to specific roles or companies.",
    ],
    proof: { v: "$1M", l: "Closed from a $1.5M pipeline, B2B construction tech, 11 months (Google + ABM)" },
    proofHref: "/case-studies/construction-tech",
  },
];

const FAQ = [
  { q: "What paid media services does BrandAlly offer?", a: "Google Ads management, Meta Ads management, LinkedIn Ads management, plus in-house ad creative, landing pages and conversion tracking." },
  { q: "How much does paid media management cost?", a: "There's no fixed package. We quote a fee after the free audit, based on channels and scope." },
  { q: "Do you require long-term contracts?", a: "No. Engagements are month-to-month." },
  { q: "Can you fix tracking before running ads?", a: "Yes. Tracking is checked and fixed in the first week, before scaling spend." },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <JsonLd
        data={serviceSchema({
          name: "Google Ads, Meta Ads and LinkedIn Ads Management",
          serviceType: "Paid media management",
          description:
            "BrandAlly manages Google Ads, Meta Ads and LinkedIn Ads, and builds the ad creative, landing pages and tracking behind them. Each channel is judged on profit, leads and booked calls.",
          path: "/services",
        })}
      />
      <Hero
        pill="One founder-led team across search, social and B2B"
        title={<>Google Ads, Meta Ads &amp; <em>LinkedIn Ads</em> Management</>}
        sub="BrandAlly manages Google Ads, Meta Ads and LinkedIn Ads, and builds the ad creative, landing pages and tracking behind them. Each channel is judged on profit, leads and booked calls."
      />

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Channels" title="Three ad platforms, one team running them" sub="What we manage on each channel, how we report, and who it fits." />
          <div className="space-y-5">
            {CHANNELS.map((c, i) => (
              <div key={c.id} id={c.id} className="grid scroll-mt-28 items-stretch gap-5 lg:grid-cols-[1.4fr_1fr]">
                <div className="rounded-xl border border-hair bg-white p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-wider text-rust">{c.n} / Channel</p>
                  <h2 className="mt-2 text-3xl text-coal">{c.t}</h2>
                  <p className="mt-2 text-sm text-coal">{c.s}</p>
                  <ul className="mt-4 space-y-2">
                    {c.b.map((b) => (
                      <li key={b} className="flex gap-2 text-[13px] text-stone"><span className="text-coal">•</span>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className={cx("flex flex-col justify-end rounded-xl p-7", i === 1 ? "bg-rust text-white" : "bg-coal text-white")}>
                  <p className="text-[10px] uppercase tracking-wider text-white/60">Proof from a real account</p>
                  <p className="mt-3 font-display text-5xl">{c.proof.v}</p>
                  <p className="mt-2 text-sm text-white/75">{c.proof.l}</p>
                  <Link href={c.proofHref} className={cx("mt-4 inline-block text-[13px] hover:underline", i === 1 ? "text-white underline underline-offset-2" : "text-[#ff8a87]")}>
                    Read case study -&gt;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="tracking">
        <Container>
          <SectionHead eyebrow="Tracking & pages" title="Landing pages and conversion tracking included" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Google Tag Manager", d: "Clean event setup for forms, calls and purchases." },
              { t: "Meta Conversions API", d: "Server-side events so Meta sees more real conversions." },
              { t: "GA4", d: "Channel reporting tied to leads and sales." },
              { t: "Call tracking", d: "Calls linked back to the campaign that drove them." },
            ].map((c, i) => (
              <FeatureCard key={c.t} i={i} icon={(["tag","api","chart","phone"] as IconKey[])[i]} title={c.t} desc={c.d} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <SplitIntro
            eyebrow="How we work"
            title="Month-to-month paid media management"
            boxed="BrandAlly works month-to-month with no lock-in contracts. Our founders run your account and you reach them directly on Slack or WhatsApp."
          >
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Learn more <Link href="/about" className="text-coal underline underline-offset-2 hover:text-rust">About BrandAlly</Link> and how our founders run every account.
            </p>
          </SplitIntro>
          <NumberedList
            items={[
              { t: "Week 1: Audit", d: "Review accounts, tracking, creative and landing pages." },
              { t: "Week 2: Launch", d: "Fix tracking, rebuild campaigns, launch creative and pages." },
              { t: "Weekly: Improve", d: "Adjust bids, budgets, keywords and creative, and report results." },
            ]}
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Industries" title="Who we work with" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { href: "/b2b", label: "B2B SaaS paid media" },
              { href: "/d2c", label: "D2C ecommerce paid media" },
              { href: "/local", label: "Local service paid media" },
              { href: "/dog-training", label: "Dog training marketing" },
              { href: "/case-studies", label: "All 13 case studies" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl border border-hair bg-white p-5 text-sm text-rust hover:border-coal hover:underline">
                {l.label} -&gt;
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="FAQs" title="Paid media services FAQs" />
          <Faq items={FAQ} />
        </Container>
      </Section>

      <CTABand
        title={<>Not sure which channel <em>fits</em> your business?</>}
        sub="Book a free audit and we'll recommend the right mix of Google, Meta and LinkedIn Ads."
      />
    </>
  );
}
