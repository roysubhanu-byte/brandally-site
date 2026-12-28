"use client";

import Link from "next/link";
import { useState } from "react";
import { cx } from "@/components/v2/ui";

export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  updated: string;
  updatedIso: string;
  readTime: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

// Client-side category tabs only. No filter URLs are created, so nothing thin gets crawled.
export default function BlogFilter({ posts, categories }: { posts: BlogCard[]; categories: string[] }) {
  const [active, setActive] = useState("All");
  const tabs = ["All", ...categories];
  const shown = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <div>
      <div role="tablist" aria-label="Filter guides by category" className="no-scrollbar flex justify-start gap-2 overflow-x-auto sm:justify-center">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={active === t}
            onClick={() => setActive(t)}
            className={cx(
              "shrink-0 rounded-full border px-4 py-2 text-[13px] transition",
              active === t ? "border-coal bg-coal text-white" : "border-hair bg-white text-coal hover:border-coal"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {shown.length ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {shown.map((p) => (
            <article key={p.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-hair bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)] transition hover:shadow-[0_18px_40px_-24px_rgba(43,36,35,0.35)]">
              <Link href={`/blog/${p.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  style={{ objectPosition: p.imagePosition }}
                />
              </Link>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] text-stone">
                  <span className="rounded-full border border-rust/25 bg-[#fbeeed] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-rust">{p.category}</span>
                  <time dateTime={p.updatedIso}>Updated {p.updated}</time>
                  <span aria-hidden="true">·</span>
                  <span>{p.readTime}</span>
                </div>
                <h2 className="mt-4 text-[1.7rem] leading-[1.12] text-coal sm:text-[1.9rem]">
                  <Link href={`/blog/${p.slug}`} className="transition hover:text-rust">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-stone">{p.excerpt}</p>
                <div className="mt-auto pt-6">
                  <Link href={`/blog/${p.slug}`} className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-rust hover:underline">
                    Read the {p.category === "Dog Training" ? "dog training guide" : "guide"}
                    <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-hair bg-white px-6 py-14 text-center">
          <p className="font-display text-2xl text-coal">No {active} guides published yet</p>
          <p className="mt-2 text-[15px] text-stone">New playbooks are on the way. In the meantime, browse the dog training guides.</p>
          <button type="button" onClick={() => setActive("All")} className="mt-5 rounded-full border border-coal px-4 py-2 text-[13px] text-coal transition hover:bg-coal hover:text-white">
            Show all guides
          </button>
        </div>
      )}
    </div>
  );
}
