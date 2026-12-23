import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Tracking from "@/components/Tracking";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brandally.net"),
  verification: {
    google: "-I4AAUeMvcLyAho2QsBZArqrhW5t00ePt5sPjWoYXKg",
  },
  title: {
    default: "BrandAlly — Tools, Tech & Strategy to Power Your Growth",
    template: "%s | BrandAlly",
  },
  description:
    "BrandAlly runs paid media and demand gen for USA-based D2C brands, B2B firms, and agencies. Meta, Google, LinkedIn, and TikTok ads that pay you back.",
  keywords: ["paid media agency", "demand generation", "B2B marketing", "US agencies", "D2C brands", "growth consulting"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "BrandAlly",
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
    <html lang="en">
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
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} bg-ink text-white min-h-screen flex flex-col antialiased`}
      >
        <Tracking />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
