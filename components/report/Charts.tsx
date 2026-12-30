import type { ReactNode } from "react";
import type { ReportTable } from "@/lib/dogReport";
import type { Bar, ServiceCard } from "@/lib/dogReportCharts";
import { cx } from "@/components/v2/ui";

// Server-rendered charts. Each one is a real HTML table whose rows carry the bars,
// so every value stays readable to crawlers and screen readers. Bars start at zero.

const width = (value: number, max: number) => ({ width: `${(value / max) * 100}%` });

export function ChartFigure({ id, title, source, className, children }: { id: string; title: string; source: string; className?: string; children: ReactNode }) {
  return (
    <figure aria-labelledby={`${id}-title`} className={cx("rounded-xl bg-white p-4 ring-1 ring-hair sm:p-6", className)}>
      <figcaption id={`${id}-title`} className="font-display text-[1.3rem] leading-snug text-coal">
        {title}
      </figcaption>
      <div className="mt-4">{children}</div>
      <SourceLine>{source}</SourceLine>
    </figure>
  );
}

export function SourceLine({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[12.5px] text-stone">Source: {children}</p>;
}

function BarRow({ b, max, compact }: { b: Bar; max: number; compact?: boolean }) {
  const size = compact ? "text-[14px]" : "text-[15px]";
  return (
    <>
      <tr>
        <th scope="row" className={cx("pr-4 text-left align-bottom font-normal leading-snug text-coal", size)}>
          {b.label}
          {b.note && <span className="text-stone"> {b.note}</span>}
        </th>
        <td className={cx("w-16 text-right align-bottom font-bold tabular-nums text-coal", size)}>{b.display}</td>
      </tr>
      <tr aria-hidden="true">
        <td colSpan={2} className={cx("pt-1.5", compact ? "pb-3" : "pb-3.5")}>
          <div className={cx("rounded-r bg-paper-2", compact ? "h-2" : "h-2.5")}>
            <div className={cx("h-full rounded-r", b.muted ? "bg-stone" : "bg-rust")} style={width(b.value, max)} />
          </div>
        </td>
      </tr>
    </>
  );
}

// headHidden keeps the column names for screen readers when the chart title already says them.
export function BarTable({ head, bars, max, headHidden }: { head: string[]; bars: Bar[]; max: number; headHidden?: boolean }) {
  return (
    <table className="w-full border-collapse text-left">
      <thead className={headHidden ? "sr-only" : undefined}>
        <tr className="text-[12.5px] text-stone">
          <th scope="col" className="pb-3 pr-4 text-left align-bottom font-normal">{head[0]}</th>
          <th scope="col" className="w-32 pb-3 text-right align-bottom font-normal leading-snug sm:w-56">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {bars.map((b) => (
          <BarRow key={b.label} b={b} max={max} />
        ))}
      </tbody>
    </table>
  );
}

export function PanelTables({ panels, head, max }: { panels: { label: string; base?: string; bars: Bar[] }[]; head: [string, string]; max: number }) {
  return (
    <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
      {panels.map((p) => (
        <table key={p.label} className="h-fit w-full border-collapse text-left">
          <caption className="mb-3 text-left text-[15px] font-bold text-coal">
            {p.label} {p.base && <span className="text-[13px] font-normal text-stone">({p.base})</span>}
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">{head[0]}</th>
              <th scope="col">{head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {p.bars.map((b) => (
              <BarRow key={b.label} b={b} max={max} compact />
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

export function ServiceTables({ id, title, source, cards, max }: { id: string; title: string; source: string; cards: ServiceCard[]; max: number }) {
  return (
    <ChartFigure id={id} title={title} source={source} className="mt-5">
      <PanelTables panels={cards.map((c) => ({ label: c.service, base: c.base, bars: c.bars }))} head={["Theme", "Share of reviews"]} max={max} />
    </ChartFigure>
  );
}

// Two series side by side. Both columns are the same width, so the bars share one scale.
export function GroupedTable({ groups, series, max }: { groups: { label: string; note: string; values: number[] }[]; series: readonly string[]; max: number }) {
  const tone = ["bg-rust", "bg-stone"];
  return (
    <table className="w-full table-fixed border-collapse text-left">
      <thead>
        <tr className="text-[12.5px] text-stone">
          <th scope="col" className="w-[38%] pb-2 pr-3 text-left align-bottom font-normal">Search</th>
          {series.map((s) => (
            <th key={s} scope="col" className="pb-2 pr-3 text-left align-bottom font-normal leading-snug">{s}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {groups.map((g) => (
          <tr key={g.label} className="border-t border-hair">
            <th scope="row" className="py-3 pr-3 text-left font-normal leading-snug text-coal">
              <span className="block text-[15px]">{g.label}</span>
              <span className="mt-0.5 block text-[12.5px] text-stone">{g.note}</span>
            </th>
            {g.values.map((v, i) => (
              <td key={series[i]} className="py-3 pr-3 align-middle">
                <span className="text-[15px] font-bold tabular-nums text-coal">{v}</span>
                <div aria-hidden="true" className={cx("mt-1 h-2.5 rounded-r", tone[i])} style={width(v, max)} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type PriceRow = { label: string; median: number; low: number; high: number; display: string; range: string };

export function PriceTable({ rows, extra, max, ticks }: { rows: PriceRow[]; extra: { label: string; display: string; range: string }; max: number; ticks: number[] }) {
  const at = (v: number) => `${(v / max) * 100}%`;
  const cells = (r: { label: string; display: string; range: string }) => (
    <>
      <th scope="row" className="pr-3 text-left align-bottom font-normal leading-snug text-coal">{r.label}</th>
      <td className="px-2 text-right align-bottom font-bold tabular-nums text-coal">{r.display}</td>
      <td className="pl-2 text-right align-bottom tabular-nums leading-snug text-stone">{r.range}</td>
    </>
  );
  return (
    <>
      <table className="w-full border-collapse text-left text-[14.5px] sm:text-[15px]">
        <thead>
          <tr className="text-[12.5px] text-stone">
            <th scope="col" className="pb-3 pr-3 text-left align-bottom font-normal">Service</th>
            <th scope="col" className="px-2 pb-3 text-right align-bottom font-normal leading-snug">
              <span aria-hidden="true" className="mr-1.5 inline-block h-2.5 w-4 rounded-r-sm bg-rust" />
              Median price
            </th>
            <th scope="col" className="w-[34%] pb-3 pl-2 text-right align-bottom font-normal leading-snug">
              <span aria-hidden="true" className="relative mr-1.5 inline-block h-2.5 w-5 border-x-2 border-coal before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-coal" />
              Middle half of businesses
            </th>
          </tr>
        </thead>
        {rows.map((r) => (
          <tbody key={r.label}>
            <tr>{cells(r)}</tr>
            <tr aria-hidden="true">
              <td colSpan={3} className="pb-3.5 pt-1.5">
                <div className="relative h-3.5 rounded-r bg-paper-2">
                  <div className="h-full rounded-r bg-rust" style={{ width: at(r.median) }} />
                  <div className="absolute inset-y-0 border-x-2 border-coal" style={{ left: at(r.low), width: at(r.high - r.low) }}>
                    <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-coal" />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        ))}
        <tbody>
          <tr aria-hidden="true">
            <td colSpan={3}>
              <div className="relative h-5 text-[12px] tabular-nums text-stone">
                {ticks.map((t, i) => (
                  <span key={t} className={cx("absolute", i === ticks.length - 1 ? "-translate-x-full" : i > 0 && "-translate-x-1/2")} style={{ left: at(t) }}>
                    ${t}
                  </span>
                ))}
              </div>
            </td>
          </tr>
        </tbody>
        <tbody className="[&_td]:pt-3 [&_th]:pt-3">
          <tr className="border-t border-hair">{cells(extra)}</tr>
        </tbody>
      </table>
      <p className="mt-1.5 text-[12.5px] text-stone">{extra.label} is off this scale, so it has no bar.</p>
    </>
  );
}

// Compact enough to fit a phone without sideways scrolling.
export function DataTable({ table, label, className }: { table: ReportTable; label: string; className?: string }) {
  return (
    <div className={cx("rounded-xl bg-white px-1 ring-1 ring-hair sm:px-2", className)}>
      <table className="w-full border-collapse text-left text-[13.5px] sm:text-[14.5px]">
        <caption className="sr-only">{label}</caption>
        <thead className="border-b border-coal">
          <tr>
            {table.head.map((h, i) => (
              <th key={h} scope="col" className={cx("px-2 py-2.5 align-bottom text-[12px] font-bold leading-snug text-coal sm:px-4 sm:text-[13px]", i > 0 && "text-right")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]} className="border-b border-hair last:border-0">
              <th scope="row" className="px-2 py-2.5 text-left font-normal leading-snug text-coal sm:px-4">{r[0]}</th>
              {r.slice(1).map((c, i) => (
                <td key={i} className="px-2 py-2.5 text-right tabular-nums text-coal/85 sm:px-4">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
