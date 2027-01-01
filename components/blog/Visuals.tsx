import Image from "next/image";
import type { ReactNode } from "react";
import type { Block } from "@/lib/blog";
import { Inline } from "./Inline";
import {
  blogPhotos, leadPath, crmStages, seasonalPlan, formulas, revenueScale,
  revenueBars, attributionTimeline, attributionRecords, attributionReasons, breakEven,
} from "@/lib/blogVisuals";

function Arrow({ down = false, className = "" }: { down?: boolean; className?: string }) {
  return (
    <svg className={`bv-arrow ${down ? "bv-down" : ""} ${className}`} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path d="M2 10h15M11 4l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ id, title, badge, children, footer, dark = false }: {
  id: string; title: string; badge?: string; children: ReactNode; footer?: ReactNode; dark?: boolean;
}) {
  return (
    <figure className={`bv-card${dark ? " bv-dark" : ""}`} data-visual={id} aria-labelledby={`visual-${id}`}>
      <figcaption className="bv-caption">
        <span id={`visual-${id}`} className="bv-title">{title}</span>
        {badge && <span className="bv-badge">{badge}</span>}
      </figcaption>
      {children}
      {footer && <div className="bv-footer">{footer}</div>}
    </figure>
  );
}

export function ArticleTable({ block }: { block: Extract<Block, { t: "table" }> }) {
  return (
    <div className="bv-table-wrap" role="region" aria-label={block.caption || `${block.label}: table`} tabIndex={0} data-visual={block.highlightLast ? "V1-1" : undefined}>
      <table className={`bv-table${block.blankTemplate ? " bv-table-wide" : ""}`} style={{ minWidth: block.blankTemplate ? 1320 : block.headers.length >= 5 ? 760 : block.headers.length === 4 ? 640 : block.headers.length === 3 ? 600 : 480 }}>
        {block.caption && <caption>{block.caption}</caption>}
        <thead>
          <tr>
            {block.headers.map((h, i) => (
              <th scope="col" key={i} className={`${block.numeric.includes(i) ? "bv-num" : ""} ${block.highlightLast && i === block.headers.length - 1 ? "bv-highlight" : ""}`}>
                <Inline text={h} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 && !block.blankTemplate ? (
                  <th scope="row" key={c}><Inline text={cell} /></th>
                ) : (
                  <td key={c} className={`${block.numeric.includes(c) ? "bv-num" : ""} ${block.highlightLast && c === row.length - 1 ? "bv-highlight" : ""}`}>
                    <Inline text={cell} />
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Legend({ items }: { items: { label: string; color: string; value?: number }[] }) {
  return (
    <ul className="bv-legend">
      {items.map((it) => (
        <li key={it.label}>
          <span className="bv-swatch" style={{ background: it.color }} aria-hidden="true" />
          <span>{it.label}{it.value !== undefined ? `: $${it.value}` : ""}</span>
        </li>
      ))}
    </ul>
  );
}

function Stacked({ items }: { items: { label: string; pct: number; color: string }[] }) {
  return (
    <>
      <div className="bv-stack" aria-hidden="true">
        {items.map((it) => <span key={it.label} style={{ width: `${it.pct}%`, background: it.color }} />)}
      </div>
      <Legend items={items} />
    </>
  );
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function Visual({ id }: { id: string }) {
  if (id in blogPhotos) {
    const p = blogPhotos[id as keyof typeof blogPhotos];
    return (
      <figure className="bv-photo" data-visual={id}>
        <Image src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async"
          sizes="(max-width: 768px) 100vw, (max-width: 1023px) 100vw, 768px" />
      </figure>
    );
  }
  switch (id) {
    case "V1-6":
      return (
        <Card id={id} title="From search ad to signed contract" footer="Meta can also receive website leads and later CRM stages through the Conversions API.">
          <ol className="bv-flow">
            {leadPath.slice(0, 3).map((s, i) => (
              <li className={`bv-step bv-flow-${i + 1}`} key={s.title}>
                <span className="bv-step-num" aria-hidden="true">{i + 1}</span>
                <div><p className="bv-label">{s.title}</p><p>{s.text}</p></div>
                <Arrow className="bv-flow-arrow" />
              </li>
            ))}
            <li className="bv-turn" aria-hidden="true">
              <span className="bv-turn-line" />
              <Arrow down className="bv-turn-arrow" />
            </li>
            {leadPath.slice(3).map((s, i) => (
              <li className={`bv-step bv-flow-${i + 4}`} key={s.title}>
                <span className="bv-step-num" aria-hidden="true">{i + 4}</span>
                <div>
                  <p className="bv-label">{s.title}</p>
                  {i === 0 ? (
                    <ol className="bv-crm">
                      {crmStages.map((c, k) => (
                        <li key={c}>
                          <span>{c}</span>
                          {k < crmStages.length - 1 && <Arrow />}
                        </li>
                      ))}
                    </ol>
                  ) : <p>{s.text}</p>}
                </div>
                {i === 0 && <Arrow className="bv-flow-arrow" />}
              </li>
            ))}
          </ol>
        </Card>
      );
    case "V1-7":
      return (
        <Card id={id} dark title="National facility contractor" footer="Google Ads | November 1, 2024 to January 22, 2026">
          <dl className="bv-two bv-stats">
            <div><dt>new opportunities</dt><dd>130</dd></div>
            <div><dt>open pipeline in HubSpot</dt><dd>$14,654,930</dd></div>
          </dl>
        </Card>
      );
    case "V1-8":
      return (
        <Card id={id} title="When buyers plan and when each service does the work" footer="Check your CRM for the months when past customers first contacted you about each service.">
          <p className="bv-subtitle">A qualitative planning guide. Plan ad budgets around when buyers make decisions.</p>
          <div className="bv-season-head" aria-hidden="true">
            <span />
            <span>When to reach buyers</span>
            <span />
            <span>When the work happens</span>
          </div>
          <ul className="bv-season">
            {seasonalPlan.map((s) => (
              <li key={s.service}>
                <p className="bv-season-name">{s.service}</p>
                <div className="bv-buy"><span className="bv-season-mobile">When to reach buyers</span><p className="bv-label">{s.buy}</p><p>{s.buyText}</p></div>
                <Arrow className="bv-season-arrow" />
                <div className="bv-work"><span className="bv-season-mobile">When the work happens</span><p className="bv-label">{s.work}</p><p>{s.workText}</p></div>
              </li>
            ))}
          </ul>
        </Card>
      );
    case "V2-1":
      return (
        <Card id={id} title="MER and ROAS formulas" badge="Hypothetical example" footer="These are two separate hypothetical examples. Use the same dates when comparing MER and ROAS for the same store.">
          <div className="bv-two">
            {formulas.map((f, i) => (
              <div key={f.name} className={`bv-formula ${i === 0 ? "bv-buy" : "bv-work"}`}>
                <div><p><strong className="bv-formula-name">{f.name}</strong>, {f.full}</p></div>
                <p className="bv-formula-main"><strong>{f.formula}</strong></p>
                <p>{f.period}</p>
                <p className="bv-example">Example: {f.example[0]}<strong>{f.example[1]}</strong></p>
                <p>{f.use}</p>
              </div>
            ))}
          </div>
        </Card>
      );
    case "V2-2":
      return (
        <figure className="bv-card" data-visual={id} aria-labelledby={`visual-${id}`}>
          <figcaption className="bv-caption bv-caption-top">
            <span className="bv-badge">Hypothetical example</span>
            <span id={`visual-${id}`} className="bv-title">Platform-reported revenue and actual store revenue</span>
          </figcaption>
          <p className="bv-subtitle">One hypothetical week for an online store that spent $12,000 on ads.</p>
          <ul className="bv-bars">
            {revenueBars.map((b, i) => (
              <li key={b.label} className={i === 2 ? "bv-divider" : undefined}>
                <div className="bv-bar-label"><span>{b.label}</span><strong>{money(b.value)}</strong></div>
                <div className="bv-track" aria-hidden="true"><span style={{ width: `${(b.value / revenueScale) * 100}%`, background: b.color }} /></div>
              </li>
            ))}
          </ul>
          <div className="bv-axis" aria-hidden="true">
            <span>$0</span><span className="bv-mid">$10,000</span><span className="bv-mid">$20,000</span><span className="bv-mid">$30,000</span><span className="bv-mid">$40,000</span><span>$50,000</span>
          </div>
          <Legend items={[
            { label: "Reported by individual platforms", color: "#6e6765" },
            { label: "Combined platform reports", color: "#dc4441" },
            { label: "Actual store revenue", color: "#2b2423" },
          ]} />
          <p className="bv-note"><strong>$8,000 difference.</strong> Meta and Google together claim $48,000, while the store recorded $40,000. Investigate the gap; it is not proof of double counting.</p>
          <div className="bv-footer">Hypothetical example from this guide. Not client results.</div>
        </figure>
      );
    case "V2-3":
      return (
        <Card id={id} title="How one order can be credited by two platforms" badge="Illustrative example" footer="Illustrative example. Some orders being counted by both platforms is one likely reason platform revenue adds up to more than store revenue.">
          <ol className="bv-timeline">
            {attributionTimeline.map((s, i) => (
              <li key={s.title} className={`bv-box ${i === 2 ? "bv-thursday" : ""}`}>
                <p className="bv-label">{s.title}</p><p>{s.text}</p>
                {i < 2 && <Arrow className="bv-connect" />}
              </li>
            ))}
          </ol>
          <div className="bv-branch" aria-hidden="true">
            <span className="bv-branch-top" />
            <span className="bv-branch-horiz" />
            {[0, 1, 2].map((i) => (
              <span key={i} className={`bv-branch-item bv-branch-${i}`}><Arrow down /></span>
            ))}
          </div>
          <ul className="bv-records">
            {attributionRecords.map((s) => (
              <li key={s.title} className="bv-box"><p className="bv-label">{s.title}</p><p>{s.text}</p></li>
            ))}
          </ul>
          <div className="bv-reasons">
            <p className="bv-label">Other reasons the reports differ</p>
            <ul>
              {attributionReasons.map((s) => <li key={s.title}><strong>{s.title}</strong>: {s.text}</li>)}
            </ul>
          </div>
        </Card>
      );
    case "V2-5":
      return (
        <Card id={id} title="Break-even MER at a 40% margin" badge="Hypothetical example" footer="Simplified hypothetical example. Break-even leaves out fixed costs such as rent and salaries. Hitting 2.5 in Ads Manager doesn't mean the store broke even.">
          <p className="bv-label bv-mb">Where a $100 order goes before ads</p>
          <Stacked items={breakEven.order} />
          <div className="bv-breakeven">
            <p className="bv-title"><strong className="bv-normal">Break-even MER = 1 / 0.40 = 2.5</strong></p>
            <p>At that level, bringing in $100 in revenue costs $40 in ads.</p>
          </div>
          <div className="bv-two">
            {breakEven.scenarios.map((s) => (
              <div key={s.title} className="bv-scenario"><p className="bv-label bv-mb">{s.title}</p><Stacked items={s.segments} /></div>
            ))}
          </div>
        </Card>
      );
    default:
      throw new Error(`Unknown blog visual: ${id}`);
  }
}
