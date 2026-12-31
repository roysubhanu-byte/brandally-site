import type { Metadata } from "next";
import Link from "next/link";
import PlaybookCTA from "@/components/v2/PlaybookCTA";

export const metadata: Metadata = {
  title: "Free Playbook: The Meta and Google Ads Blueprint for Dog Businesses",
  description:
    "A free 25-page playbook for dog trainers, daycares and boarding: what we learned inside the ad accounts of two million-dollar dog businesses.",
  alternates: { canonical: "/dog-playbook" },
};

const SLUG = "dog-playbook";
const COVER = "/images/lead-magnets/dog-playbook-cover.webp";

const INSIDE: { b: string; t: string; p: string }[] = [
  { b: "A million is $83,333 a month.", t: "Count it in dogs, and check your building can hold them before you buy a single ad.", p: "Page 4" },
  { b: "What one lead is worth to you,", t: "and the most you should pay in ads for one enrolled dog.", p: "Page 5" },
  { b: "The most important fix.", t: "Meta can't tell the owner ready to pay $3,000 from the person who never picks up. Here's how to send every GoHighLevel stage back to it.", p: "Page 6" },
  { b: "The setting that's off by default", t: "in GoHighLevel, and why it's the bit most setups miss.", p: "Page 8" },
  { b: "Where 80% of one daycare's Google budget went", t: "(people searching its own name), and how to split Google into three.", p: "Page 9" },
  { b: "The founder video that brought 504 leads at $11.28.", t: "Just her, talking to the camera, with the dog in frame. You can film that today.", p: "Page 11" },
  { b: "Same clicks, 52% more expensive leads.", t: "Which messages bring cheap leads, and the one-word change that got leads at $8 to $13.", p: "Page 12" },
  { b: "Six ads to make first,", t: "and exactly how much to spend before you judge one.", p: "Pages 13 to 15" },
  { b: "The 9pm form.", t: "The text and call follow-up for owners who filled in someone else's form too.", p: "Page 17" },
  { b: "Your first 90 days,", t: "on one page you can stick by the front desk.", p: "Page 24" },
];

const CHANGES = [
  { n: "01", h: "They stopped paying for their own name.", d: "The daycare moved its Google money to new owners searching \"dog training near me\", with one campaign for Search and Maps." },
  { n: "02", h: "They sent real bookings back to the ads.", d: "The daycare connected its booking system to Google, so Google learns from real bookings, not form fills." },
  { n: "03", h: "They put the founder on camera.", d: "The best ad was a founder talking to camera with a dog in frame. 504 leads at $11.28, over half the quarter's leads." },
];

function Mark({ children }: { children: React.ReactNode }) {
  return <mark className="bg-lime-soft px-1 text-coal">{children}</mark>;
}

export default function DogPlaybookPage() {
  return (
    <>
      {/* Landing page: no site menu or footer, one action only */}
      <style>{`body > header, body > footer { display: none !important; }`}</style>

      {/* HERO */}
      <section className="relative overflow-hidden bg-coal pb-12 pt-7 text-white sm:pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="font-[family-name:var(--font-logo)] text-[26px] font-bold leading-none tracking-[-0.04em]">
            brand<span className="text-lime">ally</span>
          </p>

          <p className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-2 pr-4 text-[11px] uppercase tracking-wider text-white/90 sm:text-[12px]">
            <span className="rounded-full bg-rust px-2 py-0.5 font-bold text-white">New</span>
            Free playbook for dog trainers, daycares and boarding
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.15rem] leading-[1.06] [text-wrap:balance] sm:text-[3.6rem]">
            &ldquo;Copy the ad system behind two <em className="text-lime">million-dollar</em>{" "}dog businesses&rdquo;
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
            Including the founder video that brought 504 leads at $11.28 each, and the tracking fix that shows Meta which owners actually book.
          </p>

          {/* Book fan */}
          <div className="relative mx-auto mt-9 flex h-[230px] max-w-xl items-end justify-center sm:h-[340px]">
            <img
              src="/images/lead-magnets/dog-playbook-page-04.webp"
              alt="Inside page: a million is $83,333 a month"
              className="absolute bottom-2 left-[4%] w-[38%] -rotate-[8deg] rounded-md shadow-2xl sm:left-0"
            />
            <img
              src="/images/lead-magnets/dog-playbook-page-11.webp"
              alt="Inside page: the best ad is a founder and a dog"
              className="absolute bottom-2 right-[4%] w-[38%] rotate-[8deg] rounded-md shadow-2xl sm:right-0"
            />
            <img
              src={COVER}
              alt="The Million Dollar Dog Business: the Meta and Google Ads Blueprint"
              className="relative z-10 w-[46%] rounded-md shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]"
            />
          </div>

          <div className="mt-9">
            <PlaybookCTA slug={SLUG} cover={COVER} dark />
          </div>
        </div>
      </section>

      {/* LETTER */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-2xl space-y-5 px-5 text-[17px] leading-relaxed text-coal sm:text-[18px]">
          <p className="text-[13px] text-stone">2027 edition · By the BrandAlly team</p>
          <p className="font-bold">Dear dog business owner,</p>
          <p>If you want more owners booking training, daycare and boarding from your ads&hellip;</p>
          <p>Without spending more every month and getting fewer leads back&hellip;</p>
          <p>Without paying for clicks from people who already know your name&hellip;</p>
          <p>And without guessing which ads to keep and which to switch off&hellip;</p>
          <p className="font-bold">Then this is worth fifteen minutes of your time.</p>
          <p>Here&apos;s why.</p>
          <p>We looked inside the ad accounts of two dog businesses. Both past a million a year. And both were still wasting ad money in ways that are easy to miss.</p>
          <p>
            One, a daycare and training facility, was spending <Mark>80% of its Google budget on people searching its own name.</Mark>{" "}Many were customers looking up their next booking. The report looked great. It wasn&apos;t bringing new dogs.
          </p>
          <p>
            The other, a board and train, put 33% more into Meta in June. <Mark>Leads went down, from 155 to 137.</Mark>
          </p>
          <p>Sound familiar?</p>
          <p>It&apos;s tempting to blame Meta, cut the budget and go back to word of mouth. But Meta usually isn&apos;t the problem.</p>
          <p>
            The problem is that <strong>Meta can&apos;t see which leads were good.</strong>{" "}You know who enrolled. It&apos;s sitting in your CRM. Meta only knows somebody filled in a form. So the owner ready to pay $3,000 and the person who never picks up look the same, and it finds more of both.
          </p>
          <p>Here&apos;s what happened in the board and train account after a new founder video went live in August:</p>

          <figure className="!my-8">
            <img
              src="/images/case-studies/dog-board-train-2.jpg"
              alt="Meta cost per lead by month, April to September 2026, dropping after new ads went live in August"
              className="w-full rounded-xl border border-hair shadow-sm"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-[12px] text-stone">Cost per lead, Meta, dog owner campaigns. New ads went live August 9 to 13.</figcaption>
          </figure>

          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { v: "955", l: "leads, up from 429" },
              { v: "$14.62", l: "a lead, down from $21.44" },
              { v: "+52%", l: "ad spend, same Meta prices" },
            ].map((s) => (
              <div key={s.v} className="rounded-xl bg-paper px-2 py-4">
                <p className="font-display text-[1.7rem] leading-none text-coal sm:text-4xl">{s.v}</p>
                <p className="mt-1.5 text-[12px] leading-snug text-stone">{s.l}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-stone">July to September against April to June 2026. Meta charged the same to reach 1,000 people in both quarters ($21.54 and $21.59). The ads got better, the market didn&apos;t get cheaper.</p>

          <p className="font-bold">Here&apos;s the good news.</p>
          <p>We put the whole system into a free 25-page playbook: <em>The Million Dollar Dog Business: the Meta and Google Ads Blueprint.</em></p>
          <p>The tracking fix. The Google split. The ads to film first. The follow-up. The 90-day plan. Both case studies, with the real numbers.</p>
          <p>Enter your details, and it&apos;s sent straight to your inbox.</p>
        </div>
        <div className="mx-auto mt-9 max-w-2xl px-5">
          <PlaybookCTA slug={SLUG} cover={COVER} />
        </div>
      </section>

      {/* INSIDE */}
      <section className="bg-paper py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center font-display text-[1.9rem] leading-tight text-coal [text-wrap:balance] sm:text-[2.6rem]">
            Here&apos;s some of what you&apos;ll find inside
          </h2>
          <ul className="mt-8 space-y-4">
            {INSIDE.map((x) => (
              <li key={x.b} className="flex gap-3 rounded-xl bg-white p-4 text-[16px] leading-snug shadow-sm sm:p-5">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-rust" fill="currentColor">
                  <path d="M7.6 13.2 4.4 10l-1.2 1.2 4.4 4.4 9.2-9.2-1.2-1.2z" />
                </svg>
                <span className="text-coal">
                  <strong>{x.b}</strong> {x.t} <span className="whitespace-nowrap text-[13px] text-stone">({x.p})</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-[15px] font-bold text-coal">Plus two full case studies, with the real numbers.</p>
          <div className="mt-8">
            <PlaybookCTA slug={SLUG} cover={COVER} />
          </div>
        </div>
      </section>

      {/* THREE CHANGES */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center font-display text-[1.9rem] leading-tight text-coal [text-wrap:balance] sm:text-[2.6rem]">
            The 3 things that changed in these two accounts
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-[16px] text-stone">Each one is in the playbook, step by step.</p>
          <div className="mt-8 space-y-4">
            {CHANGES.map((c) => (
              <div key={c.n} className="flex gap-4 rounded-xl border border-hair p-5">
                <span className="font-display text-3xl leading-none text-rust">{c.n}</span>
                <div>
                  <p className="text-[17px] font-bold text-coal">{c.h}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-stone">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
          <figure className="mt-8">
            <img
              src="/images/case-studies/dog-board-train-ads.jpg"
              alt="Real Meta ads from the board and train account"
              className="w-full rounded-xl border border-hair"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-[12px] text-stone">Real ads from the board and train account.</figcaption>
          </figure>
          <div className="mt-9">
            <PlaybookCTA slug={SLUG} cover={COVER} />
          </div>
        </div>
      </section>

      {/* WHO */}
      <section className="bg-paper py-12 sm:py-16">
        <div className="mx-auto grid max-w-4xl items-center gap-8 px-5 sm:grid-cols-[220px_1fr]">
          <img
            src="/images/founder-2026b.jpg"
            alt="BrandAlly founder"
            className="mx-auto aspect-square w-48 rounded-2xl object-cover shadow-lg sm:w-full"
            loading="lazy"
          />
          <div className="text-[17px] leading-relaxed text-coal">
            <h2 className="font-display text-[1.9rem] leading-tight sm:text-[2.3rem]">Who&apos;s BrandAlly to write this?</h2>
            <p className="mt-3">
              We&apos;re a founder-led paid media agency. We run Google Ads and Meta Ads for dog trainers, daycares and boarding facilities across the USA.
            </p>
            <p className="mt-3">
              The person who&apos;d look at your account is the person who wrote this playbook. And we judge the work on booked dogs, not clicks.
            </p>
            <p className="mt-3 text-[15px]">
              <Link href="/case-studies/dog-board-train" className="text-rust underline underline-offset-2">
                Read the board and train case study
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="bg-coal py-14 text-center text-white sm:py-20">
        <div className="mx-auto max-w-2xl px-5">
          <img src={COVER} alt="" className="mx-auto w-32 rounded shadow-2xl sm:w-40" loading="lazy" />
          <h2 className="mt-6 font-display text-[2rem] leading-tight [text-wrap:balance] sm:text-[2.8rem]">Get the playbook free</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-white/75">
            Short on time? Read Chapter 03 first. If the tracking is wrong, everything after it is a guess.
          </p>
          <div className="mt-8">
            <PlaybookCTA slug={SLUG} cover={COVER} dark />
          </div>
        </div>
      </section>

      <div className="bg-coal pb-8 text-center text-[12px] text-white/50">
        © 2026 BrandAlly LLC ·{" "}
        <Link href="/privacy" className="hover:text-white">Privacy</Link> ·{" "}
        <Link href="/terms" className="hover:text-white">Terms</Link>
      </div>
    </>
  );
}
