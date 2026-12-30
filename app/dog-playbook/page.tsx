import type { Metadata } from "next";
import { Container } from "@/components/v2/ui";
import LeadMagnetForm from "@/components/v2/LeadMagnetForm";

export const metadata: Metadata = {
  title: "Free Playbook: The Meta and Google Ads Blueprint for Dog Businesses",
  description:
    "A free 25-page playbook for dog trainers, daycares and boarding: what we learned inside the ad accounts of two million-dollar dog businesses.",
  alternates: { canonical: "/dog-playbook" },
};

const INSIDE = [
  "Why a million is $83,333 a month, counted in dogs, before you buy a single ad",
  "Fix the tracking first (GoHighLevel to Meta) so Meta finds owners who actually book",
  "The ads that bring owners in, and how to test new ones every week",
  "Two real case studies, including the month spend went up 33% and leads went down",
  "Your first 90 days on one page you can print",
];

const PAGES = [
  { src: "/images/lead-magnets/dog-playbook-page-04.webp", t: "A million, counted in dogs" },
  { src: "/images/lead-magnets/dog-playbook-page-11.webp", t: "The ad that brought 504 leads" },
  { src: "/images/lead-magnets/dog-playbook-page-24.webp", t: "Your first 90 days" },
];

export default function DogPlaybookPage() {
  return (
    <>
      <section className="bg-paper pb-14 pt-10 sm:pb-20 sm:pt-16">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-rust">Free playbook · Dog trainers, daycares and boarding</p>
              <h1 className="mt-3 text-[2.1rem] leading-[1.08] text-coal [text-wrap:balance] sm:text-5xl">
                The Million Dollar Dog Business: the Meta and Google Ads <em>Blueprint</em>
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-stone">
                What we learned inside the ad accounts of two million-dollar dog businesses, and how to build the same system for yours. 25 pages, free.
              </p>

              <div className="mt-7 hidden lg:block">
                <Inside />
              </div>
            </div>

            <div id="get" className="scroll-mt-24 rounded-2xl border border-hair bg-white p-5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:p-7">
              <div className="mb-5 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lead-magnets/dog-playbook-cover.webp"
                  alt="The Million Dollar Dog Business playbook cover"
                  width={720}
                  height={932}
                  fetchPriority="high"
                  className="h-28 w-auto rounded-md shadow-md ring-1 ring-hair sm:h-32"
                />
                <div>
                  <p className="font-display text-xl leading-snug text-coal">Get the playbook</p>
                  <p className="mt-1 text-[13px] leading-snug text-stone">We&apos;ll email you the download link.</p>
                </div>
              </div>
              <LeadMagnetForm slug="dog-playbook" />
            </div>

            <div className="lg:hidden">
              <Inside />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <Container>
          <p className="text-center text-[11px] uppercase tracking-wider text-stone">A look inside</p>
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-3 gap-3 sm:gap-6">
            {PAGES.map((p) => (
              <figure key={p.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.t} loading="lazy" width={560} height={725} className="w-full rounded-md shadow-md ring-1 ring-hair" />
                <figcaption className="mt-2 text-center text-[11px] leading-snug text-stone sm:text-[12px]">{p.t}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-center">
            <a href="#get" className="inline-block rounded-lg bg-rust px-6 py-3.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-rust-dark">
              Email me the playbook
            </a>
          </p>
        </Container>
      </section>
    </>
  );
}

function Inside() {
  return (
    <div>
      <p className="text-[13px] font-bold text-coal">What&apos;s inside</p>
      <ul className="mt-3 space-y-2.5">
        {INSIDE.map((t) => (
          <li key={t} className="flex gap-3 text-[14px] leading-snug text-coal">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-rust" fill="currentColor">
              <path d="M7.6 13.2 4.4 10l-1.2 1.2 4.4 4.4 9.2-9.2-1.2-1.2z" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
