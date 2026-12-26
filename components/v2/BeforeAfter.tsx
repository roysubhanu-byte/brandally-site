import type { Study } from "@/lib/v2";

type Compare = NonNullable<Study["compare"]>;

// % change for a row, only when there is a real "before" to compare against.
export function lift(r: Compare["rows"][number]) {
  if (!r.b) return null;
  const p = Math.round(((r.a - r.b) / r.b) * 100);
  return `${p > 0 ? "+" : ""}${p}%`;
}

// Before/after bars for the featured case study card. After bar = full width, before bar scaled to it.
// Bars grow in when the card scrolls into view (.ba-bar in globals.css).
export default function BeforeAfter({ c }: { c: Compare }) {
  return (
    <div className="flex h-full flex-col rounded-xl bg-paper p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4 border-b border-hair pb-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-coal">Before vs after</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold text-[#1f7a52] ring-1 ring-[#1f7a52]/25">
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" /></svg>
          {c.source}
        </span>
      </div>
      <div className="mt-6 flex flex-1 flex-col justify-center gap-7">
        {c.rows.map((r, i) => {
          const w = r.a > 0 ? Math.max((r.b / r.a) * 100, 1.5) : 0;
          const l = lift(r);
          return (
            <div key={r.label}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-xl text-coal">{r.label}</p>
                {l && <span className="rounded-full bg-[#1f7a52] px-2.5 py-0.5 text-[12px] font-bold text-white">{l}</span>}
              </div>
              <div className="mt-3 space-y-2">
                <div className="grid grid-cols-[86px_1fr_auto] items-center gap-3">
                  <span className="whitespace-nowrap text-[11px] text-stone">{r.when[0]}</span>
                  <span className="block h-6 overflow-hidden rounded-md bg-white ring-1 ring-inset ring-hair">
                    <span className="ba-bar block h-full rounded-md bg-stone/35" style={{ width: `${w}%`, transitionDelay: `${300 + i * 180}ms` }} />
                  </span>
                  <span className="w-14 text-right text-[13px] font-bold tabular-nums text-stone">{r.before}</span>
                </div>
                <div className="grid grid-cols-[86px_1fr_auto] items-center gap-3">
                  <span className="whitespace-nowrap text-[11px] font-bold text-coal">{r.when[1]}</span>
                  <span className="block h-6 overflow-hidden rounded-md bg-white ring-1 ring-inset ring-hair">
                    <span className="ba-bar block h-full w-full rounded-md bg-[#1f7a52]" style={{ transitionDelay: `${450 + i * 180}ms` }} />
                  </span>
                  <span className="w-14 text-right text-[13px] font-bold tabular-nums text-[#1f7a52]">{r.after}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {c.note && <p className="mt-6 border-t border-hair pt-3 text-[12px] text-stone">{c.note}</p>}
    </div>
  );
}
