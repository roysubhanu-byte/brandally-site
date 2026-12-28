import Link from "next/link";
import type { Study } from "@/lib/v2";

// Ledger-style list of case studies: brand, sector, channels, result, arrow.
// Sector and channels come from the study tagline ("Sector · ... · Channels").
function split(tagline: string) {
  const parts = tagline.split(" · ");
  return { sector: parts.slice(0, -1).join(" · "), channels: parts[parts.length - 1] };
}

// total lets the hub count the featured case study shown above the table (the "all" tab).
export default function PortfolioTable({ studies, total }: { studies: Study[]; total?: number }) {
  return (
    <div>
      <div className="flex items-end justify-between border-b border-coal pb-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-coal">Client results</p>
        <p className="text-[11px] uppercase tracking-[0.14em] text-stone">
          {total ?? studies.length} {(total ?? studies.length) === 1 ? "brand" : "brands"} · one report each
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-hair bg-white text-left">
        <div className="hidden grid-cols-[1.6fr_1.2fr_1fr_1.3fr_24px] gap-6 border-b border-coal px-6 py-4 text-[10.5px] uppercase tracking-[0.16em] text-stone md:grid">
          <span>Brand</span>
          <span>Sector</span>
          <span>Channels</span>
          <span>Result</span>
          <span />
        </div>

        {studies.map((s) => {
          const { sector, channels } = split(s.tagline);
          return (
            <Link
              key={s.slug}
              href={s.href}
              className="group grid grid-cols-[1fr_20px] items-center gap-x-5 gap-y-3 border-b border-hair px-5 py-5 transition last:border-0 hover:bg-paper md:grid-cols-[1.6fr_1.2fr_1fr_1.3fr_24px] md:gap-x-6 md:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-20 shrink-0 place-items-center">
                  {s.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.logo} alt={`${s.brand ?? s.client} logo`} className="max-h-9 max-w-[80px] object-contain brightness-0 opacity-80" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg leading-snug text-coal">{s.brand ?? s.client}</p>
                  <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-stone">
                    <span className="md:hidden">{sector} · {channels}</span>
                    <span className="hidden md:inline">{s.client}</span>
                  </p>
                </div>
              </div>
              <span className="hidden text-sm text-coal md:block">{sector}</span>
              <span className="hidden text-sm text-coal md:block">{channels}</span>
              <div className="col-start-1 row-start-2 pl-[92px] md:col-start-auto md:row-start-auto md:pl-0">
                <p className="text-[15px] font-bold text-[#1f7a52]">{s.accent}</p>
                <p className="text-[12px] leading-snug text-stone">{s.accentLabel}</p>
              </div>
              <span className="col-start-2 row-span-2 row-start-1 self-center text-lg text-coal transition group-hover:translate-x-1 group-hover:text-rust md:col-start-auto md:row-span-1 md:row-start-auto">
                &rarr;
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
