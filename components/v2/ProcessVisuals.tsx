// Illustrated mini-UIs for the 3 process steps (our own content, not client data).

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
      <path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6a4.8 4.8 0 0 1-2.1 3.2v2.6h3.4c2-1.8 3.1-4.5 3.1-7.6z" />
      <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10 10 0 0 0 12 22z" />
      <path fill="#FBBC05" d="M6.2 13.6a6 6 0 0 1 0-3.8V7.1H2.7a10 10 0 0 0 0 8.9l3.5-2.4z" />
      <path fill="#EA4335" d="M12 6c1.5 0 2.9.5 4 1.5l3-3A10 10 0 0 0 2.7 7.1l3.5 2.7C7 7.8 9.3 6 12 6z" />
    </svg>
  );
}
function MetaMark() {
  return (
    <svg viewBox="0 0 36 18" className="h-3 w-6" aria-hidden>
      <path fill="none" stroke="#0866FF" strokeWidth="3.2" strokeLinecap="round" d="M3 13c2-8 6-10 9-6s6 9 9 9 5-4 3-9-7-4-11 2-6 8-9 6-3-6-1-8" />
    </svg>
  );
}

export function AuditVisual() {
  const rows = [
    { t: "Conversion tracking gaps", s: "High", c: "bg-[#fde2e1] text-rust" },
    { t: "Spend on zero-sale ad sets", s: "High", c: "bg-[#fde2e1] text-rust" },
    { t: "Paying for your own brand name", s: "Med", c: "bg-[#fff1d6] text-[#b26b00]" },
    { t: "Ad says one thing, page another", s: "Med", c: "bg-[#fff1d6] text-[#b26b00]" },
  ];
  return (
    <div className="relative h-[190px] rounded-lg bg-[radial-gradient(circle_at_30%_20%,#fff_0%,#f3efeb_70%)] p-4">
      <div className="relative mx-auto w-[88%] rounded-lg border border-hair bg-white p-3 shadow-[0_10px_25px_-15px_rgba(43,36,35,0.5)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-coal">Account audit</p>
            <p className="text-[9px] text-stone">Google Ads · Meta Ads</p>
          </div>
          <div className="flex items-center gap-1"><GoogleMark /><MetaMark /></div>
        </div>
        <ul className="mt-2 space-y-1">
          {rows.map((r) => (
            <li key={r.t} className="flex items-center justify-between rounded bg-paper px-2 py-1 text-[9.5px] text-coal">
              <span><span className="mr-1 text-rust">×</span>{r.t}</span>
              <span className={`rounded px-1.5 py-px text-[8px] font-bold ${r.c}`}>{r.s}</span>
            </li>
          ))}
        </ul>
        <span className="absolute -top-3 right-3 rounded-full bg-rust px-2.5 py-1 text-[9px] font-bold text-white shadow">Free audit</span>
      </div>
      <span className="animate-float absolute bottom-3 right-2 flex items-center gap-1.5 rounded-md bg-coal px-2.5 py-1.5 text-[9.5px] text-white shadow-lg">
        <span className="h-1.5 w-1.5 rounded-full bg-rust" /> 7 leaks found
      </span>
    </div>
  );
}

export function OnboardVisual() {
  const tools = [
    { n: "Slack", c: "#4A154B" },
    { n: "Drive", c: "#1FA463" },
    { n: "Shopify", c: "#5E8E3E" },
    { n: "HubSpot", c: "#FF7A59" },
  ];
  const team = ["BrandAlly"];
  return (
    <div className="relative h-[190px] rounded-lg bg-[radial-gradient(circle_at_50%_80%,#fde9e8_0%,#f6f3f0_65%)] p-3">
      <div className="flex justify-center gap-1.5">
        {tools.map((t) => (
          <span key={t.n} className="flex items-center gap-1 rounded-full border border-hair bg-white px-2 py-0.5 text-[9px] text-coal">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.c }} /> {t.n}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 300 50" className="mx-auto mt-0.5 h-9 w-full" aria-hidden>
        {[45, 115, 185, 255].map((x) => (
          <path key={x} d={`M${x} 0 C ${x} 28, 150 20, 150 46`} fill="none" stroke="#e8b4b2" strokeWidth="1.2" />
        ))}
      </svg>
      <div className="mx-auto -mt-1 w-fit rounded-full bg-rust px-3 py-1 text-[9px] font-bold text-white shadow">Day 1: access + kickoff</div>
      <div className="mx-auto mt-2 w-[86%] rounded-md border border-hair bg-white px-2.5 py-1.5 text-[9.5px] text-stone">
        <span className="mr-1 text-rust">✓</span>Targets agreed: cost per new customer, booked calls
      </div>
      <div className="mt-2 flex items-center justify-center gap-3">
        {team.map((p) => (
          <span key={p} className="flex items-center gap-1 text-[9.5px] text-coal">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-coal text-[8px] text-white">{p[0]}</span>
            {p}
          </span>
        ))}
      </div>
      <span className="absolute bottom-2 left-1/2 h-8 w-8 -translate-x-1/2">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-rust/40" />
      </span>
    </div>
  );
}

export function ReportVisual() {
  return (
    <div className="relative h-[190px] overflow-hidden rounded-lg bg-[linear-gradient(180deg,#fff_0%,#f5f2ef_100%)] p-3">
      <svg viewBox="0 0 300 150" className="h-full w-full" aria-hidden>
        {[30, 60, 90, 120].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#e6e2de" strokeDasharray="4 4" />
        ))}
        <path className="animate-draw" d="M0 118 C 30 110, 45 95, 70 100 S 110 70, 135 78 S 175 50, 200 60 S 250 30, 300 14" fill="none" stroke="#dc4441" strokeWidth="2.5" />
        <path className="animate-draw" d="M0 132 C 30 130, 50 124, 80 126 S 120 104, 150 110 S 200 86, 230 90 S 270 70, 300 62" fill="none" stroke="#3b82c4" strokeWidth="2.5" style={{ animationDelay: ".4s" }} />
        <line x1="200" x2="200" y1="20" y2="140" stroke="#2b2423" strokeOpacity=".25" />
        <circle cx="200" cy="60" r="4" fill="#dc4441" />
        <circle cx="200" cy="90" r="4" fill="#3b82c4" />
      </svg>
      <div className="animate-float absolute left-[44%] top-3 rounded-md bg-coal px-2.5 py-1.5 text-[9px] text-white shadow-lg">
        <p className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-rust" />Cost per new customer <b>$25</b></p>
        <p className="mt-0.5 flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-[#3b82c4]" />New customers <b>810</b></p>
      </div>
      <div className="absolute bottom-1.5 left-3 right-3 flex justify-between text-[8px] text-stone">
        <span>Wk 1</span><span>Wk 3</span><span>Wk 5</span><span>Wk 7</span><span>Wk 9</span>
      </div>
    </div>
  );
}
