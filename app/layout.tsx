import type { Metadata } from "next";
import { EB_Garamond, Lato, Space_Grotesk } from "next/font/google";
import Header from "@/components/v2/Header";
import SiteFooter from "@/components/v2/SiteFooter";
import Tracking from "@/components/Tracking";
import RevealRoot from "@/components/v2/RevealRoot";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-sans",
});

const logoFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-logo",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brandally.net"),
  verification: {
    google: "-I4AAUeMvcLyAho2QsBZArqrhW5t00ePt5sPjWoYXKg",
  },
  title: {
    default: "Paid Media Agency for Google, Meta & LinkedIn Ads | BrandAlly",
    template: "%s | BrandAlly",
  },
  description:
    "Founder-led paid media agency running Google Ads, Meta Ads and LinkedIn Ads for D2C brands, dog trainers, local service businesses and B2B companies across the USA.",
  keywords: ["paid media agency", "google ads agency", "ecommerce marketing agency", "dog trainer marketing", "b2b saas marketing agency"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "BrandAlly",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BrandAlly - Founder-Led Paid Media Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://brandally.net/#organization",
      name: "BrandAlly",
      legalName: "BrandAlly LLC",
      url: "https://brandally.net",
      logo: {
        "@type": "ImageObject",
        url: "https://brandally.net/icon.png",
        width: 512,
        height: 512,
      },
      email: "support@brandally.net",
      address: {
        "@type": "PostalAddress",
        streetAddress: "30 N Gould St, Ste R",
        addressLocality: "Sheridan",
        addressRegion: "WY",
        postalCode: "82801",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.linkedin.com/company/brandally-llc",
        "https://www.instagram.com/brandally.ai/",
        "https://www.facebook.com/people/BrandAlly/61591786591261/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://brandally.net/#website",
      url: "https://brandally.net",
      name: "BrandAlly",
      publisher: { "@id": "https://brandally.net/#organization" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PT4JC7VL"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('js','r-pending');setTimeout(function(){d.classList.remove('r-pending')},2500)}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
      </head>
      <body
        className={`${lato.variable} ${garamond.variable} ${logoFont.variable} bg-paper text-coal min-h-screen flex flex-col antialiased`}
      >
        <Tracking />
        <RevealRoot />
        <Header />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
