import { JsonLd, breadcrumbSchema, serviceSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import FeatureCard, { type IconKey } from "@/components/v2/FeatureCard";
import Link from "next/link";
import { Hero, BrandStrip, Section, Container, SectionHead, CaseCard, CTABand, StatCard, SplitIntro, DotList } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import Carousel, { SlideImage, SlideVideo, type Slide } from "@/components/v2/Carousel";
import { ADS, JOBS } from "@/lib/d2cAds";
import { study } from "@/lib/v2";
import AdJourney from "@/components/v2/AdJourney";
import PhoneCollage from "@/components/v2/PhoneCollage";
import ProofImage from "@/components/v2/ProofImage";

export const metadata: Metadata = {
  title: "Ecommerce Marketing Agency for D2C Brands",
  description:
    "BrandAlly runs Facebook and Instagram ads plus Google Shopping and Search for D2C brands, judged on profit per order and new-customer cost. Month-to-month.",
  alternates: { canonical: "/d2c" },
};

const FAQ = [
  { q: "What does an ecommerce marketing agency do?", a: "It runs paid acquisition for online stores. BrandAlly manages Meta Ads and Google Shopping and Search for D2C brands, builds the creative, and reports on profit per order." },
  { q: "Do Facebook ads still work for ecommerce?", a: "Yes, when creative is tested often and results are judged on new customers and margin. Our sports games client went from $65 to $25 per new customer in 2 months." },
  { q: "Should a Shopify brand run Google Ads too?", a: "Often yes. Google Shopping and Search catch shoppers already looking for the product, including demand that Meta creates. Our ski apparel client added Google search and Meta ROAS still went from 1.79X to 3.41X in 100 days." },
  { q: "How do you measure success for D2C?", a: "MER, new-customer CAC, contribution margin and profit per order. Not the ROAS a platform reports on its own." },
  { q: "Are there long contracts?", a: "No. Month-to-month, no lock-in." },
];

export default function D2CPage() {
  const slides: Slide[] = [
    {
      title: "Founder ad",
      tag: "Video",
      desc: "Explains the product difference in the first seconds.",
      media: <SlideVideo src="/videos/d2c/founder-ad-credit.mp4" poster="/videos/d2c/founder-ad-credit.jpg" />,
    },
    ...ADS.map((a) => ({
      title: `${JOBS[a.job].label}: ${JOBS[a.job].short}`,
      tag: a.video ? "Video" : "Static",
      desc: a.text.length > 90 ? a.text.slice(0, 88) + "…" : a.text,
      media: a.video ? <SlideVideo src={a.video} poster={a.image} /> : <SlideImage src={a.image} alt={a.alt} />,
    })),
    {
      title: "UGC video ad",
      tag: "Video",
      desc: "Creator-style hook that shows the product in real use.",
      media: <SlideVideo src="/videos/d2c/jewelry-ugc.mp4" poster="/videos/d2c/jewelry-ugc.jpg" />,
    },
    {
      title: "Offer ad",
      tag: "Video",
      desc: "Bundle offer tested against the control.",
      media: <SlideVideo src="/videos/d2c/jewelry-bundle.mp4" poster="/videos/d2c/jewelry-bundle.jpg" />,
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "D2C & Ecommerce", path: "/d2c" }])} />
      <JsonLd
        data={serviceSchema({
          name: "Ecommerce Marketing for D2C Brands",
          serviceType: "D2C ecommerce paid media management",
          description:
            "BrandAlly is an ecommerce marketing agency that runs Facebook and Instagram ads, plus Google Shopping and Search, for D2C brands. We scale on profit per order and new-customer cost, not the ROAS a platform reports.",
          path: "/d2c",
        })}
      />
      <Hero
        pill="Meta Ads · Google Shopping & Search · In-house creative"
        title={<>Ecommerce Marketing Agency Built for <em>Profitable</em> D2C Scale</>}
        sub="BrandAlly is an ecommerce marketing agency that runs Facebook and Instagram ads, plus Google Shopping and Search, for D2C brands. We scale on profit per order and new-customer cost, not the ROAS a platform reports."
        secondary={{ href: "/case-studies?type=d2c", label: "See D2C results" }}
      >
        <PhoneCollage
          phones={[
            { label: "Static: curious", image: "/images/d2c-ads/ad-03.jpg" },
            { label: "UGC video", video: "/videos/d2c/jewelry-ugc.mp4", image: "/videos/d2c/jewelry-ugc.jpg" },
            { label: "Offer ad", video: "/videos/d2c/jewelry-bundle.mp4", image: "/videos/d2c/jewelry-bundle.jpg" },
          ]}
          proofs={[
            { kicker: "Munchkin · Meta + Shopify", big: "179 → 286 orders/day", small: "in one month" },
            { kicker: "Sports games brand · Meta", big: "$65 → $25", small: "per new customer, first 2 months", dark: true },
          ]}
          note="Real ads from D2C brands our founders have worked with."
          tint="from-[#fff1d6] via-[#f6f3f0] to-[#fde2e1]"
        />
      </Hero>

      <BrandStrip label="D2C and ecommerce brands our founders have worked with" only={["Munchkin", "Strat-O-Matic", "Powder Addicts", "Ancient Aura", "Heather's Heroes", "Makobi", "Lulu", "Goody's", "Frozen Fun", "The Kenko Life", "Rennoa", "Comforth", "IWAO", "Sitre"]} />

      <Section tone="white" className="overflow-hidden">
        <Container>
          <SectionHead eyebrow="Creative" title="Facebook ads for ecommerce: creatives built in-house" sub="Real ads from D2C accounts our founders have worked with. Brand names and logos hidden. Each one has a job: make people curious, build trust, create desire, or close." />
        </Container>
        <Carousel slides={slides} />
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="How the ads work together" title="Four ads. Different people. One goal." sub="Ad 4 gets the credit for the sale. Ads 1 to 3 did the work. We read the whole journey, not just the last click." />
          <AdJourney />
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <SplitIntro
            eyebrow="Profit first"
            title="Facebook Ads & Google Shopping for ecommerce, judged on profit"
            boxed="BrandAlly scales ecommerce ads on profit per order. We track MER, new-customer CAC and contribution margin, then raise spend only while those numbers hold."
          >
            <DotList
              items={[
                { t: "MER", d: "Total store revenue divided by total ad spend, across Meta and Google." },
                { t: "New-customer CAC", d: "What it costs to win a first-time buyer, not a repeat order." },
                { t: "Contribution margin", d: "What's left per order after product, shipping and ad cost." },
                { t: "Google Shopping & Search", d: "Captures buyers already searching for the products Meta introduces." },
              ]}
            />
          </SplitIntro>
          <div className="grid grid-cols-2 gap-3">
            <StatCard value="810" label="New customers in 2 months (was 330), sports games" />
            <StatCard value="$25" label="Cost per new customer (was $65), sports games" />
            <StatCard value="3.41X" label="Meta ROAS in 100 days (was 1.79X), ski apparel" />
            <StatCard value="286" label="Website orders a day (was 179), baby brand" />
            <figure className="col-span-2 overflow-hidden rounded-xl border border-hair bg-white p-1.5">
              <ProofImage src="/images/case-studies/sports-games-2.jpg" alt="Store dashboard, Nov to Dec 2025: 810 new customers at $25.51" />
              <figcaption className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-stone">Store dashboard, sports games brand, Nov to Dec 2025: 810 new customers at $25.51</figcaption>
            </figure>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
            <Link href="/services" className="text-rust hover:underline">See all paid media services -&gt;</Link>
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="D2C results" title="D2C Meta Ads case studies" sub="Results from D2C and ecommerce accounts we run, with the timeframe in every headline." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {["baby-formula", "sports-games", "ski-apparel", "dog-products"].map((s) => (
              <CaseCard key={s} s={study(s)} />
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] justify-center">
            <Link href="/case-studies/streetwear-apparel" className="text-rust hover:underline">Streetwear brand case study -&gt;</Link>
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="Testing" title="How we test ecommerce ad creative every week" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Hook testing", d: "New opening angles launched against the current best ad." },
              { t: "Read the profit", d: "Winners judged on new-customer cost and margin, not CTR alone." },
              { t: "Iterate", d: "Winning hooks rebuilt into new formats, offers and lengths." },
              { t: "Align the feed", d: "Shopify product pages, Meta catalog and Google feed kept consistent." },
            ].map((x, i) => (
              <FeatureCard key={x.t} i={i} icon={(["test","line","repeat","layers"] as IconKey[])[i]} eyebrow={`Step ${i + 1}`} title={x.t} desc={x.d} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="FAQs" title="Ecommerce marketing FAQs" />
          <Faq items={FAQ} />
        </Container>
      </Section>

      <CTABand
        title={<>Scaling a D2C brand but <em>profit</em> isn&apos;t keeping up?</>}
        sub="Book a free audit of your Meta and Google ads, creative and product pages."
      />
    </>
  );
}
