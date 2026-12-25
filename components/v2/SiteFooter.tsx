import Link from "next/link";
import { FOOTER_SERVICES, SOCIALS } from "@/lib/v2";

const VERTICALS = [
  { href: "/d2c", label: "D2C & Ecommerce" },
  { href: "/dog-training", label: "Dog Trainers" },
  { href: "/local", label: "Local Businesses" },
  { href: "/b2b", label: "B2B & B2B SaaS" },
];

const COMPANY = [
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

const link = "text-white/80 transition hover:text-[#ff8a87]";

export default function SiteFooter() {
  return (
    <footer className="bg-coal text-white">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-[family-name:var(--font-logo)] text-[30px] font-bold leading-none tracking-[-0.04em]">
              brand<span className="text-[#c6f24e]">ally</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Founder-led paid media agency running Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local service businesses and B2B companies across the USA.
            </p>
            <p className="mt-4 text-xs text-white/45">BrandAlly LLC, 30 N Gould St, Ste R, Sheridan, WY 82801</p>
          </div>

          <Col title="Verticals">
            {VERTICALS.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </Col>

          <Col title="Services">
            {FOOTER_SERVICES.map((n) => (
              <li key={n.label}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
            {COMPANY.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </Col>

          <Col title="Contact">
            <li><a href="mailto:support@brandally.net" className={link}>support@brandally.net</a></li>
            <li>
              <Link href="/contact" className="inline-block rounded-md bg-rust px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide text-white hover:bg-rust-dark">
                Book free audit
              </Link>
            </li>
            {SOCIALS.map((n) => (
              <li key={n.href}><a href={n.href} target="_blank" rel="noopener noreferrer" className={link}>{n.label}</a></li>
            ))}
          </Col>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs text-white/45">
          <span>© {new Date().getFullYear()} BrandAlly LLC. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <Link href="/refund-policy" className="hover:text-white">Refunds</Link>
          <Link href="/cancellation-policy" className="hover:text-white">Cancellation</Link>
          <Link href="/promotions-terms" className="hover:text-white">Promotions Terms</Link>
        </div>
      </div>
    </footer>
  );
}
