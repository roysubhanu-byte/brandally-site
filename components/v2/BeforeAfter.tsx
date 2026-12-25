import type { Study } from "@/lib/v2";

// Before/after bars for the featured case study card. After bar = full width, before bar scaled to it.
export default function BeforeAfter({ c }: { c: NonNullable<Study["compare"]> }) {
  return (
    <div className="flex h-full flex-col rounded-xl bg-paper p-6 sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-coal pb-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-coal">Before vs after</p>
        <p className="text-[11px] uppercase tracking-[0.12em] text-stone">{c.source}</p>
      </div>
      <div className="mt-5 flex flex-1 flex-col justify-center gap-7">
        {c.rows.map((r) => {
          const w = r.a > 0 ? Math.max((r.b / r.a) * 100, 1.5) : 0;
          return (
            <div key={r.label}>
              <p className="font-display text-xl text-coal">{r.label}</p>
              <div className="mt-3 space-y-2">
                <div className="grid grid-cols-[92px_1fr] items-center gap-3 sm:grid-cols-[110px_1fr]">
                  <span className="text-[11px] uppercase tracking-wider text-stone">Before · {r.when[0]}</span>
                  <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1"><span className="block h-7 rounded-sm bg-stone/35" style={{ width: `${w}%` }} /></div>
                    <span className="w-16 shrink-0 text-sm font-bold text-stone">{r.before}</span>
                  </div>
                </div>
                <div className="grid grid-cols-[92px_1fr] items-center gap-3 sm:grid-cols-[110px_1fr]">
                  <span className="text-[11px] uppercase tracking-wider text-coal">After · {r.when[1]}</span>
                  <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1"><span className="block h-7 w-full rounded-sm bg-[#1f7a52]" /></div>
                    <span className="w-16 shrink-0 text-sm font-bold text-[#1f7a52]">{r.after}</span>
                  </div>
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
