import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import FeatureCard, { type IconKey } from "@/components/v2/FeatureCard";
import Link from "next/link";
import { Hero, BrandStrip, Button, Section, Container, SectionHead, CTABand, SplitIntro } from "@/components/v2/ui";
import { FOUNDERS, SOCIALS } from "@/lib/v2";
import Testimonials from "@/components/v2/Testimonials";

export const metadata: Metadata = {
  title: "About BrandAlly: Founder-Led Paid Media Agency",
  description:
    "BrandAlly is a founder-led paid media agency. Our founders plan and run Google Ads, Meta Ads and LinkedIn Ads for D2C, dog training, local and B2B companies.",
  alternates: { canonical: "/about" },
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  about: { "@id": "https://brandally.net/#organization" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }} />
      <Hero
        pill="BrandAlly LLC · Sheridan, Wyoming"
        title={<>Senior Paid Media Strategists Who <em>Actually Run</em> Your Accounts</>}
        sub="BrandAlly is a founder-led paid media agency. Our founders plan and run Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local service businesses and B2B companies across the USA."
      />

      <BrandStrip />

      <Section tone="white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            {FOUNDERS.map((f) => (
              <div key={f.name} className="relative">
                <div className="absolute -inset-3 rotate-2 rounded-3xl bg-gradient-to-br from-[#fde2e1] to-[#dfeaf6]" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/founder-about.jpg" alt="BrandAlly founder" className="relative aspect-square w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(43,36,35,0.6)]" />
                <div className="animate-float absolute -bottom-4 -right-2 rounded-xl bg-white px-4 py-3 shadow-xl">
                  <p className="text-[10px] uppercase tracking-wider text-stone">Our founders</p>
                  <p className="font-display text-xl text-coal">Founder-led</p>
                </div>
              </div>
            ))}
            <div>
              <SectionHead align="left" eyebrow="Founders" title="Meet our founders" sub="The person you meet on the first call is the person in your ad account." />
              <p className="-mt-4 text-[15px] leading-relaxed text-stone">{FOUNDERS[0].bio}</p>
              <ul className="mt-5 space-y-2 text-sm text-coal">
                <li>+ Plan the strategy and run the account themselves</li>
                <li>+ Direct on Slack or WhatsApp, no account coordinator</li>
                <li>+ Judge every campaign on profit and booked calls</li>
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button href="/contact">Book a call with our founders</Button>
                <a href={FOUNDERS[0].linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-coal underline">LinkedIn</a>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Reviews" title="What clients said after working with our founders" />
          <Testimonials />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SplitIntro
            eyebrow="How we work"
            title="Senior operators, no junior handoffs"
            boxed="BrandAlly keeps accounts with our founders. Strategy, campaign changes and reporting come from the person who pitched you, on a month-to-month agreement."
          >
            <p className="mt-5 max-w-2xl text-sm text-stone">
              We judge ads on profit and booked calls, and we build the creative and landing pages in-house so the message and the media stay matched.
            </p>
          </SplitIntro>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Principles" title="Our operating principles" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Transparency", d: "Clear reporting on spend, results and what changed." },
              { t: "Profit-first attribution", d: "Success measured on profit, new customers and booked calls." },
              { t: "Fast creative iteration", d: "New hooks and offers tested and replaced quickly." },
              { t: "Direct Slack or WhatsApp", d: "Reach the founders running your account." },
            ].map((p, i) => (
              <FeatureCard key={p.t} i={i} icon={(["eye","line","zap","chat"] as IconKey[])[i]} title={p.t} desc={p.d} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Company" title="BrandAlly at a glance" />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-hair bg-white p-6">
              <p className="text-[10px] uppercase tracking-wider text-rust">Legal entity</p>
              <p className="mt-2 font-display text-2xl text-coal">BrandAlly LLC</p>
              <p className="mt-1 text-[13px] text-stone">30 N Gould St, Ste R, Sheridan, WY 82801, United States.</p>
            </div>
            <div className="rounded-xl border border-hair bg-white p-6">
              <p className="text-[10px] uppercase tracking-wider text-rust">Contact</p>
              <a href="mailto:support@brandally.net" className="mt-2 block font-display text-2xl text-coal">support@brandally.net</a>
              <p className="mt-1 text-[13px] text-stone">Monday to Friday, 9:00 AM to 5:00 PM EST.</p>
            </div>
            <div className="rounded-xl border border-hair bg-white p-6">
              <p className="text-[10px] uppercase tracking-wider text-rust">Official channels</p>
              <p className="mt-2 font-display text-2xl text-coal">
                {SOCIALS.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && ", "}
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-rust">{s.label}</a>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="text-center">
          <p className="text-[10px] uppercase tracking-[0.14em] text-rust">Explore BrandAlly</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { href: "/services", label: "Paid media services" },
              { href: "/case-studies", label: "Case studies" },
              { href: "/b2b", label: "B2B SaaS" },
              { href: "/d2c", label: "D2C ecommerce" },
              { href: "/local", label: "Local services" },
              { href: "/dog-training", label: "Dog training" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-hair bg-white px-4 py-2 text-[13px] text-coal hover:border-coal hover:text-rust">
                {l.label}
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand
        title={<>Talk to the founders who would <em>run</em> your account</>}
        sub="Book a free audit with our founders."
      />
    </>
  );
}
