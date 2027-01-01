import { JsonLd, breadcrumbSchema, serviceSchema } from "@/components/v2/schema";
import type { Metadata } from "next";
import FeatureCard, { type IconKey } from "@/components/v2/FeatureCard";
import Link from "next/link";
import { Hero, BrandStrip, Section, Container, SectionHead, CTABand, StatCard, SplitIntro, DotList, CaseCard } from "@/components/v2/ui";
import { study } from "@/lib/v2";
import Faq from "@/components/v2/Faq";
import Carousel, { SlideImage, SlideVideo, type Slide } from "@/components/v2/Carousel";
import { SearchAdMock, LandingMock } from "@/components/v2/Mocks";
import ProofImage from "@/components/v2/ProofImage";
import { ORIGINAL_BLOG_POSTS as POSTS, readTime } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Dog Trainer Marketing: Google & Facebook Ads",
  description:
    "Dog trainer marketing with Google Ads and Facebook ads for trainers, board and train programs and daycare. 1,240 Google conversions at $11.09 for a facility.",
  alternates: { canonical: "/dog-training" },
};

const FAQ = [
  { q: "How do dog trainers get more clients?", a: "Show up where local owners search, on Google Search and Maps, and reach nearby owners on Facebook and Instagram. BrandAlly runs both and tracks leads to booked consults." },
  { q: "Do Google Ads work for dog trainers?", a: "Yes, when tracking records real bookings. For one local facility, Google Ads recorded 1,240 conversions at $11.09 each over 10 months." },
  { q: "Are Facebook ads good for dog training businesses?", a: "They reach owners before they search. The same facility got 118 Meta training leads at $35.37 per lead." },
  { q: "How do you filter out price shoppers?", a: "Lead forms ask about the dog, the program and timing, so the trainer calls the right owners first." },
  { q: "Do you market board & train programs?", a: "Yes. Board & train, day training, private lessons and daycare each get their own offer and landing page." },
];

export default function DogTrainingPage() {
  const slides: Slide[] = [
    { title: "Board & train video hook", tag: "Video", desc: "Opens on the behavior problem owners want solved.", media: <SlideVideo src="/videos/ads/ad-v1.mp4" poster="/videos/ads/ad-v1-poster.jpg" /> },
    { title: "Social proof ad", tag: "Static", desc: "Daycare that loves them like you do, with the numbers to back it up.", media: <SlideImage src="/images/dogs/ads/ad-6.jpg" alt="Daycare social proof ad" /> },
    { title: "Google Search ad", tag: "Search", desc: "Shows for dog training near me and dog trainers.", media: <SearchAdMock query="dog training near me" url="yourfacility.com" h1="Board & Train in 2 Weeks | Book a Free Evaluation" d="Calm walks, reliable recall. Certified trainers. See open spots this month." /> },
    { title: "Objection killer", tag: "Static", desc: "Nervous about daycare? Watch your dog anytime on live cameras.", media: <SlideImage src="/images/dogs/ads/ad-8.jpg" alt="Live camera daycare ad" /> },
    { title: "Lobby cam hook", tag: "Video", desc: "He knows exactly where he's going. Real footage, no actors.", media: <SlideVideo src="/videos/ads/ad-v4.mp4" poster="/videos/ads/ad-v4-poster.jpg" /> },
    { title: "Booking landing page", tag: "Page", desc: "One program, one call to book a consult.", media: <LandingMock title="Board & train for dogs that pull, jump and ignore you" cta="Book a free evaluation" /> },
    { title: "Boarding angle", tag: "Static", desc: "A getaway they'll love while you're away.", media: <SlideImage src="/images/dogs/ads/ad-7.jpg" alt="Boarding ad" /> },
    { title: "POV facility tour", tag: "Video", desc: "Max gives the facility tour himself.", media: <SlideVideo src="/videos/ads/ad-v5.mp4" poster="/videos/ads/ad-v5-poster.jpg" /> },
    { title: "Daycare reel", tag: "Video", desc: "Brain games day. Tired dogs tonight.", media: <SlideVideo src="/videos/ads/ad-v6.mp4" poster="/videos/ads/ad-v6-poster.jpg" /> },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Dog Trainers", path: "/dog-training" }])} />
      <JsonLd
        data={serviceSchema({
          name: "Dog Trainer Marketing: Google Ads and Facebook Ads",
          serviceType: "Dog trainer marketing",
          description:
            "BrandAlly runs dog trainer marketing with Google Ads and Facebook ads for dog trainers, board & train programs and daycare facilities in the USA. We track leads to booked consults, so you know what a new client costs.",
          path: "/dog-training",
        })}
      />
      <Hero
        pill="Built for dog trainers. Run by dog people."
        title={<>Dog Trainer Marketing That Books <em>Board &amp; Train</em> and Group Clients</>}
        sub="BrandAlly runs dog trainer marketing with Google Ads and Facebook ads for dog trainers, board & train programs and daycare facilities in the USA. We track leads to booked consults, so you know what a new client costs."
        secondary={{ href: "/case-studies/dog-local", label: "See dog training results" }}
      >
        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="absolute inset-x-10 top-10 bottom-0 rounded-[2rem] bg-gradient-to-br from-[#fde2e1] via-[#f6f3f0] to-[#dfeaf6]" />
          <div className="relative flex items-end justify-center gap-3 sm:gap-6 px-2 pt-4">
            {[
              { v: "/videos/ads/ad-v5.mp4", p: "/videos/ads/ad-v5-poster.jpg", c: "-rotate-6 translate-y-4", t: "POV facility tour" },
              { v: "/videos/ads/ad-v1.mp4", p: "/videos/ads/ad-v1-poster.jpg", c: "z-10 scale-110", t: "Training hook" },
              { v: "/videos/ads/ad-v6.mp4", p: "/videos/ads/ad-v6-poster.jpg", c: "rotate-6 translate-y-4", t: "Daycare reel" },
            ].map((x) => (
              <div key={x.v} className={`w-[28%] max-w-[200px] overflow-hidden rounded-[1.4rem] border-[5px] border-coal bg-coal shadow-[0_25px_50px_-20px_rgba(43,36,35,0.6)] ${x.c}`}>
                <video src={x.v} poster={x.p} muted loop playsInline autoPlay className="aspect-[9/16] w-full object-cover" />
                <p className="bg-coal py-1 text-center text-[9px] uppercase tracking-wider text-white/70">{x.t}</p>
              </div>
            ))}
          </div>
          <div className="animate-float absolute -left-1 top-16 z-20 hidden rounded-xl bg-white p-3 text-left shadow-xl sm:block">
            <p className="text-[10px] uppercase tracking-wider text-stone">Google Ads · 10 months</p>
            <p className="font-display text-2xl text-rust">1,240 conversions</p>
            <p className="text-[11px] text-stone">at $11.09 each</p>
          </div>
          <div className="animate-float absolute -right-1 bottom-20 z-20 hidden rounded-xl bg-coal p-3 text-left text-white shadow-xl sm:block" style={{ animationDelay: "1.5s" }}>
            <p className="text-[10px] uppercase tracking-wider text-white/60">Meta · training leads</p>
            <p className="font-display text-2xl">0 → 20+ a month</p>
            <p className="text-[11px] text-white/60">118 leads at $35.37</p>
          </div>
          <div className="relative mt-6 flex justify-center gap-2 sm:hidden">
            <span className="rounded-full bg-white px-3 py-1.5 text-[11px] text-coal shadow">1,240 Google conversions · $11.09</span>
          </div>
          <p className="relative mt-4 text-center text-[11px] text-stone">Real ads from dog businesses our founders have worked with. Logos hidden.</p>
        </div>
      </Hero>

      <BrandStrip label="Dog businesses our founders have worked with" only={["Buck's Dog Training", "All Paws Retreat", "Heather's Heroes"]} />

      <Section tone="white" className="overflow-hidden">
        <Container>
          <SectionHead eyebrow="Creative & funnel" title="Dog training ad creatives and lead funnels that book consults" sub="Meta lead ads, video hooks and booking pages built for local dog owners. Real ads from dog businesses our founders have worked with, logos hidden." />
        </Container>
        <Carousel slides={slides} />
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="How it works" title="Google Ads & Facebook Ads for dog trainers" sub="How to get dog training clients without paying for price shoppers." />
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {[
              { e: "Google Ads for dog trainers", t: "Show up for local search and Maps", d: "Campaigns on what owners type, such as dog training near me, plus Performance Max across Search and Maps." },
              { e: "Dog training Facebook ads", t: "Reach owners before they search", d: "Meta ads built on real owner frustrations, sending leads into a short qualification form." },
              { e: "Offers", t: "Board & train vs puppy and obedience", d: "High-ticket board & train gets its own message and page, separate from group classes and daycare." },
              { e: "Lead quality", t: "Qualify leads and lift show-up rate", d: "Forms ask about the dog, program and timeline. Fast follow-up and reminders help booked consults show up." },
            ].map((c, i) => (
              <FeatureCard key={c.t} i={i} icon={(["search","megaphone","gift","form"] as IconKey[])[i]} eyebrow={c.e} title={c.t} desc={c.d} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid items-start gap-10 lg:grid-cols-2">
          <SplitIntro
            eyebrow="Dog training marketing results"
            title="From invisible on Maps to 1,240 Google conversions"
            boxed="For a local dog training and daycare facility, BrandAlly wired Gingr bookings into Google, launched Performance Max on Search and Maps, and added Meta from November. Google Ads recorded 1,240 conversions at $11.09 each over 10 months."
          >
            <DotList
              items={[
                { t: "80% of budget had been going to brand terms", d: "Paying to catch existing clients looking up their next booking." },
                { t: "315,264 local impressions at $0.69 a click", d: "Google Ads, Sep 2025 to Jun 2026." },
                { t: "118 Meta training leads at $35.37 per lead", d: "Meta, Nov 2025 to Jun 2026." },
              ]}
            />
            <Link href="/case-studies/dog-local" className="mt-6 inline-block text-[13px] text-rust hover:underline">Read the full dog training case study -&gt;</Link>
          </SplitIntro>
          <div className="grid grid-cols-2 gap-3">
            <StatCard value="1,240" label="Google conversions in 10 months" />
            <StatCard value="$11.09" label="Cost per conversion" />
            <StatCard value="118" label="Meta training leads" />
            <StatCard value="$35.37" label="Cost per Meta lead" />
            <figure className="col-span-2 overflow-hidden rounded-xl border border-hair bg-white p-1.5">
              <ProofImage src="/images/case-studies/dog-local-google.jpg" alt="Google Ads campaigns, Sep 2025 to Jun 2026" />
              <figcaption className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-stone">Google Ads, all campaigns, Sep 2025 to Jun 2026. Click to enlarge.</figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Case studies" title="Dog training case studies" sub="A board and train facility, a local training and daycare facility, and a dog training brand selling online. Numbers from the ad accounts and stores." />
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            {["dog-board-train", "dog-local", "dog-products"].map((x) => <CaseCard key={x} s={study(x)} />)}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] justify-center">
            <Link href="/local" className="text-rust hover:underline">Local service paid media -&gt;</Link>
            <span aria-hidden="true" className="text-stone">·</span>
            <Link href="/services" className="text-rust hover:underline">See all paid media services -&gt;</Link>
            <span aria-hidden="true" className="text-stone">·</span>
            <Link href="/case-studies" className="text-rust hover:underline">All 13 case studies -&gt;</Link>
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Guides" title="Related dog training ad guides" sub="How we set up Google Ads and Facebook ads for dog trainers, written out step by step." />
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {POSTS.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-hair bg-white transition hover:border-coal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.imageAlt} className="aspect-[16/9] w-full object-cover" style={{ objectPosition: p.imagePosition }} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-rust">{p.category} · {readTime(p)}</p>
                  <h3 className="mt-2 text-2xl leading-snug text-coal group-hover:text-rust">{p.title}</h3>
                  <span className="mt-4 text-[13px] font-bold uppercase tracking-wide text-rust">Read the guide -&gt;</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-center text-[15px]">
            <Link href="/dog-business-marketing-statistics" className="font-bold text-rust underline underline-offset-[3px] hover:no-underline">Dog Business Marketing Statistics 2027</Link>
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHead eyebrow="FAQs" title="Dog trainer marketing FAQs" />
          <Faq items={FAQ} />
        </Container>
      </Section>

      <CTABand
        title={<>Want more booked <em>dog training</em> consults?</>}
        sub="Book a free audit. We show where local owners are slipping past you and what to fix first."
      />
    </>
  );
}
