import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import { Section, Container, SectionHead, Eyebrow, RatingBadge, BrandStrip } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import AuditForm from "@/components/v2/AuditForm";

export const metadata: Metadata = {
  title: "Book a Free Paid Media Audit",
  description:
    "In 30 minutes, BrandAlly reviews your Google Ads, Meta Ads or LinkedIn Ads account and shows where spend is wasted and what to fix first. Free, no obligation.",
  alternates: { canonical: "/contact" },
};

const FAQ = [
  { q: "Is the audit really free?", a: "Yes. The paid media audit is free, with no obligation." },
  { q: "What should I prepare before the call?", a: "Access to your ad accounts helps, but it isn't required to start the conversation." },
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
              In 30 minutes, BrandAlly reviews your Google Ads, Meta Ads or LinkedIn Ads account and shows where spend is wasted and what to fix
              first. The audit is free, with no obligation.
            </p>
            <h2 className="mt-8 text-2xl text-coal">What happens in 30 minutes</h2>
            <div className="mt-4 space-y-4">
              {[
                { t: "Account tear-down", d: "Campaign structure, targeting and search terms." },
                { t: "Wasted spend audit", d: "Where budget goes without producing leads or sales." },
                { t: "First fixes, in order", d: "What to change first, and what we'd test after that." },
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
