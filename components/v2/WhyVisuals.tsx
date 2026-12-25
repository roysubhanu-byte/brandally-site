// Small illustrated UIs for the "Why BrandAlly" cards. Illustrative, not client data,
// except the $65 -> $25 bar which is the sports games case study.

const box = "mt-5 h-[150px] overflow-hidden rounded-lg";

export function FounderLed() {
  const rows = [
    { c: "Meta · Prospecting CBO", o: "S", s: "Scaling", k: "text-[#9be39b]" },
    { c: "Google · PMax + Search", o: "S", s: "Testing", k: "text-[#ffd479]" },
    { c: "LinkedIn · ABM accounts", o: "S", s: "Live", k: "text-[#9be39b]" },
  ];
  return (
    <div className={`${box} bg-white/[0.06] p-3`}>
      <p className="text-[9px] uppercase tracking-wider text-white/45">Your account · who runs what</p>
      <div className="mt-2 space-y-1.5">
        {rows.map((r) => (
          <div key={r.c} className="flex items-center justify-between rounded-md bg-white/[0.07] px-2.5 py-2 text-[10.5px]">
            <span className="flex items-center gap-2 text-white/90">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-rust text-[9px] font-bold text-white">{r.o}</span>
              {r.c}
            </span>
            <span className={`text-[9.5px] ${r.k}`}>● {r.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MeetFounders() {
  return (
    <div className={`${box} bg-coal p-2`}>
      <div className="grid h-[112px] grid-cols-[1.6fr_1fr] gap-1.5">
        <div className="relative overflow-hidden rounded-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/subhanu.jpg" alt="BrandAlly founder" className="h-full w-full object-cover object-top" />
          <span className="absolute bottom-1 left-1 rounded bg-black/50 px-1 text-[8px] text-white">BrandAlly founder</span>
        </div>
        <div className="relative grid place-items-center rounded-md bg-gradient-to-br from-[#e9e4df] to-[#cfc6bf]">
          <span className="font-display text-3xl text-coal/70">Y</span>
          <span className="absolute bottom-1 left-1 rounded bg-black/40 px-1 text-[8px] text-white">You</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between px-1 text-[9.5px] text-white/70">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rust" />Kickoff call · 30 min</span>
        <span className="flex gap-1">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/15">🎙</span>
          <span className="grid h-5 w-5 place-items-center rounded-full bg-rust">✕</span>
        </span>
      </div>
    </div>
  );
}

export function InHouseCreative() {
  const imgs = ["/images/d2c-ads/ad-05.jpg", "/images/d2c-ads/ad-02.jpg", "/images/d2c-ads/ad-07.png"];
  return (
    <div className={`${box} relative bg-white/[0.06]`}>
      {imgs.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="absolute top-4 h-[118px] w-[94px] rounded-md object-cover shadow-xl ring-2 ring-white/80 transition-transform duration-500 group-hover:rotate-0"
          style={{ left: `${14 + i * 30}%`, transform: `rotate(${(i - 1) * 7}deg)`, zIndex: i === 1 ? 2 : 1 }}
        />
      ))}
      <span className="absolute bottom-2 right-2 z-10 rounded-full bg-rust px-2 py-0.5 text-[9px] font-bold text-white">Real ads, logos hidden</span>
    </div>
  );
}

export function MonthToMonth() {
  return (
    <div className={`${box} bg-paper p-3`}>
      <p className="text-[9px] uppercase tracking-wider text-stone">Agreement</p>
      <div className="mt-2 space-y-2">
        <div className="flex items-center justify-between rounded-md border border-coal bg-white px-3 py-2.5">
          <span className="text-[11px] font-bold text-coal">Month-to-month</span>
          <span className="relative h-4 w-8 rounded-full bg-rust"><span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" /></span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-hair bg-white/60 px-3 py-2.5 opacity-60">
          <span className="text-[11px] text-stone line-through">12-month lock-in</span>
          <span className="relative h-4 w-8 rounded-full bg-hair"><span className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white" /></span>
        </div>
        <p className="text-center text-[9.5px] text-stone">Cancel with 30 days notice. No exit fees.</p>
      </div>
    </div>
  );
}

export function DirectChat() {
  return (
    <div className={`${box} bg-white/[0.06] p-3`}>
      <div className="flex items-center gap-1.5 text-[9px] text-white/50"><span className="font-bold text-white/80"># client-growth</span> · Slack</div>
      <div className="mt-2 space-y-1.5 text-[10px] leading-snug">
        <div className="w-[82%] rounded-lg rounded-tl-none bg-white/10 px-2.5 py-1.5 text-white/85">
          <b className="text-white">You</b> Cost per sale jumped today?
        </div>
        <div className="ml-auto w-[88%] rounded-lg rounded-tr-none bg-rust px-2.5 py-1.5 text-white">
          <b>BrandAlly</b> Paused ad set 3, moved $200 to the winner. Back under target by tonight.
        </div>
        <p className="text-right text-[8.5px] text-white/40">Replied in 6 min</p>
      </div>
    </div>
  );
}

export function ProfitBars() {
  return (
    <div className={`${box} bg-paper p-3`}>
      <p className="text-[9px] uppercase tracking-wider text-stone">Cost per new customer · sports games brand</p>
      <div className="mt-4 flex h-[96px] items-end justify-center gap-8">
        <div className="text-center">
          <p className="text-[11px] text-stone">$65</p>
          <div className="mx-auto mt-1 h-[56px] w-12 rounded-t bg-hair" />
          <p className="mt-1 text-[9px] text-stone">Before</p>
        </div>
        <div className="text-center">
          <p className="font-display text-lg leading-none text-rust">$25</p>
          <div className="mx-auto mt-1 h-[22px] w-12 rounded-t bg-rust" />
          <p className="mt-1 text-[9px] text-coal">First 2 months</p>
        </div>
      </div>
    </div>
  );
}
