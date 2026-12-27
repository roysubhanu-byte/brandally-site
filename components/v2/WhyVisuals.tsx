// Small illustrated UIs for the "Why BrandAlly" cards. Illustrative, not client data,
// except the $65 -> $25 bar which is the sports games case study.
// One light system: every visual sits in the same 190px tray, same type scale.

const tray = "relative h-[190px] overflow-hidden rounded-xl bg-paper ring-1 ring-inset ring-hair";
const label = "text-[10px] font-bold uppercase tracking-[0.14em] text-stone";

export function FounderLed() {
  const rows = [
    { c: "Meta prospecting", s: "Scaling", k: "bg-[#2f9e5b]" },
    { c: "Google Search + PMax", s: "Testing", k: "bg-[#e0a526]" },
    { c: "LinkedIn ABM", s: "Live", k: "bg-[#2f9e5b]" },
  ];
  return (
    <div className={`${tray} p-4`}>
      <p className={label}>Your account</p>
      <div className="mt-2.5 space-y-1.5">
        {rows.map((r) => (
          <div key={r.c} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-[0_1px_2px_rgba(43,36,35,0.06)] ring-1 ring-hair">
            <span className="flex items-center gap-2.5 text-[12.5px] text-coal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/founder-2026b.jpg" alt="" className="h-6 w-6 rounded-full object-cover object-[center_32%]" />
              {r.c}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-stone">
              <span className={`h-1.5 w-1.5 rounded-full ${r.k}`} />
              {r.s}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MeetFounders() {
  return (
    <div className={`${tray} p-3`}>
      <div className="grid h-[128px] grid-cols-[1.5fr_1fr] gap-2">
        <div className="relative overflow-hidden rounded-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/founder-2026b.jpg" alt="BrandAlly founder on a kickoff call" className="h-full w-full object-cover object-[center_35%]" />
          <span className="absolute bottom-1.5 left-1.5 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white">Founder</span>
        </div>
        <div className="relative grid place-items-center rounded-lg bg-coal">
          <svg viewBox="0 0 24 24" className="h-9 w-9 text-white/35" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
          </svg>
          <span className="absolute bottom-1.5 left-1.5 rounded bg-white/15 px-1.5 py-0.5 text-[10px] text-white">You</span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between px-1">
        <span className="flex items-center gap-2 text-[11.5px] text-coal">
          <span className="h-2 w-2 animate-pulse rounded-full bg-rust" />
          Kickoff call, 30 min
        </span>
        <span className="rounded-full bg-rust px-3 py-1 text-[10.5px] font-bold text-white">Live</span>
      </div>
    </div>
  );
}

export function InHouseCreative() {
  const imgs = ["/images/d2c-ads/ad-05.jpg", "/images/d2c-ads/ad-02.jpg", "/images/d2c-ads/ad-07.jpg"];
  return (
    <div className={tray}>
      {imgs.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="absolute top-5 h-[140px] w-[108px] rounded-lg object-cover shadow-[0_12px_24px_-10px_rgba(43,36,35,0.45)] ring-4 ring-white transition-transform duration-500 group-hover:rotate-0"
          style={{ left: `calc(50% - 54px + ${(i - 1) * 92}px)`, transform: `rotate(${(i - 1) * 6}deg)`, zIndex: i === 1 ? 2 : 1 }}
        />
      ))}
    </div>
  );
}

export function MonthToMonth() {
  return (
    <div className={`${tray} p-4`}>
      <p className={label}>Agreement</p>
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between rounded-lg bg-white px-3.5 py-3 ring-1 ring-coal">
          <span className="text-[13px] font-bold text-coal">Month-to-month</span>
          <span className="relative h-5 w-9 rounded-full bg-rust"><span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white" /></span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/60 px-3.5 py-3 ring-1 ring-hair">
          <span className="text-[13px] text-stone/70 line-through">12-month lock-in</span>
          <span className="relative h-5 w-9 rounded-full bg-hair"><span className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white" /></span>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-stone">30 days notice. No exit fees.</p>
    </div>
  );
}

export function DirectChat() {
  return (
    <div className={`${tray} p-4`}>
      <p className={label}># client-growth</p>
      <div className="mt-3 space-y-2 text-[12px] leading-snug">
        <div className="w-[80%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-coal ring-1 ring-hair">
          Cost per sale jumped today?
        </div>
        <div className="ml-auto w-[88%] rounded-xl rounded-tr-sm bg-coal px-3 py-2 text-white">
          Paused ad set 3, moved $200 to the winner. Back under target by tonight.
        </div>
        <p className="text-right text-[10.5px] text-stone">Founder replied in 6 min</p>
      </div>
    </div>
  );
}

export function ProfitBars() {
  return (
    <div className={`${tray} p-4`}>
      <p className={label}>Sports games brand · cost per customer</p>
      <div className="absolute inset-x-4 bottom-4 flex h-[118px] items-end gap-4">
        <div className="flex flex-1 flex-col items-center">
          <p className="text-[13px] text-stone">$65</p>
          <div className="mt-1.5 h-[72px] w-full rounded-md bg-hair" />
          <p className="mt-1.5 text-[10.5px] text-stone">Before</p>
        </div>
        <div className="flex flex-1 flex-col items-center">
          <p className="font-display text-[22px] leading-none text-rust">$25</p>
          <div className="mt-1.5 h-[28px] w-full rounded-md bg-rust" />
          <p className="mt-1.5 text-[10.5px] text-coal">After 2 months</p>
        </div>
      </div>
    </div>
  );
}
