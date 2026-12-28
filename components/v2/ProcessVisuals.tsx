// Illustrated mini-UIs for the 3 process steps (our own content, not client data).
// Engagement flow v4 (29 Dec 2026): 4-week sprint Gantt, day-one team tree, cadence columns.

const frame = "relative flex h-[190px] items-center justify-center rounded-lg p-3";
const card =
  "flex h-full w-full flex-col rounded-lg border border-hair bg-white px-2 pb-2.5 pt-2.5 shadow-[0_10px_25px_-15px_rgba(43,36,35,0.5)] lg:w-[92%] lg:px-3";
const head = "flex shrink-0 items-center justify-between border-b border-hair pb-1.5";
const headLabel = "text-[8.5px] font-bold uppercase tracking-[0.14em] text-stone";
const headPill = "rounded-full bg-paper-2 px-1.5 py-px text-[8px] font-bold text-coal";

// Card 1: 4-week stepped sprint timeline (Gantt).
export function AuditVisual() {
  const rows = [
    { label: "Tracking & setup", start: 1, span: 2, tone: "coal" },
    { label: "Creative & pages", start: 2, span: 2, tone: "light" },
    { label: "Campaigns live", start: 3, span: 2, tone: "light" },
    { label: "Data & lift", start: 4, span: 1, tone: "rust" },
  ] as const;
  const barTone = {
    coal: "bg-coal text-white",
    light: "border border-hair bg-paper text-coal",
    rust: "bg-rust text-white",
  };
  return (
    <div className={`${frame} bg-[radial-gradient(circle_at_30%_20%,#fff_0%,#f3efeb_70%)]`}>
      <div className={card}>
        <div className={head}>
          <p className={headLabel}>First 4 weeks</p>
          <span className={headPill}>Action plan</span>
        </div>
        <div className="relative mt-1.5 flex flex-1 flex-col">
          {/* dashed week dividers behind everything */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-4" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={i < 3 ? "border-r border-dashed border-hair" : ""} />
            ))}
          </div>
          <div className="relative grid shrink-0 grid-cols-4 pb-1">
            {["W1", "W2", "W3", "W4"].map((w) => (
              <span key={w} className="text-center text-[8px] font-bold tabular-nums tracking-[0.08em] text-stone">
                {w}
              </span>
            ))}
          </div>
          <div className="relative flex flex-1 flex-col justify-between gap-[4px]">
            {rows.map((r) => (
              <div key={r.label} className="grid flex-1 grid-cols-4">
                <div
                  className={`mx-[2px] flex items-center gap-1 rounded-[5px] px-1 text-[7.5px] font-medium leading-none lg:gap-1.5 lg:px-1.5 lg:text-[9px] ${barTone[r.tone]}`}
                  style={{ gridColumn: `${r.start} / span ${r.span}` }}
                >
                  {r.tone === "coal" && <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-rust" aria-hidden />}
                  <span className="whitespace-nowrap">{r.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Card 2: branching tree, one account splitting into 4 specialists.
export function OnboardVisual() {
  const team = [
    { t: "Media buyer", s: "Ads & bids", accent: "bg-rust" },
    { t: "Designer", s: "Creative", accent: "bg-coal" },
    { t: "Page dev", s: "Pages", accent: "bg-coal" },
    { t: "Tracking", s: "CRM & data", accent: "bg-rust" },
  ];
  return (
    <div className={`${frame} bg-[radial-gradient(circle_at_50%_80%,#fde9e8_0%,#f6f3f0_65%)]`}>
      <div className={card}>
        <div className={head}>
          <p className={headLabel}>Day one team</p>
          <span className={headPill}>In-house</span>
        </div>
        <div className="flex flex-1 flex-col items-center pt-2">
          <div className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-coal px-3 py-[5px] text-[10px] font-medium leading-none text-white shadow-[0_6px_14px_-8px_rgba(43,36,35,0.7)]">
            <span className="relative flex h-[6px] w-[6px]">
              <span className="absolute inset-0 rounded-full bg-rust" />
            </span>
            Your account
          </div>
          <div className="relative -mt-px h-[30px] w-full" aria-hidden>
            <svg className="block h-full w-full" viewBox="0 0 100 30" preserveAspectRatio="none">
              <path d="M50 0 V11" fill="none" stroke="#b9b1ab" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <path d="M12.5 30 V11 H87.5 V30" fill="none" stroke="#b9b1ab" strokeWidth="1.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <path d="M37.5 11 V30 M62.5 11 V30" fill="none" stroke="#b9b1ab" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="absolute left-1/2 top-[11px] h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rust ring-2 ring-white" />
          </div>
          <div className="grid w-full flex-1 grid-cols-4">
            {team.map((m) => (
              <div key={m.t} className="px-[2.5px]">
                <div className="flex h-full flex-col items-center rounded-md border border-hair bg-paper text-center">
                  <span className={`h-[3px] w-full shrink-0 ${m.accent}`} aria-hidden />
                  <div className="flex flex-1 flex-col items-center justify-center px-0 py-1">
                    <p className="text-[8px] font-semibold leading-tight text-coal lg:text-[9.5px]">{m.t}</p>
                    <p className="mt-[3px] text-[7.5px] leading-tight text-stone lg:text-[8.5px]">{m.s}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Card 3: daily, weekly, monthly cadence as 3 side-by-side columns.
export function ReportVisual() {
  return (
    <div className={`${frame} overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#f5f2ef_100%)]`}>
      <div className={card}>
        <div className={head}>
          <p className={headLabel}>Operating rhythm</p>
          <span className={headPill}>Ongoing</span>
        </div>
        <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">
          {/* Daily */}
          <div className="flex flex-col rounded-md bg-coal px-1.5 pb-2 pt-1.5 lg:px-2 text-white">
            <span className="self-start rounded-full bg-rust px-1 py-[2px] text-[6.5px] font-bold leading-none tracking-[0.08em] lg:px-1.5 lg:text-[7.5px] lg:tracking-[0.1em]">
              DAILY
            </span>
            <div className="flex flex-1 items-center" aria-hidden>
              <div className="flex w-full items-end justify-between px-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="flex flex-col items-center gap-[3px]">
                    <span className={`h-[6px] w-[6px] rounded-full ${i === 4 ? "bg-rust" : "bg-white/80"}`} />
                    <span className="text-[6.5px] leading-none text-white/55">{["M", "T", "W", "T", "F"][i]}</span>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[8.5px] font-semibold leading-tight lg:text-[9.5px]">Spend &amp; bids</p>
              <p className="mt-[2px] text-[8.5px] leading-tight text-white/65">Lead quality</p>
            </div>
          </div>
          {/* Weekly */}
          <div className="flex flex-col rounded-md border border-hair bg-white px-1.5 pb-2 pt-1.5 lg:px-2">
            <span className="self-start rounded-full bg-paper-2 px-1 py-[2px] text-[6.5px] font-bold leading-none tracking-[0.08em] lg:px-1.5 lg:text-[7.5px] lg:tracking-[0.1em] text-rust">
              WEEKLY
            </span>
            <div className="flex flex-1 items-center" aria-hidden>
              <div className="flex w-full flex-col gap-[3px]">
                {[100, 78, 90, 62].map((w, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <span
                      className={`grid h-[7px] w-[7px] shrink-0 place-items-center rounded-[2px] ${
                        i < 3 ? "bg-rust" : "border border-hair bg-paper"
                      }`}
                    >
                      {i < 3 && (
                        <svg viewBox="0 0 8 8" className="h-[5px] w-[5px]">
                          <path
                            d="M1.5 4.2 L3.3 6 L6.5 2.2"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                    <span className="h-[3px] rounded-full bg-paper-2" style={{ width: `${w}%` }} />
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[8.5px] font-semibold leading-tight text-coal lg:text-[9.5px]">Action items</p>
              <p className="mt-[2px] text-[8.5px] leading-tight text-stone">New tests</p>
            </div>
          </div>
          {/* Monthly */}
          <div className="flex flex-col rounded-md border border-hair bg-white px-1.5 pb-2 pt-1.5 lg:px-2">
            <span className="self-start rounded-full bg-paper-2 px-1 py-[2px] text-[6.5px] font-bold leading-none tracking-[0.08em] lg:px-1.5 lg:text-[7.5px] lg:tracking-[0.1em] text-rust">
              MONTHLY
            </span>
            <div className="flex flex-1 items-center" aria-hidden>
              <svg viewBox="0 0 48 26" className="h-[26px] w-[48px]">
                <rect x="1" y="16" width="11" height="10" rx="2" fill="#e6e2de" />
                <rect x="18.5" y="9" width="11" height="17" rx="2" fill="#2b2423" />
                <rect x="36" y="1" width="11" height="25" rx="2" fill="#dc4441" />
              </svg>
            </div>
            <div>
              <p className="text-[8.5px] font-semibold leading-tight text-coal lg:text-[9.5px]">Profit review</p>
              <p className="mt-[2px] text-[8.5px] leading-tight text-stone">Scale plan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
