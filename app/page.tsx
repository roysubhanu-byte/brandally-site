import { FOUNDERS } from "@/lib/v2";
import type { Metadata } from "next";
import Link from "next/link";
import { Hero, BrandStrip, Section, Container, SectionHead, CaseCard, CTABand, Button, cx } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import Testimonials from "@/components/v2/Testimonials";
import HeroVideo from "@/components/v2/HeroVideo";
import SnapRow from "@/components/v2/SnapRow";
import { FounderLed, MeetFounders, InHouseCreative, MonthToMonth, DirectChat, ProfitBars } from "@/components/v2/WhyVisuals";
import { AuditVisual, OnboardVisual, ReportVisual } from "@/components/v2/ProcessVisuals";
import { study } from "@/lib/v2";

export const metadata: Metadata = {
  title: { absolute: "Paid Media Agency: Google, Meta & LinkedIn Ads | BrandAlly" },
  description:
    "Founder-led paid media agency running Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local businesses and B2B companies in the USA.",
  alternates: { canonical: "/" },
};

const WHY = [
  { t: "Strategy built by our founders.", d: "Our founders pitch you and run your account. No junior media buyers.", v: "platforms" },
  { t: "You meet the founders running your account before launch.", d: "The person you talk to on the first call is the person working on your ads.", v: "founders" },
  { t: "Ads and landing pages built by our own creative team.", d: "Hooks, scripts, design, video, and landing pages, all built in-house.", v: "creative" },
  { t: "Month-to-month agreements. Leave with 30 days notice.", d: "No lock-in. Stay only while the numbers work for you.", v: "m2m" },
  { t: "Direct Slack or WhatsApp access.", d: "Talk to our founders, not an account coordinator.", v: "chat" },
  { t: "Profit and booked revenue, not vanity metrics.", d: "D2C: profit per order. Local and dog training: booked consults and jobs.", v: "proof" },
];

const COMPARE = [
  { k: "Account ownership", a: "Handed off to junior media buyers", b: "Run directly by our founders" },
  { k: "Contracts", a: "Locked into 6 to 12 month deals", b: "Month-to-month, cancel anytime" },
  { k: "Creative and landing pages", a: "Media buying only, assets outsourced", b: "Ad creative and pages built in-house" },
  { k: "Team access", a: "Slow email threads and account reps", b: "Direct Slack or WhatsApp with founders" },
  { k: "Metrics that matter", a: "Impressions, clicks, and vanity ROAS", b: "Booked calls and real profit" },
];

const STEPS = [
  { n: "01", t: "Audit and 4-week plan", d: "We audit your accounts, walk you through what to fix, and map out weekly action items for your first 4 weeks.", V: AuditVisual },
  { n: "02", t: "A full team from day one", d: "Media buyers, designers, landing page builders, and tracking specialists start on your account together.", V: OnboardVisual },
  { n: "03", t: "Daily, weekly, and monthly rhythm", d: "We watch performance daily, ship weekly action items, and review profit and next steps with you every month.", V: ReportVisual },
];

const FAQ = [
  { q: "What does a paid media agency do?", a: "A paid media agency plans, runs and improves paid ads on platforms such as Google, Meta and LinkedIn. BrandAlly also builds the ad creative and landing pages, and reports on profit and booked calls." },
  { q: "Which ad platforms does BrandAlly manage?", a: "Google Ads (Search, Shopping, Performance Max, Maps), Meta Ads (Facebook and Instagram) and LinkedIn Ads." },
  { q: "Who will run my ad account?", a: "Our founders run accounts directly. You won't be handed to a junior buyer after the sale." },
  { q: "Do you require long contracts?", a: "No. Engagements are month-to-month with no lock-in." },
  { q: "What happens in the free audit?", a: "We review your ad accounts, tracking and landing pages, and show where spend is wasted and what to fix first. It's free, with no obligation." },
  { q: "How much does it cost?", a: "There's no fixed package. We quote a fee after the audit, based on channels and scope." },
];

const WHY_V: Record<string, () => React.JSX.Element> = {
  platforms: FounderLed,
  founders: MeetFounders,
  creative: InHouseCreative,
  m2m: MonthToMonth,
  chat: DirectChat,
  proof: ProfitBars,
};

export default function Home() {
  return (
    <>
      {/* the video cover is the largest thing on screen: fetch it first (React hoists this into <head>) */}
      <link rel="preload" as="image" href="/videos/home/vsl-cover-v3.webp" fetchPriority="high" />
      <Hero
        title={<>Paid Media Agency for <em>Google, Meta</em> &amp; LinkedIn Ads</>}
        sub="BrandAlly is a paid media agency that runs Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local service businesses and B2B companies across the USA. The founders plan and run your account, and every campaign is judged on profit and booked calls."
        secondary={{ href: "/case-studies", label: "See case studies" }}
      >
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-white p-2 shadow-[0_20px_50px_-30px_rgba(43,36,35,0.5)]">
          <HeroVideo wide src="/videos/home/vsl-v2.mp4" poster="/videos/home/vsl-cover-v3.webp" label="Watch: how BrandAlly works (1:55)" />
        </div>
      </Hero>

      <BrandStrip />

      <Section>
        <Container>
          <SectionHead eyebrow="Why us" title="Why BrandAlly is different" sub="Founder-led. In-house creative. No lock-in contracts." />
          <SnapRow className="md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <div key={w.t} className="group flex flex-col rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(43,36,35,0.05)] ring-1 ring-hair transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(43,36,35,0.4)]">
                {(() => { const V = WHY_V[w.v]; return <V />; })()}
                <div className="px-3 pb-4 pt-5">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-rust">0{i + 1}</p>
                  <h3 className="mt-2 text-[21px] leading-[1.25] text-coal">{w.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-stone">{w.d}</p>
                </div>
              </div>
            ))}
          </SnapRow>
        </Container>
      </Section>

      <section className="bg-dots relative bg-white py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="rounded-[22px] bg-white p-2.5 shadow-[0_40px_80px_-40px_rgba(43,36,35,0.55)] ring-1 ring-hair">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FOUNDERS[0].photo} alt="BrandAlly founder" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover object-[center_70%]" />
            </div>
            <div className="absolute -bottom-6 rounded-xl bg-white px-5 py-3.5 shadow-[0_18px_40px_-18px_rgba(43,36,35,0.45)] ring-1 ring-hair -left-1 sm:-left-8">
              <p className="font-display text-xl leading-tight text-coal">Founder, BrandAlly</p>
              <p className="mt-0.5 text-[12px] text-stone">12 years in paid media · <a href={FOUNDERS[0].linkedin} target="_blank" rel="noopener noreferrer" className="text-rust hover:underline">LinkedIn</a></p>
            </div>
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-coal"><span className="text-rust">/</span> Meet the founder</p>
            <h2 className="mt-3 text-[2.2rem] leading-[1.08] text-coal sm:text-5xl">I scale ad spend without letting CAC run away</h2>
            <p className="mt-4 max-w-xl font-display text-xl leading-snug text-coal sm:text-2xl">1,000+ ad accounts managed over 12 years in paid media.</p>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-stone">Most accounts I audit have the same problem. Spend goes up, and the cost of every new customer goes up with it. So I don&apos;t scale by raising budgets and hoping.</p>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-stone">Every week we launch new hooks against the current best ad. A new ad only wins if it beats that ad on new-customer cost and margin (not just CTR). Then we rebuild the winner into new formats, offers and lengths, so a fresh ad is ready before the old one gets tired.</p>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-stone">Spend only goes up while new-customer CAC and margin hold. If they slip, we stop, fix the creative and test again. It&apos;s the same system that took a sports games brand from $65 to $25 per new customer in 2 months.</p>
            <div className="mt-8 grid grid-cols-3 border-y border-hair">
              {[
                { v: "1,270", l: "Ads tested for a fitness coaching brand" },
                { v: "$65 → $25", l: "Cost per new customer, sports games" },
                { v: "1.79X → 3.41X", l: "Meta ROAS in 100 days, ski brand" },
              ].map((x, i) => (
                <div key={x.l} className={cx("py-5 pr-3", i > 0 && "border-l border-hair pl-4 sm:pl-6")}>
                  <p className="font-display text-[1.3rem] leading-none text-rust sm:text-[1.75rem] lg:whitespace-nowrap">{x.v}</p>
                  <p className="mt-2 text-[12px] leading-snug text-stone">{x.l}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/contact">Book a call with me</Button>
              <Link href="/about" className="text-sm text-coal underline">About BrandAlly</Link>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHead eyebrow="Who we help" title="Paid media built around your business model" sub="Pick the page that matches how you sell." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { e: "D2C & ecommerce", t: "Ecommerce marketing for D2C brands", d: "Meta and Google Ads judged on profit per order, new-customer cost and contribution margin.", h: "/d2c", l: "Explore D2C ads" },
              { e: "Dog trainers & boarding", t: "Dog trainer marketing", d: "Google Ads and Facebook ads that book board & train, private lesson and daycare clients.", h: "/dog-training", l: "Explore dog trainer marketing" },
              { e: "Local service businesses", t: "Google Ads for local businesses", d: "Search, Maps and Meta campaigns tracked to booked calls and jobs, not empty clicks.", h: "/local", l: "Explore local lead generation" },
              { e: "B2B & B2B SaaS", t: "B2B paid media that books demos", d: "LinkedIn Ads and high-intent Google Search, judged on SQLs and pipeline.", h: "/b2b", l: "Explore B2B paid media" },
            ].map((c) => (
              <Link key={c.h} href={c.h} className="group flex flex-col rounded-xl border border-hair bg-white p-6 transition hover:border-coal">
                <p className="text-[10px] uppercase tracking-wider text-rust">{c.e}</p>
                <h3 className="mt-3 text-[22px] leading-snug text-coal">{c.t}</h3>
                <p className="mt-2 text-[13px] text-stone">{c.d}</p>
                <span className="mt-auto pt-4 text-[13px] text-rust group-hover:underline">{c.l} -&gt;</span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Compare" title="The usual agency model vs. BrandAlly" sub="Same ad platforms. A different team running them." />
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-hair bg-white">
              <div className="flex items-center justify-between border-b border-hair px-6 py-5">
                <p className="font-display text-2xl text-coal">The standard retainer agency</p>
                <span className="rounded-full bg-paper-2 px-3 py-1 text-[10px] uppercase tracking-wider text-stone">Old model</span>
              </div>
              {COMPARE.map((c) => (
                <div key={c.k} className="border-b border-hair px-6 py-4 last:border-0">
                  <p className="text-[10px] uppercase tracking-wider text-stone">{c.k}</p>
                  <p className="mt-1 text-sm text-stone"><span className="mr-2 text-rust">×</span>{c.a}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-coal text-white">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <p className="font-display text-2xl">BrandAlly</p>
                <span className="rounded-full bg-rust px-3 py-1 text-[10px] font-bold uppercase tracking-wider">Our model</span>
              </div>
              {COMPARE.map((c) => (
                <div key={c.k} className="border-b border-white/10 px-6 py-4 last:border-0">
                  <p className="text-[10px] uppercase tracking-wider text-white/50">{c.k}</p>
                  <p className="mt-1 text-sm"><span className="mr-2 text-[#9be39b]">+</span>{c.b}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Reviews" title="What clients said after working with our founders" />
          <Testimonials limit={6} />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Process" title="How a BrandAlly engagement runs" sub="From audit and kickoff to a full team working on your account every week." />
          <div className="grid gap-4 rounded-2xl bg-white p-3 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-xl border border-hair bg-white p-3 pb-6">
                <s.V />
                <p className="mt-5 px-1 text-[10px] uppercase tracking-wider text-rust">Step {s.n.slice(1)}</p>
                <h3 className="mt-1 px-1 text-2xl text-coal">{s.t}</h3>
                <p className="mt-2 px-1 text-[13px] text-stone">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="mb-3 text-[11px] uppercase tracking-wider text-coal">Start with a free audit</p>
            <Button href="/contact">Book free audit</Button>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Case studies" title="Paid media case studies with real numbers" sub="Every figure below comes from a client ad account or store dashboard." />
          <div className="grid gap-4 md:grid-cols-3">
            {["baby-formula", "proptech-saas", "coaching"].map((s) => (
              <CaseCard key={s} s={study(s)} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/case-studies" variant="outline">See all case studies</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="FAQs" title="Paid media agency FAQs" />
          <Faq items={FAQ} />
        </Container>
      </Section>

      <CTABand
        title={<>Ready to see what your ads <em>should</em> be doing?</>}
        sub="Book a free audit. We review your accounts and show you the first fixes. No obligation."
      />
    </>
  );
}
