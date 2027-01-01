import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import { Container, Button } from "@/components/v2/ui";
import Visual, { ArticleTable } from "@/components/blog/Visuals";
import BlogFaq from "@/components/blog/BlogFaq";
import { Inline, plainText, linkClass } from "@/components/blog/Inline";
import { POSTS, getPost, postFaqs, readTime, type Block, type Post } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
            }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: { absolute: p.seoTitle },
    description: p.metaDescription,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      title: p.seoTitle,
      description: p.metaDescription,
      url: `/blog/${p.slug}`,
      type: "article",
      siteName: "BrandAlly",
      locale: "en_US",
      publishedTime: p.updatedIso,
      modifiedTime: p.updatedIso,
      images: [{ url: p.image, alt: p.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: p.seoTitle, description: p.metaDescription, images: [p.image] },
  };
            }

const P = "mt-4 text-[16.5px] leading-[1.75] text-coal/85";

function Blocks({ blocks, sectionId }: { blocks: Block[]; sectionId: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i} className={P}>
                <Inline text={b.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={i} id={b.id} className={b.id ? "mt-8 scroll-mt-28 text-[1.45rem] leading-snug text-coal" : "mt-8 text-[1.45rem] leading-snug text-coal"}>
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="mt-5 space-y-2.5">
                {b.items.map((it) => (
                  <li key={it} className="relative pl-5 text-[16px] leading-relaxed text-coal/85">
                    <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-rust" />
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-5 list-decimal space-y-2.5 pl-6 text-[16px] leading-relaxed text-coal/85">
                {b.items.map((it) => (
                  <li key={it}>
                    <Inline text={it} />
                  </li>
                ))}
              </ol>
            );
          case "cards4":
            return (
              <div key={i} className="mt-6">
                {b.groupLabel && <h3 className="text-[1.45rem] leading-snug text-coal">{b.groupLabel}</h3>}
                <div className={`grid gap-3 sm:grid-cols-2 ${b.groupLabel ? "mt-4" : ""}`}>
                  {b.items.map((c, k) => (
                    <div key={c.title} className="rounded-xl border border-hair bg-paper p-5">
                      <p className="font-display text-2xl leading-none text-rust">0{k + 1}</p>
                      <h4 className="mt-2 text-[1.3rem] leading-snug text-coal">{c.title}</h4>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-stone">{c.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "steps3":
            return (
              <ol key={i} className="mt-6 space-y-3">
                {b.items.map((s, k) => (
                  <li key={s.title} className="rounded-xl border border-hair bg-white p-5">
                    <h3 className="flex items-start gap-3 text-[1.3rem] leading-snug text-coal">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-coal font-sans text-[12px] text-white">{k + 1}</span>
                      <span>{s.title}</span>
                    </h3>
                    <p className="mt-1.5 pl-10 text-[15.5px] leading-relaxed text-coal/80">
                      <Inline text={s.body} />
                    </p>
                  </li>
                ))}
              </ol>
            );
          case "table":
            return <ArticleTable key={i} block={b} />;
          case "visual":
            return <Visual key={i} id={b.id} />;
          case "faq":
            if (b.items.some((f) => f.id)) return <BlogFaq key={i} items={b.items} />;
            return (
              <div key={i} className="mt-6 space-y-3">
                {b.items.map((f) => (
                  <div key={f.q} className="rounded-xl border border-hair bg-white p-5 sm:p-6">
                    <h3 className="text-[1.35rem] leading-snug text-coal">{f.q}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-coal/80">{f.a}</p>
                  </div>
                ))}
              </div>
            );
        }
      })}
      <span hidden data-section={sectionId} />
    </>
  );
            }

function headingSlug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().split(/[\s-]+/).join("-");
            }

function CtaCard({ p }: { p: Post }) {
  const text = p.cta.text.replace(/\s*\[Book a free audit\]\(\/dog-training\)\.\s*$/, "");
  return (
    <div className="relative mt-14 overflow-hidden rounded-2xl bg-coal p-7 text-white sm:p-10">
      <div
        aria-hidden="true"
        data-no-reveal
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96"
        style={{ background: "radial-gradient(closest-side, rgba(220,68,65,0.25), rgba(220,68,65,0))" }}
      />
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.14em] text-white/80">
          <span className="mr-1.5 text-rust">/</span>Free audit
        </p>
        <h2 id={p.editorial ? headingSlug(p.cta.h2) : "book-a-free-audit"} className="mt-3 scroll-mt-28 text-[2rem] leading-[1.1] text-white sm:text-[2.4rem]">
          {p.cta.h2}
        </h2>
        <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/75">{text}</p>
        <div className="mt-7">
            <Button href={p.cta.href ?? "/dog-training"} variant="white">
            {p.cta.label ?? "Book a free audit"}
          </Button>
        </div>
      </div>
    </div>
  );
            }

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const url = `https://brandally.net/blog/${p.slug}`;
  const other = POSTS.filter((x) => x.slug !== p.slug);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: p.title,
    description: p.metaDescription,
    image: `https://brandally.net${p.image}`,
    datePublished: p.updatedIso,
    dateModified: p.updatedIso,
    inLanguage: "en-US",
    articleSection: p.category,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", "@id": "https://brandally.net/#organization", name: p.byline, url: "https://brandally.net" },
    publisher: { "@id": "https://brandally.net/#organization" },
    isPartOf: { "@id": "https://brandally.net/blog#blog" },
  };
  const faqs = postFaqs(p);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: p.editorial ? plainText(f.a) : f.a } })),
  };
  const crumbs = breadcrumbSchema([
    { name: "Blog", path: "/blog" },
    { name: p.editorial ? p.title : p.category, path: `/blog/${p.slug}` },
  ]);

  const toc = [...p.sections.map((s) => ({ id: s.id, label: s.h2 })), { id: p.editorial ? headingSlug(p.cta.h2) : "book-a-free-audit", label: p.cta.h2 }];

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={crumbs} />
      <JsonLd data={faqSchema} />

      <section className="bg-paper pt-8 pb-10 sm:pt-12 sm:pb-14">
        <Container>
          <nav className="text-xs text-stone" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-coal">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-coal">Blog</Link>
            <span className="mx-1.5">/</span>
            <span className="text-coal">{p.editorial ? p.title : p.category}</span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <span className="inline-flex rounded-full border border-rust/25 bg-[#fbeeed] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-rust">
              {p.category}
            </span>
            <h1 className="mt-4 text-[2.3rem] leading-[1.06] text-coal sm:text-[3.4rem]">{p.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-stone">
              <span className="inline-flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-coal font-[family-name:var(--font-logo)] text-[11px] font-bold text-white" aria-hidden="true">b</span>
                By <span className="font-bold text-coal">{p.byline}</span>
              </span>
              <span aria-hidden="true">·</span>
              {p.editorial && (
            <>
            <time dateTime={p.updatedIso}>Published {p.updated}</time>
            <span aria-hidden="true">·</span>
            </>
)}
            <time dateTime={p.updatedIso}>Updated {p.updated}</time>
              <span aria-hidden="true">·</span>
              <span>{readTime(p)}</span>
            </div>
          </div>

          {!p.editorial && (
          <figure className="mt-9 overflow-hidden rounded-2xl border border-hair bg-white p-1.5 shadow-[0_24px_60px_-36px_rgba(43,36,35,0.45)] sm:p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt={p.imageAlt}
              width={1280}
              height={720}
              fetchPriority="high"
              className="aspect-[16/9] w-full rounded-xl object-cover"
              style={{ objectPosition: p.imagePosition }}
            />
          </figure>
          )}
        </Container>
        {p.editorial && (
          <figure className="bv-banner">
            <Image
              src={p.image}
              alt={p.imageAlt}
              width={p.editorial.width}
              height={p.editorial.height}
              sizes="100vw"
              preload
              fetchPriority="high"
              style={{ objectPosition: p.imagePosition }}
            />
          </figure>
        )}
      </section>

      <section className={p.editorial ? "bv-static bg-white py-12 sm:py-16" : "bg-white py-12 sm:py-16"}>
        <Container className="grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-14">
          <aside data-no-reveal={p.editorial ? true : undefined} className="lg:sticky lg:top-28 h-fit">
            <nav aria-label="In this guide" className="rounded-xl border-t-2 border-coal bg-paper p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone">In this guide</p>
              <ol className="mt-4 space-y-2.5">
                {toc.map((t, i) => (
                  <li key={t.id} className="flex gap-2.5 text-[13.5px] leading-snug">
                    <span className="font-display text-rust">{String(i + 1).padStart(2, "0")}</span>
                    <a href={`#${t.id}`} className="text-coal/80 transition hover:text-rust">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-4 hidden rounded-xl bg-coal p-5 text-white lg:block">
              <p className="font-display text-xl leading-snug">Want us to review your ad accounts?</p>
              <Link href={p.cta.href ?? "/dog-training"} className="mt-4 inline-flex rounded-lg bg-white px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-coal transition hover:bg-paper">
                {p.cta.label ?? "Book a free audit"}
              </Link>
            </div>
          </aside>

          <article data-no-reveal={p.editorial ? true : undefined} className={p.editorial ? "bv-article min-w-0 max-w-3xl" : "min-w-0 max-w-3xl"}>
            <div className="border-l-4 border-rust bg-[#fbeeed] px-5 py-4 sm:px-6 sm:py-5">
              <p className="text-[17px] leading-[1.7] text-coal">
                <Inline text={p.intro[0]} />
              </p>
            </div>
            {p.intro.slice(1).map((t) => (
              <p key={t} className={P}>
                <Inline text={t} />
              </p>
            ))}

            {p.introList && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.introList.map((item) => (
            <li key={item} className="rounded-lg border border-hair bg-paper px-4 py-3 text-[15.5px]">
            <Inline text={item} />
            </li>
            ))}
            </ul>
)}
{p.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id} className="mt-12">
                <h2 id={s.id} className="scroll-mt-28 text-[2rem] leading-[1.12] text-coal sm:text-[2.35rem]">
                  {s.h2}
                </h2>
                <Blocks blocks={s.blocks} sectionId={s.id} />
              </section>
            ))}

            {p.further && (
              <p className="mt-8 border-t border-hair pt-6 text-[16.5px] leading-[1.75] text-coal/85">
                <Inline text={p.further} />
              </p>
            )}

            <CtaCard p={p} />

            {other.length > 0 && (
              <div className="mt-12 border-t border-hair pt-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone">Keep reading</p>
                <ul className="mt-3 space-y-2">
                  {other.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/blog/${o.slug}`} className={`font-display text-xl ${linkClass}`}>
                        {o.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </Container>
      </section>
    </>
  );
            }

