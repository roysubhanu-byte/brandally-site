import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old case study PDFs now point to the matching HTML case study pages.
    // The PDF files stay in public/case-studies and are not deleted.
    const pdfSlugs = [
      "dog-local",
      "baby-formula",
      "sports-games",
      "ski-apparel",
      "dog-products",
      "coaching",
      "fitness-coaching",
      "construction-tech",
    ];
    return pdfSlugs.map((slug) => ({
      source: `/case-studies/${slug}.pdf`,
      destination: `/case-studies/${slug}`,
      statusCode: 301 as const,
    }));
  },
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<vhost>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
