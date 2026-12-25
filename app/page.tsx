import type { Metadata } from "next";
import Link from "next/link";
import { Hero, BrandStrip, Section, Container, SectionHead, CaseCard, CTABand, Button, cx } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import Testimonials from "@/components/v2/Testimonials";
import HeroVideo from "@/components/v2/HeroVideo";
import { FounderLed, MeetFounders, InHouseCreative, MonthToMonth, DirectChat, ProfitBars } from "@/components/v2/WhyVisuals";
import { AuditVisual, OnboardVisual, ReportVisual } from "@/components/v2/ProcessVisuals";
import { study } from "@/lib/v2";

export const metadata: Metadata = {
  title: { absolute: "Paid Media Agency for Google, Meta & LinkedIn Ads | BrandAlly" },
  description:
    "Founder-led paid media agency running Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local service businesses and B2B companies. Month-to-month, judged on profit and booked calls.",
  alternates: { canonical: "/" },
};

const WHY = [
  { t: "Strategy built by our founders.", d: "Our founders pitch you and run your account. No junior media buyers.", dark: true, v: "platforms" },
  { t: "You meet the founders running your account before launch.", d: "The person you talk to on the first call is the person working on your ads.", v: "founders" },
  { t: "Ads and landing pages built by our own creative team.", d: "Hooks, scripts, design, video, and landing pages, all built in-house.", dark: true, v: "creative" },
  { t: "Month-to-month agreements. Leave with 30 days notice.", d: "No lock-in. Stay only while the numbers work for you.", v: "m2m" },
  { t: "Direct Slack or WhatsApp access.", d: "Talk to our founders, not an account coordinator.", dark: true, v: "chat" },
  { t: "Profit and booked revenue, not vanity metrics.", d: "D2C: profit per order. Local and dog training: booked consults and jobs.", v: "proof" },
];

const COMPARE = [
  { k: "Who runs your account", a: "Junior account managers", b: "Our founders pitch and run accounts directly" },
  { k: "Contracts", a: "6 to 12 month retainers", b: "Month-to-month, no lock-in contracts" },
  { k: "Creative and landing pages", a: "Media buying only, creative outsourced", b: "In-house ad creative and landing pages included" },
  { k: "How you reach the team", a: "Weekly tickets and email delays", b: "Direct Slack or WhatsApp access to our founders" },
  { k: "What gets reported", a: "Clicks and impressions", b: "Profit per order and booked calls" },
];

const STEPS = [
  { n: "01", t: "Book a free audit", d: "We go through your ad accounts, tracking and landing pages and show where money leaks.", V: AuditVisual },
  { n: "02", t: "Onboarding in one day", d: "Access, tools and targets sorted on day one. Week 1 fixes tracking, week 2 the rebuilt campaigns go live.", V: OnboardVisual },
  { n: "03", t: "Weekly numbers and scaling", d: "Every week: cost per new customer or booked call, what we changed, what we test next.", V: ReportVisual },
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
      <Hero
        pill="Founder-led · Month-to-month · Google Ads, Meta Ads & LinkedIn Ads"
        title={<>Paid Media Agency for <em>Google, Meta</em> &amp; LinkedIn Ads</>}
        sub="BrandAlly is a paid media agency that runs Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local service businesses and B2B companies across the USA. The founders plan and run your account, and every campaign is judged on profit and booked calls."
        secondary={{ href: "/case-studies", label: "See case studies" }}
      >
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-white p-2 shadow-[0_20px_50px_-30px_rgba(43,36,35,0.5)]">
          <HeroVideo wide src="/videos/home/vsl.mp4" poster="/videos/home/vsl-results.jpg" label="Watch: how BrandAlly works (2:01)" />
        </div>
      </Hero>

      <BrandStrip />

      <Section>
        <Container>
          <SectionHead eyebrow="Why us" title="Why BrandAlly is different" sub="Founder-led. In-house creative. No lock-in contracts." />
          <div className="grid gap-4 md:grid-cols-3">
            {WHY.map((w) => (
              <div key={w.t} className={cx("group flex flex-col rounded-xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(43,36,35,0.45)]", w.dark ? "border-coal bg-coal text-white" : "border-hair bg-white")}>
                <h3 className="text-[22px] leading-snug">{w.t}</h3>
                <p className={cx("mt-2 text-sm", w.dark ? "text-white/65" : "text-stone")}>{w.d}</p>
                <div className="mt-auto">{(() => { const V = WHY_V[w.v]; return <V />; })()}</div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 -rotate-2 rounded-3xl bg-gradient-to-br from-[#fde2e1] to-[#dfeaf6]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/subhanu.jpg" alt="BrandAlly founder" loading="lazy" className="relative aspect-square w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(43,36,35,0.6)]" />
            <div className="animate-float absolute -bottom-5 -right-3 rounded-xl bg-coal px-4 py-3 text-white shadow-xl">
              <p className="text-[10px] uppercase tracking-wider text-white/60">Who runs your account</p>
              <p className="font-display text-xl">Founder-led</p>
            </div>
          </div>
          <div>
            <SectionHead align="left" eyebrow="Founder-led" title="The person on your first call runs your ads" sub="No hand-off to a junior buyer after the pitch. Our founders plan the strategy, make the changes and report the numbers." />
            <div className="-mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-hair bg-paper p-4"><p className="font-display text-2xl text-rust">179 → 286</p><p className="mt-1 text-[11px] text-stone">Orders a day, baby brand</p></div>
              <div className="rounded-xl border border-hair bg-paper p-4"><p className="font-display text-2xl text-rust">$65 → $25</p><p className="mt-1 text-[11px] text-stone">Cost per new customer</p></div>
              <div className="rounded-xl border border-hair bg-paper p-4"><p className="font-display text-2xl text-rust">1.79X → 3.41X</p><p className="mt-1 text-[11px] text-stone">Meta ROAS, ski brand</p></div>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button href="/contact">Book a call with our founders</Button>
              <Link href="/about" className="text-sm text-coal underline">About BrandAlly</Link>
            </div>
          </div>
        </Container>
      </Section>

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
          <SectionHead eyebrow="Compare" title="Typical agency vs BrandAlly" sub="Same ad platforms. A different team running them." />
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-hair bg-white">
              <div className="flex items-center justify-between border-b border-hair px-6 py-5">
                <p className="font-display text-2xl text-coal">Typical agency</p>
                <span className="rounded-full bg-paper-2 px-3 py-1 text-[10px] uppercase tracking-wider text-stone">Common setup</span>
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
                <span className="rounded-full bg-rust px-3 py-1 text-[10px] font-bold uppercase tracking-wider">Founder-led</span>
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
          <SectionHead eyebrow="Process" title="How a BrandAlly engagement runs" sub="Three steps from your first call to weekly scaling." />
          <div className="grid gap-4 rounded-2xl bg-white p-3 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-xl border border-hair bg-white p-3 pb-6">
                <s.V />
                <p className="mt-5 px-3 text-[10px] uppercase tracking-wider text-rust">Step {s.n.slice(1)}</p>
                <h3 className="mt-1 px-3 text-2xl text-coal">{s.t}</h3>
                <p className="mt-2 px-3 text-[13px] text-stone">{s.d}</p>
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
