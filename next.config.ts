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
    const pdfRedirects = pdfSlugs.map((slug) => ({
      source: `/case-studies/${slug}.pdf`,
      destination: `/case-studies/${slug}`,
      statusCode: 301 as const,
    }));
    // Retired legal pages. The page files stay in app/ and are not deleted;
    // they also carry noindex in case a redirect is ever removed.
    const retiredLegalRedirects = [
      "/refund-policy",
      "/cancellation-policy",
      "/promotions-terms",
    ].map((source) => ({
      source,
      destination: "/terms",
      statusCode: 301 as const,
    }));
    return [...pdfRedirects, ...retiredLegalRedirects];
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
