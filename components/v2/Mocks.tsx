// Illustrative format previews (not client data). Used where we show
// ad formats rather than a specific client's ad.

function Frame({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`absolute inset-0 flex flex-col justify-center gap-2 p-4 ${dark ? "bg-coal text-white" : "bg-paper-2"}`}>
      {children}
    </div>
  );
}

export function SearchAdMock({ query, url, h1, d }: { query: string; url: string; h1: string; d: string }) {
  return (
    <Frame>
      <div className="rounded-full bg-white px-3 py-2 text-[11px] text-stone shadow-sm">{query}</div>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <p className="text-[10px] text-coal"><b>Sponsored</b> · {url}</p>
        <p className="mt-1 text-[13px] leading-snug text-[#1a0dab]">{h1}</p>
        <p className="mt-1 text-[10.5px] leading-snug text-stone">{d}</p>
      </div>
    </Frame>
  );
}

export function MapsMock() {
  return (
    <Frame>
      <div className="relative h-28 overflow-hidden rounded-lg bg-[#e8efe6]">
        <div className="absolute inset-0 [background-image:linear-gradient(90deg,#fff_2px,transparent_2px),linear-gradient(#fff_2px,transparent_2px)] [background-size:34px_30px] opacity-80" />
        <span className="absolute left-[45%] top-[35%] h-4 w-4 rounded-full border-2 border-white bg-rust shadow" />
      </div>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <p className="text-[10px] text-coal"><b>Ad</b> · Open now</p>
        <p className="mt-1 text-[13px] text-coal">Your business, top of the map</p>
        <p className="text-[10.5px] text-stone">Call · Directions · Book</p>
      </div>
    </Frame>
  );
}

export function LandingMock({ title, cta }: { title: string; cta: string }) {
  return (
    <Frame>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <div className="h-2 w-10 rounded bg-hair" />
        <p className="mt-3 font-display text-[17px] leading-tight text-coal">{title}</p>
        <div className="mt-2 h-1.5 w-full rounded bg-hair" />
        <div className="mt-1 h-1.5 w-3/4 rounded bg-hair" />
        <div className="mt-3 rounded bg-rust py-1.5 text-center text-[10px] font-bold uppercase text-white">{cta}</div>
        <div className="mt-3 grid grid-cols-3 gap-1">
          <div className="h-8 rounded bg-paper-2" /><div className="h-8 rounded bg-paper-2" /><div className="h-8 rounded bg-paper-2" />
        </div>
      </div>
    </Frame>
  );
}

export function CallTrackMock() {
  const rows = [
    ["Search · city + service", "Call · 4m 12s", "Booked"],
    ["Maps · near me", "Form", "Booked"],
    ["Meta · local offer", "Call · 0m 38s", "No"],
  ];
  return (
    <Frame dark>
      <p className="text-[10px] uppercase tracking-wider text-white/50">Calls and forms by source</p>
      {rows.map((r) => (
        <div key={r[0]} className="rounded-md bg-white/10 p-2 text-[10.5px]">
          <p>{r[0]}</p>
          <p className="flex justify-between text-white/60"><span>{r[1]}</span><span className={r[2] === "Booked" ? "text-[#9be39b]" : ""}>{r[2]}</span></p>
        </div>
      ))}
    </Frame>
  );
}

export function LinkedInMock() {
  return (
    <Frame>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-full bg-coal" />
          <div>
            <p className="text-[10.5px] text-coal">Founder, B2B company</p>
            <p className="text-[9px] text-stone">Promoted</p>
          </div>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-coal">The 5 questions our buyers ask before they book a demo. Free guide below.</p>
        <div className="mt-2 grid aspect-[4/3] place-items-center rounded bg-coal font-display text-[15px] text-white">Buyer&apos;s guide · 12 pages</div>
        <div className="mt-2 rounded border border-[#0a66c2] py-1 text-center text-[10px] text-[#0a66c2]">Download</div>
      </div>
    </Frame>
  );
}

export function CrmMock() {
  const stages = ["Demo request", "MQL", "SQL", "Opportunity", "Closed-won"];
  return (
    <Frame dark>
      <p className="text-[10px] uppercase tracking-wider text-white/50">Lifecycle stage, by ad source</p>
      {stages.map((s, i) => (
        <div key={s} className="flex items-center gap-2 text-[10.5px]">
          <span className="w-20 shrink-0 text-white/70">{s}</span>
          <span className="h-2 rounded bg-rust" style={{ width: `${90 - i * 16}%` }} />
        </div>
      ))}
      <p className="mt-1 text-[10px] text-white/50">Synced back to Google and LinkedIn as offline conversions</p>
    </Frame>
  );
}
