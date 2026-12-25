// JSON-LD helpers for BreadcrumbList and Service structured data.
// Invisible metadata only; nothing here renders visible UI.

const BASE = "https://brandally.net";

export type Crumb = { name: string; path: string };

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? `${BASE}/` : `${BASE}${c.path}`,
    })),
  };
}

export function serviceSchema(s: { name: string; serviceType: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${BASE}${s.path}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: `${BASE}${s.path}`,
    areaServed: { "@type": "Country", name: "United States" },
    provider: { "@id": "https://brandally.net/#organization" },
  };
}
