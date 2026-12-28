import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { Section, Container, SectionHead, Eyebrow, RatingBadge, BrandStrip } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import AuditForm from "@/components/v2/AuditForm";

export const metadata: Metadata = {
  title: "Book a Free Paid Media Audit",
  description:
    "Start with a 30-minute discovery call. BrandAlly researches your market, competitors and Google, Meta or LinkedIn Ads, then walks you through your audit.",
  alternates: { canonical: "/contact" },
};

const FAQ = [
  { q: "Is the audit really free?", a: "Yes. The paid media audit is free, with no obligation." },
  { q: "What should I prepare before the call?", a: "Just bring your goals, current ad channels and rough budget. If you want us to audit live campaigns after the call, we will send simple read-only access steps then." },
  { q: "Who will I speak with?", a: "One of our founders." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <section className="bg-paper py-12 sm:py-16">
        <Container className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <RatingBadge className="mb-5" />
            <Eyebrow>Free audit</Eyebrow>
            <h1 className="mt-3 text-[2.6rem] leading-[1.05] sm:text-6xl text-coal">Book your free paid media audit</h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-stone">
              Start with a 30-minute discovery call so BrandAlly can learn your goals, current channels and budget. Then we research your market,
              competitors, existing customers, messaging and Google Ads, Meta Ads or LinkedIn Ads accounts, and book a second call to present the
              full audit. Free, with no obligation.
            </p>
            <h2 className="mt-8 text-2xl text-coal">How the free audit works</h2>
            <div className="mt-4 space-y-4">
              {[
                { t: "30-minute discovery call", d: "We learn your business, target goals, where you run ads today and your budget." },
                { t: "Deep research and account audit", d: "Behind the scenes, we review your market, competitors, existing customers, messaging and ad accounts." },
                { t: "Audit walkthrough call", d: "We book a second call to present our findings, where spend is wasted and what to fix first." },
              ].map((i) => (
                <div key={i.t}>
                  <p className="font-display text-xl text-coal"><span className="mr-2 text-stone">/</span>{i.t}</p>
                  <p className="text-[13px] text-stone">{i.d}</p>
                </div>
              ))}
            </div>
            <ul className="mt-7 space-y-2 text-[13px] text-coal">
              <li>+ Our founders run the call and the account</li>
              <li>+ Month-to-month, no lock-in</li>
              <li>+ Direct Slack or WhatsApp access</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-hair bg-white p-6 sm:p-8 shadow-[0_20px_50px_-35px_rgba(43,36,35,0.5)]">
            <h2 className="mb-5 text-3xl text-coal">Claim your free audit</h2>
            <AuditForm />
          </div>
        </Container>
      </section>

      <Section tone="white">
        <Container>
          <div className="rounded-2xl border border-hair bg-paper p-6 sm:p-8">
            <Eyebrow>Company and contact</Eyebrow>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-stone">
              BrandAlly LLC is a founder-led paid media agency founded in 2022, serving D2C, local service, B2B and dog training businesses across
              the USA. Prefer email? Write to{" "}
              <a href="mailto:marketing@brandally.net" className="text-coal underline underline-offset-2 hover:text-rust">marketing@brandally.net</a>.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {[
                { href: "/about", label: "About BrandAlly" },
                { href: "/services", label: "Paid Media Services" },
                { href: "/case-studies", label: "Case Studies" },
                { href: "/dog-training", label: "Dog Trainer Marketing" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full border border-hair bg-white px-4 py-2 text-[13px] text-coal hover:border-coal hover:text-rust">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <BrandStrip />

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="FAQs" title="Before you book" />
          <Faq items={FAQ} />
        </Container>
      </Section>
    </>
  );
}
