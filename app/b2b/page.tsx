import { JsonLd, breadcrumbSchema, serviceSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import FeatureCard, { type IconKey } from "@/components/v2/FeatureCard";
import Link from "next/link";
import { Hero, BrandStrip, Section, Container, SectionHead, CTABand, StatCard, SplitIntro, DotList, CaseCard } from "@/components/v2/ui";
import { study } from "@/lib/v2";
import Faq from "@/components/v2/Faq";
import Carousel, { SlideImage, type Slide } from "@/components/v2/Carousel";
import ProofImage from "@/components/v2/ProofImage";

export const metadata: Metadata = {
  title: "B2B SaaS Paid Media Agency",
  description:
    "BrandAlly runs LinkedIn Ads, high-intent Google Search and Meta retargeting for B2B and B2B SaaS companies, built around SQLs and pipeline, not cheap MQLs.",
  alternates: { canonical: "/b2b" },
};

const FAQ = [
  { q: "How should a B2B SaaS company split budget between LinkedIn Ads and Google Ads?", a: "Start with where your buyers are. Google Search captures people already looking for your category or comparing competitors, while LinkedIn reaches specific roles and accounts before they search. BrandAlly sets the split after reviewing your search demand, deal size and sales cycle in the free audit." },
  { q: "What is the minimum monthly ad spend for B2B SaaS ads?", a: "There's no single minimum. It depends on your cost per click, target accounts and how many SQLs you need each month. For reference, our construction tech client produced 72 SQLs from $50K over 11 months." },
  { q: "How does HubSpot or Salesforce pipeline tracking work?", a: "Demo and trial form fills are captured with the ad source, then lifecycle stages such as SQL and closed-won are imported back into Google Ads and LinkedIn Ads as offline conversions. Campaigns are then judged on SQLs and pipeline, not just form fills." },
  { q: "How fast can B2B campaigns launch?", a: "We audit the account and tracking in week 1 and launch in week 2, then improve weekly." },
];

export default function B2BPage() {
  const slides: Slide[] = [
    { title: "Before and after platform ad", tag: "Property management", desc: "Contrasts scattered emails, vendor calls and work orders with one single platform.", media: <SlideImage src="/images/b2b-ads/property-management-ad-1.webp" alt="Property management SaaS before and after ad, client logo hidden" fit="contain" /> },
    { title: "Recurring revenue demo ad", tag: "Property management", desc: "Speaks to property managers with a recurring revenue offer and a quick demo CTA.", media: <SlideImage src="/images/b2b-ads/property-management-ad-2.webp" alt="Property management SaaS recurring revenue ad, client logo hidden" fit="contain" /> },
    { title: "Athlete testing product ad", tag: "Medical technology", desc: "Shows mobile athlete testing with balance, functional and cognitive results.", media: <SlideImage src="/images/b2b-ads/medical-tech-ad-1.webp" alt="Medical technology B2B ad for mobile athlete testing, client logo hidden" fit="contain" /> },
    { title: "Preseason baseline test ad", tag: "Medical technology", desc: "Prompts teams to baseline test athletes right from the ground in minutes.", media: <SlideImage src="/images/b2b-ads/medical-tech-ad-2.webp" alt="Medical technology B2B preseason baseline test ad, client logo hidden" fit="contain" /> },
    { title: "Free demo request ad", tag: "Medical technology", desc: "Positions mobile testing for high-risk sports and asks for a free demo.", media: <SlideImage src="/images/b2b-ads/medical-tech-ad-3.webp" alt="Medical technology B2B free demo ad, client logo hidden" fit="contain" /> },
    { title: "SaaS funding offer ad", tag: "B2B SaaS funding", desc: "Targets B2B SaaS companies with a funding offer and a short benefits checklist.", media: <SlideImage src="/images/b2b-ads/b2b-saas-funding-ad.webp" alt="B2B SaaS funding ad, client logo hidden" fit="contain" /> },
    { title: "Project profitability demo ad", tag: "Construction software", desc: "Promises real-time budget visibility and sends buyers to book a demo.", media: <SlideImage src="/images/b2b-ads/construction-software-ad.webp" alt="Construction project software demo ad, client logo hidden" fit="contain" /> },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "B2B & B2B SaaS", path: "/b2b" }])} />
      <JsonLd
        data={serviceSchema({
          name: "B2B SaaS Paid Media",
          serviceType: "B2B and B2B SaaS paid media management",
          description:
            "BrandAlly runs LinkedIn Ads, high-intent Google Search Ads and Meta retargeting for B2B and B2B SaaS companies. Campaigns are built around SQLs and pipeline, not cheap MQLs.",
          path: "/b2b",
        })}
      />
      <Hero
        crumbs={[{ href: "/", label: "Home" }, { href: "/b2b", label: "B2B & B2B SaaS" }]}
        pill="LinkedIn Ads · High-intent Google Search · Meta Retargeting"
        title={<>B2B SaaS Paid Media That Books <em>Qualified Demos</em></>}
        sub="BrandAlly runs LinkedIn Ads, high-intent Google Search Ads and Meta retargeting for B2B and B2B SaaS companies. Campaigns are built around SQLs and pipeline, not cheap MQLs."
        secondary={{ href: "/case-studies?type=b2b", label: "See B2B results" }}
      />

      <BrandStrip label="B2B and high-ticket companies our founders have worked with" only={["Pest Share", "Fathom", "Sway Medical", "The Rollout Crew", "National Facility Contractors", "Nurse Life Coach Academy", "OneDay", "SkilloVilla"]} />

      <Section tone="white" className="overflow-hidden">
        <Container>
          <SectionHead eyebrow="Creative, pages & pipeline" title="B2B ad creatives, demo pages and pipeline attribution" sub="Real B2B ads our team has run, with client logos hidden." />
        </Container>
        <Carousel slides={slides} aspect="square" />
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Pipeline first" title="LinkedIn Ads & Google Ads built for B2B pipeline" sub="Google Search captures active demand, LinkedIn reaches your ideal customer profile, and CRM data tells both platforms what a real deal looks like." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { e: "Google Search Ads", t: "Capture active demand", d: "Bottom-of-funnel category, use-case and competitor comparison keywords, sending buyers to dedicated demo or trial pages." },
              { e: "LinkedIn Ads & ABM", t: "Create ICP demand", d: "Targeting by role, seniority, company size and account lists, using Thought Leader Ads, video and retargeting sequences." },
              { e: "CRM sync", t: "Judge on revenue, not form fills", d: "HubSpot and Salesforce offline conversion imports, so Google and LinkedIn learn from SQLs and closed-won pipeline instead of junk leads." },
            ].map((c, i) => (
              <FeatureCard key={c.t} i={i} icon={(["search","target","crm"] as IconKey[])[i]} eyebrow={c.e} title={c.t} desc={c.d} />
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] justify-center">
            <Link href="/services" className="text-rust hover:underline">See all paid media services -&gt;</Link>
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Who this fits" title="Built for B2B teams with real deal economics" sub="Paid media works best in B2B when each qualified deal is worth enough to support the sales cycle." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { e: "B2B SaaS", t: "Seed to Series B SaaS", d: "Teams that need a steady flow of qualified demos and trials from the right accounts." },
              { e: "B2B services", t: "High-ACV B2B services", d: "Consulting and service firms selling considered engagements to specific industries or roles." },
              { e: "Deal size", t: "$5K+ ACV and multi-touch sales", d: "Longer, multi-touch sales cycles where pipeline quality matters more than lead volume." },
            ].map((c, i) => (
              <FeatureCard key={c.t} i={i} icon={(["rocket","briefcase","deal"] as IconKey[])[i]} eyebrow={c.e} title={c.t} desc={c.d} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-start gap-10 lg:grid-cols-2">
          <SplitIntro
            eyebrow="B2B results"
            title="B2B case study: $1M closed from a $1.5M pipeline"
            boxed="For a B2B construction tech consulting firm, BrandAlly designed the demand gen and ABM plan on Google Ads and the internal team ran it. In 2025, about $50K of ad spend produced 72 SQLs, $1.57M in pipeline and $1.08M in closed-won revenue."
          >
            <DotList
              items={[
                { t: "Starting point", d: "No lead nurturing and no clear sales process." },
                { t: "What we built", d: "Channel mix, campaign structure, ABM targeting layer and budget thresholds, documented so the internal team could run it." },
                { t: "High-ticket lead gen too", d: "A nurse coaching program closed $1.47M from $293K of Meta spend in 6 months, at $829 per customer." },
              ]}
            />
            <Link href="/case-studies/construction-tech" className="mt-6 inline-block text-[13px] text-rust hover:underline">Read the construction tech case study -&gt;</Link>
          </SplitIntro>
          <div className="grid grid-cols-2 gap-3">
            <StatCard value="$1.08M" label="Closed-won revenue, 2025" />
            <StatCard value="$1.57M" label="Pipeline in deals created" />
            <StatCard value="72" label="SQLs created" />
            <StatCard value="$50K" label="Ad spend" />
            <figure className="col-span-2 overflow-hidden rounded-xl border border-hair bg-white p-1.5">
              <ProofImage src="/images/case-studies/construction-tech-1.jpg" alt="HubSpot marketing dashboard, 2025" />
              <figcaption className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-stone">HubSpot, Jan 1 to Dec 17 2025. Brand covered.</figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="More B2B results" title="B2B and high-ticket case studies" sub="Pipeline, demos and closed-won revenue from B2B accounts our team has run." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {["proptech-saas", "ai-notetaker-saas", "healthcare-saas", "facility-services", "coaching", "fitness-coaching"].map((x) => (
              <CaseCard key={x} s={study(x)} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="FAQs" title="B2B & B2B SaaS paid media FAQs" />
          <Faq items={FAQ} />
        </Container>
      </Section>

      <CTABand
        title={<>Want more <em>qualified demos</em> from your B2B ads?</>}
        sub="Book a free audit of your LinkedIn, Google and Meta campaigns, tracking and demo pages."
      />
    </>
  );
}
