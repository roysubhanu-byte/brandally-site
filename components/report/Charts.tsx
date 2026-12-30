import type { ReactNode } from "react";
import type { ReportTable } from "@/lib/dogReport";
import type { Bar, ServiceCard } from "@/lib/dogReportCharts";
import { cx } from "@/components/v2/ui";

// Server-rendered HTML/CSS charts. Labels and values are real text, bars start at zero,
// and nothing is hidden or animated before load.

const width = (value: number, max: number) => ({ width: `${(value / max) * 100}%` });

export function ChartFigure({ id, title, source, className, children }: { id: string; title: string; source: string; className?: string; children: ReactNode }) {
  return (
    <figure aria-labelledby={`${id}-title`} className={cx("rounded-2xl bg-white p-5 ring-1 ring-hair sm:p-7", className)}>
      <figcaption id={`${id}-title`} className="font-display text-[1.35rem] leading-snug text-coal">
        {title}
      </figcaption>
      <div className="mt-6">{children}</div>
      <p className="mt-6 border-t border-hair pt-3 text-[12.5px] text-stone">Source: {source}</p>
    </figure>
  );
}

const describe = (bars: Bar[]) => bars.map((b) => `${b.label}${b.note ? `, ${b.note.replace(/[()]/g, "")}` : ""}: ${b.display}`).join("; ");

export function BarList({ bars, max, compact }: { bars: Bar[]; max: number; compact?: boolean }) {
  return (
    <div role="img" aria-label={`Bar chart. ${describe(bars)}.`} className={compact ? "space-y-2.5" : "space-y-4"}>
      {bars.map((b) => (
        <div key={b.label}>
          <div className="flex items-baseline justify-between gap-4">
            <p className={cx("leading-snug text-coal", compact ? "text-[13.5px]" : "text-[15px]")}>
              {b.label} {b.note && <span className="text-stone">{b.note}</span>}
            </p>
            <p className={cx("shrink-0 font-bold tabular-nums text-coal", compact ? "text-[13.5px]" : "text-[15px]")}>{b.display}</p>
          </div>
          <div className={cx("mt-1.5 rounded-r bg-paper-2", compact ? "h-2" : "h-3")}>
            <div className={cx("h-full rounded-r", b.muted ? "bg-stone" : "bg-rust")} style={width(b.value, max)} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function GroupedBars({ groups, series, max }: { groups: { label: string; values: number[] }[]; series: readonly string[]; max: number }) {
  const alt = groups.map((g) => `${g.label}: ${series.map((s, i) => `${s} ${g.values[i]}`).join(", ")}`).join("; ");
  const tone = ["bg-rust", "bg-stone"];
  return (
    <div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-coal">
        {series.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span aria-hidden="true" className={cx("h-3 w-3 rounded-sm", tone[i])} />
            {s}
          </li>
        ))}
      </ul>
      <div role="img" aria-label={`Grouped bar chart. ${alt}.`} className="mt-5 space-y-6">
        {groups.map((g) => (
          <div key={g.label} className="grid gap-2 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-center sm:gap-4">
            <p className="text-[15px] leading-snug text-coal">{g.label}</p>
            <div className="space-y-1">
              {g.values.map((v, i) => (
                <div key={series[i]} className="flex items-center gap-2.5 pr-14">
                  <div className={cx("h-5 rounded-r", tone[i])} style={width(v, max)} />
                  <span className="-mr-14 w-12 shrink-0 text-[14px] font-bold tabular-nums text-coal">{v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// One card per service. Each card is a real table, so every value stays readable to crawlers and screen readers.
export function ServiceCards({ cards, max }: { cards: ServiceCard[]; max: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map((c) => (
        <div key={c.service} className="rounded-2xl bg-white p-5 ring-1 ring-hair sm:p-6">
          <table className="w-full border-collapse text-left">
            <caption className="mb-4 text-left">
              <span className="font-display text-[1.5rem] leading-none text-coal">{c.service}</span>{" "}
              <span className="text-[13px] text-stone">({c.base})</span>
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Theme</th>
                <th scope="col">Share of reviews</th>
              </tr>
            </thead>
            <tbody>
              {c.bars.map((b) => (
                <BarRow key={b.label} b={b} max={max} />
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

function BarRow({ b, max, large }: { b: Bar; max: number; large?: boolean }) {
  const size = large ? "text-[15px]" : "text-[14.5px]";
  return (
    <>
      <tr>
        <th scope="row" className={cx("pr-4 text-left align-bottom font-normal leading-snug text-coal", size)}>
          {b.label}
        </th>
        <td className={cx("w-14 text-right align-bottom font-bold tabular-nums text-coal", size)}>{b.display}</td>
      </tr>
      <tr aria-hidden="true">
        <td colSpan={2} className={cx("pt-1.5", large ? "pb-4" : "pb-3.5")}>
          <div className={cx("rounded-r bg-paper-2", large ? "h-3" : "h-2")}>
            <div className="h-full rounded-r bg-rust" style={width(b.value, max)} />
          </div>
        </td>
      </tr>
    </>
  );
}

// Chart and table in one: a real table whose rows carry the bars.
export function BarTable({ head, bars, max }: { head: string[]; bars: Bar[]; max: number }) {
  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="text-[12.5px] text-stone">
          <th scope="col" className="pb-4 pr-4 text-left align-bottom font-normal">{head[0]}</th>
          <th scope="col" className="w-32 pb-4 text-right align-bottom font-normal leading-snug sm:w-56">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {bars.map((b) => (
          <BarRow key={b.label} b={b} max={max} large />
        ))}
      </tbody>
    </table>
  );
}

export function Panels({ panels, max }: { panels: { label: string; bars: Bar[] }[]; max: number }) {
  return (
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {panels.map((p) => (
        <div key={p.label}>
          <p className="mb-3 text-[15px] font-bold text-coal">{p.label}</p>
          <BarList bars={p.bars} max={max} compact />
        </div>
      ))}
    </div>
  );
}

type PriceRow = { label: string; median: number; low: number; high: number; display: string; range: string };

export function PriceBars({ rows, max, ticks }: { rows: PriceRow[]; max: number; ticks: number[] }) {
  const at = (v: number) => `${(v / max) * 100}%`;
  return (
    <div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-coal">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-5 rounded-r-sm bg-rust" />
          Median price
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="relative h-3 w-6 border-x-2 border-coal before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-coal" />
          Middle half of businesses
        </li>
      </ul>
      <div role="img" aria-label={`Bar chart with ranges. ${rows.map((r) => `${r.label}: median ${r.display}, middle half ${r.range}`).join("; ")}.`} className="mt-6 space-y-5">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <p className="text-[15px] leading-snug text-coal">{r.label}</p>
              <p className="text-[14px] tabular-nums text-stone">
                <span className="text-[15px] font-bold text-coal">{r.display}</span> ({r.range})
              </p>
            </div>
            <div className="relative mt-1.5 h-4 rounded-r bg-paper-2">
              <div className="h-full rounded-r bg-rust" style={{ width: at(r.median) }} />
              <div className="absolute inset-y-0 border-x-2 border-coal" style={{ left: at(r.low), width: `${((r.high - r.low) / max) * 100}%` }}>
                <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-coal" />
              </div>
            </div>
          </div>
        ))}
        <div className="relative h-4 text-[12px] tabular-nums text-stone">
          {ticks.map((t, i) => (
            <span key={t} className={cx("absolute", i === ticks.length - 1 ? "-translate-x-full" : i > 0 && "-translate-x-1/2")} style={{ left: at(t) }}>
              ${t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Wide tables scroll inside their own container, never the page.
export function DataTable({ table, label }: { table: ReportTable; label: string }) {
  const wide = table.head.length > 3;
  return (
    <div tabIndex={0} role="region" aria-label={label} className="overflow-x-auto rounded-2xl bg-white ring-1 ring-hair">
      <table className={cx("w-full border-collapse text-left text-[14.5px]", wide ? "min-w-[600px]" : "max-sm:[&_td]:px-3 max-sm:[&_th]:px-3")}>
        <thead className="border-b-2 border-coal">
          <tr>
            {table.head.map((h, i) => (
              <th key={h} scope="col" className={cx("px-4 py-3.5 align-bottom text-[13px] font-bold leading-snug text-coal sm:px-5", i > 0 && "text-right")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]} className="border-b border-hair last:border-0">
              <th scope="row" className="px-4 py-3.5 text-left font-normal leading-snug text-coal sm:px-5">{r[0]}</th>
              {r.slice(1).map((c, i) => (
                <td key={i} className="px-4 py-3.5 text-right tabular-nums text-coal/85 sm:px-5">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
