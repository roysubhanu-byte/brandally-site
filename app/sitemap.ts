import type { MetadataRoute } from "next";
import { CASE_STUDY_PAGES } from "@/lib/caseStudies";
import { POSTS } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://brandally.net";

  const core: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/d2c`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/dog-training`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/dog-playbook`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/local`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/b2b`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/dog-business-marketing-statistics`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/case-studies`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const cases: MetadataRoute.Sitemap = CASE_STUDY_PAGES.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blog: MetadataRoute.Sitemap = [
    { url: `${base}/blog`, lastModified: "2027-01-02", changeFrequency: "weekly", priority: 0.8 },
    ...POSTS.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      ...(p.editorial ? { lastModified: p.updatedIso } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const legal: MetadataRoute.Sitemap = ["terms", "privacy"].map((p) => ({
    url: `${base}/${p}`,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [...core, ...cases, ...blog, ...legal];
}
