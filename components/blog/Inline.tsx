import Link from "next/link";
import type { ReactNode } from "react";

// Renders the small inline markup used in lib/blog.ts: **bold**, `code` and [anchor](/href).
const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

export const linkClass = "font-bold text-rust underline decoration-rust/40 underline-offset-[3px] transition hover:decoration-rust";

export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((p, i): ReactNode => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-bold text-coal">{p.slice(2, -2)}</strong>;
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code key={i} className="rounded bg-paper-2 px-1.5 py-0.5 font-sans text-[0.9em] text-coal">
              {p.slice(1, -1)}
            </code>
          );
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const href = m[2].replace(/^https:\/\/brandally\.net/, "");
          return (
            <Link key={i} href={href} className={linkClass}>
              {m[1]}
            </Link>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

export function plainText(s: string) {
  return s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").replace(/`/g, "");
}
