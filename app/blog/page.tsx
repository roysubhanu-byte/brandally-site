import type { Metadata } from "next";
import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import { Container, CTABand, Eyebrow } from "@/components/v2/ui";
import BlogFilter, { type BlogCard } from "@/components/blog/BlogFilter";
import { BLOG_CATEGORIES, POSTS, readTime } from "@/lib/blog";

const TITLE = "Paid Media Guides & Playbooks";
const DESCRIPTION =
  "BrandAlly's paid media blog: practical Google Ads, Meta Ads and LinkedIn Ads playbooks for dog training businesses, local services, D2C brands and B2B companies.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | BrandAlly` },
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `${TITLE} | BrandAlly`,
    description: DESCRIPTION,
    url: "/blog",
    type: "website",
    siteName: "BrandAlly",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BrandAlly - Founder-Led Paid Media Agency" }],
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | BrandAlly`, description: DESCRIPTION, images: ["/og-image.png"] },
};

export default function BlogPage() {
  const cards: BlogCard[] = POSTS.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    updated: p.updated,
    updatedIso: p.updatedIso,
    readTime: readTime(p),
    image: p.image,
    imageAlt: p.imageAlt,
    imagePosition: p.imagePosition,
  }));

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://brandally.net/blog#blog",
    name: TITLE,
    description: DESCRIPTION,
    url: "https://brandally.net/blog",
    inLanguage: "en-US",
    publisher: { "@id": "https://brandally.net/#organization" },
    blogPost: POSTS.map((p) => ({
      "@type": "BlogPosting",
      "@id": `https://brandally.net/blog/${p.slug}#article`,
      headline: p.title,
      url: `https://brandally.net/blog/${p.slug}`,
      image: `https://brandally.net${p.image}`,
      datePublished: p.updatedIso,
      dateModified: p.updatedIso,
      author: { "@id": "https://brandally.net/#organization" },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <JsonLd data={blogSchema} />

      <section className="relative overflow-hidden bg-coal text-white">
        <div
          aria-hidden="true"
          data-no-reveal
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem]"
          style={{ background: "radial-gradient(closest-side, rgba(220,68,65,0.28), rgba(220,68,65,0))" }}
        />
        <div
          aria-hidden="true"
          data-no-reveal
          className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem]"
          style={{ background: "radial-gradient(closest-side, rgba(198,242,78,0.10), rgba(198,242,78,0))" }}
        />
        <Container className="relative py-16 text-center sm:py-24">
          <Eyebrow light>BrandAlly Blog</Eyebrow>
          <h1 className="mx-auto mt-4 max-w-4xl text-[2.6rem] leading-[1.05] text-white sm:text-6xl">
            Paid Media Guides &amp; <em>Playbooks</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-[17px]">
            Hands-on Google Ads, Meta Ads and LinkedIn Ads playbooks from the accounts we run, written for dog training businesses, local services, D2C brands and B2B paid media teams.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <BlogFilter posts={cards} categories={BLOG_CATEGORIES} />
        </Container>
      </section>

      <CTABand
        title={<>Want a second pair of eyes on your <em>ad accounts</em>?</>}
        sub="Book a free audit. We start with a 30-minute discovery call, research your market and ad accounts, then walk you through the full audit on a second call."
        label="Book a free audit"
        href="/contact"
      />
    </>
  );
}
