import { JsonLd, breadcrumbSchema, serviceSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { Hero, BrandStrip, Section, Container, SectionHead, CTABand, SplitIntro, NumberedList } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import Carousel, { SlideImage, type Slide } from "@/components/v2/Carousel";
import { SearchAdMock, MapsMock, LandingMock, CallTrackMock } from "@/components/v2/Mocks";

export const metadata: Metadata = {
  title: "Local Marketing Agency for Google Ads & Meta",
  description:
    "BrandAlly runs Google Ads and Meta ads for local service businesses in the USA. Geo-targeted Search, Maps and Meta campaigns tracked to booked calls and jobs.",
  alternates: { canonical: "/local" },
};

const FAQ = [
  { q: "Do Google Ads work for local businesses?", a: "Yes, when campaigns target the right service areas and track calls and bookings. One local facility we work with recorded 1,240 Google conversions at $11.09 each over 10 months." },
  { q: "What does a local marketing agency do?", a: "It brings local customers to a business through channels such as Google Search, Maps and Meta, and tracks which ads produce calls and bookings." },
  { q: "How do you stop wasted spend on junk leads?", a: "Geo-targeting, negative keywords, lead qualification and call tracking. In the case above, 80% of the budget had been going to brand terms before we rebuilt it." },
  { q: "Do you build landing pages for local services?", a: "Yes. In-house single-service landing pages built to drive calls and forms." },
  { q: "Are there long contracts?", a: "No. Month-to-month, no lock-in." },
];

export default function LocalPage() {
  const slides: Slide[] = [
    { title: "Google Search ad", tag: "Search", desc: "Service plus city headline, call and location assets.", media: <SearchAdMock query="emergency plumber near me" url="yourbusiness.com" h1="Same-Day Plumber in Your City | Call Now" d="Licensed and insured. Upfront pricing. Open today, call or book online." /> },
    { title: "Google Maps placement", tag: "Maps", desc: "Performance Max across Search and Maps.", media: <MapsMock /> },
    { title: "Single-service landing page", tag: "Page", desc: "One service, one area, one call or form.", media: <LandingMock title="Roof repair in your area, booked this week" cta="Get a free quote" /> },
    { title: "Meta local ad", tag: "Meta", desc: "Local offer shown to nearby customers. Real ad, logo hidden.", media: <SlideImage src="/images/dogs/ads/ad-9.jpg" alt="Local daycare Meta ad" /> },
    { title: "Call tracking", tag: "Tracking", desc: "Calls and forms tied back to the campaign and keyword.", media: <CallTrackMock /> },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Local Businesses", path: "/local" }])} />
      <JsonLd
        data={serviceSchema({
          name: "Local Business Marketing: Google Ads and Meta Ads",
          serviceType: "Local business paid media management",
          description:
            "BrandAlly is a local marketing agency that runs Google Ads and Meta ads for local service businesses in the USA. We target the areas you serve and track calls and forms to booked jobs.",
          path: "/local",
        })}
      />
      <Hero
        pill="Google Search · Google Maps · Meta Local"
        title={<>Google Ads &amp; Paid Lead Generation for <em>Local Service</em> Businesses</>}
        sub="BrandAlly is a local marketing agency that runs Google Ads and Meta ads for local service businesses in the USA. We target the areas you serve and track calls and forms to booked jobs."
        secondary={{ href: "/case-studies?type=local", label: "See local results" }}
      />

      <BrandStrip label="Local and service businesses our founders have worked with" only={["Buck's Dog Training", "All Paws Retreat", "National Facility Contractors", "Modern Thyroid Clinic"]} />

      <Section tone="white" className="overflow-hidden">
        <Container>
          <SectionHead eyebrow="Ads, pages & tracking" title="Local service ad creatives, landing pages and call tracking" sub="The formats we build for every local account. Search, Maps, page and tracking examples are illustrative." />
        </Container>
        <Carousel slides={slides} />
      </Section>

      <Section>
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <SplitIntro
            eyebrow="Booked jobs"
            title="Local marketing built around booked calls, not empty clicks"
            boxed="BrandAlly measures local ads by cost per booked call or job. Geo-targeting, negative keywords, call tracking and fast follow-up keep spend on people who can actually book."
          />
          <NumberedList
            items={[
              { t: "Geo-targeting", d: "Ads run only in the areas and radius you serve." },
              { t: "Negative keyword hygiene", d: "Blocks searches that never turn into jobs." },
              { t: "Call tracking", d: "Calls and forms tied back to the campaign and keyword." },
              { t: "Speed to lead", d: "Fast callbacks, because local buyers often call the first business that answers." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Local proof" title="Local lead generation results" />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-hair bg-white p-6">
              <p className="font-display text-5xl text-rust">1,240</p>
              <h3 className="mt-2 text-2xl text-coal">Google conversions in 10 months</h3>
              <p className="mt-2 text-[13px] text-stone">Local dog training and daycare facility, at $11.09 per conversion and $0.69 a click. Maps and non-brand search did the work.</p>
              <Link href="/case-studies/dog-local" className="mt-4 inline-block text-[13px] text-rust hover:underline">Read the case study -&gt;</Link>
            </div>
            <div className="rounded-xl border border-hair bg-white p-6">
              <p className="font-display text-5xl text-rust">118</p>
              <h3 className="mt-2 text-2xl text-coal">Meta training leads at $35.37</h3>
              <p className="mt-2 text-[13px] text-stone">Same facility. Meta layered on from November reached owners before they searched, and training form leads went from zero to 20+ a month.</p>
              <Link href="/case-studies/dog-local" className="mt-4 inline-block text-[13px] text-rust hover:underline">Read the case study -&gt;</Link>
            </div>
            <div className="rounded-xl border border-hair bg-white p-6">
              <p className="font-display text-5xl text-rust">$14.65M</p>
              <h3 className="mt-2 text-2xl text-coal">Open pipeline from Google Ads</h3>
              <p className="mt-2 text-[13px] text-stone">National Facility Contractors. Seasonal campaigns per service line (parking lots, snow, repairs) produced 130 new opportunities in 15 months.</p>
              <Link href="/case-studies/facility-services" className="mt-4 inline-block text-[13px] text-rust hover:underline">Read the case study -&gt;</Link>
            </div>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] justify-center">
            <Link href="/dog-training" className="text-rust hover:underline">Dog training marketing -&gt;</Link>
            <span aria-hidden="true" className="text-stone">·</span>
            <Link href="/services" className="text-rust hover:underline">See all paid media services -&gt;</Link>
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="FAQs" title="Local business marketing FAQs" />
          <Faq items={FAQ} />
        </Container>
      </Section>

      <CTABand
        title={<>Spending on local ads but <em>not booking</em> more jobs?</>}
        sub="Book a free audit of your Google and Meta ads, tracking and landing pages."
      />
    </>
  );
}
