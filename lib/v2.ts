// v2 site data. Numbers come from client ad accounts and store dashboards
// (see lib/constants.ts CASE_STUDIES and clients/brandally/case-study-src).

export type NavItem = { href?: string; label: string; children?: { href: string; label: string }[] };

export const NAV: NavItem[] = [
  { href: "/d2c", label: "D2C" },
  { href: "/dog-training", label: "Dog Training" },
  { href: "/local", label: "Local" },
  { href: "/b2b", label: "B2B" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { label: "Resources", children: [{ href: "/blog", label: "Blog" }, { href: "/dog-business-marketing-statistics", label: "Dog Business Statistics" }] },
  { href: "/about", label: "About" },
];

export const FOOTER_NAV = [
  { href: "/d2c", label: "D2C & Ecommerce" },
  { href: "/dog-training", label: "Dog Trainers" },
  { href: "/local", label: "Local Businesses" },
  { href: "/b2b", label: "B2B & B2B SaaS" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_SERVICES = [
  { href: "/services#google", label: "Google Ads Management" },
  { href: "/services#meta", label: "Meta Ads Management" },
  { href: "/services#linkedin", label: "LinkedIn Ads Management" },
  { href: "/services#tracking", label: "Ad Creative & Landing Pages" },
];

export const SOCIALS = [
  { href: "https://www.linkedin.com/company/brandally-llc", label: "LinkedIn" },
  { href: "https://www.instagram.com/brandally.ai/", label: "Instagram" },
  { href: "https://www.facebook.com/people/BrandAlly/61591786591261/", label: "Facebook" },
];

export const FOUNDERS = [
  {
    name: "Subhanu",
    role: "Founder · Meta & paid social",
    initials: "S",
    tone: "from-[#dc4441] to-[#f29a6b]",
    photo: "/images/founder-2026b.jpg",
    bio: "Runs Meta and paid social. 1,000+ ad accounts managed over 12 years in paid media.",
    linkedin: "https://www.linkedin.com/in/roy-subhanu/",
  },
];

export type Segment = "d2c" | "dog" | "local" | "b2b" | "coaching";

export type Study = {
  slug: string;
  segment: Segment[];
  tagline: string; // e.g. "D2C · Sports games · Meta Ads"
  title: string;
  client: string;
  blurb: string;
  accent: string;
  accentLabel: string;
  href: string;
  img: string; // real dashboard screenshot
  imgLabel?: string; // badge text when img is not a raw dashboard
  brand?: string; // real client name (approved)
  logo?: string;
  logoAr?: number;
  // Before/after rows for the featured card. Numbers must match the case study page.
  compare?: { source: string; rows: { label: string; before: string; after: string; b: number; a: number; when: [string, string] }[]; note?: string };
};

const page = (slug: string) => `/case-studies/${slug}`;

// Order: biggest D2C proof first (baby brand), per ICP rule.
export const STUDIES: Study[] = [
  {
    slug: "baby-formula",
    brand: "Munchkin",
    logo: "/images/logos/munchkin.svg",
    logoAr: 4.243,
    segment: ["d2c"],
    tagline: "D2C · Baby products · Meta Ads",
    title: "60% more orders a day, in one month",
    client: "Baby brand",
    blurb: "Website orders went from 179 to 286 a day. Store conversion rose from 1.64% to 2.79%.",
    accent: "179 → 286",
    accentLabel: "Website orders a day",
    href: page("baby-formula"),
    img: "/images/case-studies/baby-formula-2.jpg",
    compare: {
      source: "Shopify, online store",
      rows: [
        { label: "Orders a day", before: "179", after: "286", b: 179, a: 286, when: ["July 2026", "Aug 1 to 26"] },
        { label: "Store conversion rate", before: "1.64%", after: "2.79%", b: 1.64, a: 2.79, when: ["July 2026", "Aug 1 to 26"] },
        { label: "Added to cart", before: "6.15%", after: "9.02%", b: 6.15, a: 9.02, when: ["July 2026", "Aug 1 to 26"] },
      ],
    },
  },
  {
    slug: "sports-games",
    brand: "Strat-O-Matic",
    logo: "/images/logos/strat-o-matic.svg",
    logoAr: 7.219,
    segment: ["d2c"],
    tagline: "D2C · Sports games · Meta Ads",
    title: "New customers from $65 to $25 in 2 months",
    client: "Sports games brand",
    blurb: "810 new customers in our first 2 months, up from 330. Judged on new customers, not the ROAS Meta reports.",
    accent: "$65 → $25",
    accentLabel: "Cost per new customer",
    href: page("sports-games"),
    img: "/images/case-studies/sports-games-2.jpg",
  },
  {
    slug: "ski-apparel",
    brand: "Powder Addicts",
    logo: "/images/logos/powder-addicts.png",
    logoAr: 2.003,
    segment: ["d2c"],
    tagline: "D2C · Ski apparel · Meta + Google",
    title: "ROAS from 1.79X to 3.41X in 100 days",
    client: "Ski apparel brand",
    blurb: "Meta spend went from about $1.5K to $15K a month and ROAS still nearly doubled. $35 blended CAC.",
    accent: "1.79X → 3.41X",
    accentLabel: "Meta ROAS",
    href: page("ski-apparel"),
    img: "/images/case-studies/ski-apparel-3.jpg",
  },
  {
    slug: "dog-products",
    brand: "Heather's Heroes",
    logo: "/images/logos/heathers-heroes.png",
    logoAr: 2.609,
    segment: ["d2c", "dog"],
    tagline: "Dog training brand · D2C · Meta Ads",
    title: "ROAS from 1.51X to 3.09X with 55% more spend",
    client: "Dog products brand",
    blurb: "Cost per sale fell from $37 to $19.39 over Black Friday quarter. $26 blended CAC, $182.5K Shopify sales.",
    accent: "1.51X → 3.09X",
    accentLabel: "Meta ROAS",
    href: page("dog-products"),
    img: "/images/case-studies/dog-products-3.jpg",
  },
  {
    slug: "streetwear-apparel",
    brand: "Makobi",
    logo: "/images/logos/makobi-usa.png",
    logoAr: 0.932,
    segment: ["d2c"],
    tagline: "D2C · Streetwear apparel · Meta catalog",
    title: "New-customer revenue up 23% in one month",
    client: "LA streetwear brand",
    blurb: "Fixed the product feed, split acquisition from retention and added email flows. No new creative spend.",
    accent: "+23%",
    accentLabel: "First-time customer sales",
    href: page("streetwear-apparel"),
    img: "/images/case-studies/streetwear-apparel-1.jpg",
  },
  {
    slug: "dog-local",
    brand: "All Paws Retreat",
    logo: "/images/logos/all-paws.png",
    logoAr: 3.104,
    segment: ["dog", "local"],
    tagline: "Dog training & daycare · Google + Meta",
    title: "1,240 Google conversions at $11.09",
    client: "Local dog training and daycare facility",
    blurb: "Brand terms ate 80% of the budget and the facility barely showed on Maps. We wired Gingr bookings into Google, launched Performance Max, then layered Meta.",
    accent: "1,240",
    accentLabel: "Google conversions in 10 months",
    href: page("dog-local"),
    img: "/images/case-studies/dog-local-google.jpg",
    compare: {
      source: "Meta Ads and Google Ads",
      rows: [
        { label: "Meta training leads a month", before: "0", after: "20+", b: 0, a: 20, when: ["Nov 2025", "Feb to Jun 2026"] },
      ],
      note: "Google Ads: 1,240 conversions at $11.09 each, Sep 2025 to Jun 2026",
    },
  },
  {
    slug: "dog-board-train",
    brand: "Buck's Dog Training",
    segment: ["dog", "local"],
    tagline: "Dog board & train · Meta Ads",
    title: "CPL from $21 to $15, with 52% more spend",
    client: "Dog training facility, Virginia",
    blurb: "955 leads in a quarter, up from 429. A new founder video led the August ads and brought 504 leads at $11.28.",
    accent: "$21 → $15",
    accentLabel: "Cost per lead",
    href: page("dog-board-train"),
    img: "/images/case-studies/dog-board-train-ads-card.jpg",
    imgLabel: "Real ads",
    compare: {
      source: "Meta Ads, pet owner campaigns",
      rows: [
        { label: "Leads", before: "429", after: "955", b: 429, a: 955, when: ["Apr to Jun", "Jul to Sep"] },
        { label: "Leads a month", before: "143", after: "318", b: 143, a: 318, when: ["Apr to Jun", "Jul to Sep"] },
        { label: "Cost per lead", before: "$21.44", after: "$14.62", b: 21.44, a: 14.62, when: ["Apr to Jun", "Jul to Sep"] },
      ],
    },
  },
  {
    slug: "proptech-saas",
    brand: "Pest Share",
    logo: "/images/logos/pest-share.svg",
    logoAr: 6.478,
    segment: ["b2b"],
    tagline: "B2B SaaS · PropTech · LinkedIn ABM + Google",
    title: "ARR from $410K to $1.23M after an inbound rebuild",
    client: "B2B SaaS for property managers",
    blurb: "MQL-to-demo from 13% to 55%, and $4.92M ABM-engaged pipeline on $21K of LinkedIn spend.",
    accent: "13% → 55%",
    accentLabel: "MQL-to-demo rate",
    href: page("proptech-saas"),
    img: "/images/case-studies/proptech-saas-2.jpg",
    compare: {
      source: "HubSpot",
      rows: [
        { label: "MQL-to-demo rate", before: "13%", after: "55%", b: 13, a: 55, when: ["2024", "2025 to Q1 2026"] },
        { label: "ARR", before: "$410K", after: "$1.23M", b: 410, a: 1230, when: ["Start", "12 months later"] },
      ],
    },
  },
  {
    slug: "ai-notetaker-saas",
    brand: "Fathom",
    logo: "/images/logos/fathom.svg",
    logoAr: 6.64,
    segment: ["b2b"],
    tagline: "B2B SaaS · AI notetaker · Google Search",
    title: "Brand signups from $50 to under $10 in 3 weeks",
    client: "Top-5 AI notetaker on G2",
    blurb: "Won brand search back from Zoom, Otter and Fireflies in 4 markets, then cut non-brand signups from $210 to $80.",
    accent: "$50 → <$10",
    accentLabel: "Cost per brand signup",
    href: page("ai-notetaker-saas"),
    img: "/images/case-studies/ai-notetaker-saas-1.jpg",
  },
  {
    slug: "healthcare-saas",
    brand: "Sway Medical",
    logo: "/images/logos/sway-medical.png",
    logoAr: 4.103,
    segment: ["b2b"],
    tagline: "Healthcare SaaS · Meta + Google + LinkedIn",
    title: "Closed-won revenue up 52% by moving budget off Google",
    client: "Concussion testing software",
    blurb: "275 closed deals in 2025, up from 186, with HubSpot filters keeping non-buyers away from sales.",
    accent: "+52%",
    accentLabel: "Closed-won revenue, year on year",
    href: page("healthcare-saas"),
    img: "/images/case-studies/healthcare-saas-1.jpg",
  },
  {
    slug: "facility-services",
    brand: "National Facility Contractors",
    logo: "/images/logos/nfc.png",
    logoAr: 6.122,
    segment: ["b2b"],
    tagline: "B2B facility services · Google Ads",
    title: "Google Ads feeding a $14.6M pipeline over 18 months",
    client: "National facility contractor",
    blurb: "130 new opportunities from seasonal campaigns, one per service line, each paced to its own season.",
    accent: "$14.65M",
    accentLabel: "Open pipeline",
    href: page("facility-services"),
    img: "/images/case-studies/facility-services-1.jpg",
  },
  {
    slug: "coaching",
    brand: "Nurse Life Coach Academy",
    logo: "/images/logos/nlca.png",
    logoAr: 1.526,
    segment: ["coaching"],
    tagline: "High-ticket · Coaching · Meta Ads",
    title: "$1.47M closed-won from $293K of Meta spend in 6 months",
    client: "Nurse coaching program",
    blurb: "353 closed deals at $829 each on a $4,184 average order, from one funnel per nurse segment.",
    accent: "5.05x",
    accentLabel: "Closed-won revenue / Meta spend",
    href: page("coaching"),
    img: "/images/case-studies/coaching-2.jpg",
  },
  {
    slug: "fitness-coaching",
    brand: "Body Ops",
    logo: "/images/logos/body-ops.png",
    logoAr: 0.85,
    segment: ["coaching"],
    tagline: "Coaching · Fitness · Meta Ads",
    title: "Meta DM leads from $4.53",
    client: "Veteran fitness coaching",
    blurb: "792 DM leads from two live campaigns at $6.47 blended, after testing 1,270 ads.",
    accent: "$4.53",
    accentLabel: "Lowest cost per Meta DM lead",
    href: page("fitness-coaching"),
    img: "/images/case-studies/fitness-coaching-2.jpg",
  },
  {
    slug: "construction-tech",
    brand: "The Rollout Crew",
    logo: "/images/logos/rollout-crew.png",
    logoAr: 2.239,
    segment: ["b2b"],
    tagline: "B2B · Construction tech · Google Ads",
    title: "$1M closed-won from a $1.5M pipeline in 11 months",
    client: "Construction tech consulting",
    blurb: "72 SQLs from about $50K of Google Ads spend. We designed the plan, the internal team ran it.",
    accent: "$1.08M",
    accentLabel: "Closed revenue",
    href: page("construction-tech"),
    img: "/images/case-studies/construction-tech-1.jpg",
  },

];

export const study = (slug: string) => STUDIES.find((s) => s.slug === slug)!;

// Brands the founding team has run ads for (here or in earlier roles).
// User-approved list, 2026-12-25. Real names only live in this strip;
// case study pages stay anonymous.
export type Brand = { name: string; logo?: string; ar?: number; icon?: string; wordmark?: string; badge?: string };

// h = logo height in px inside the 40px-tall wall cell (stacked logos run taller).
export const BRANDS: Brand[] = [
  { name: "Vodafone", icon: "/images/logos/vodafone-icon.svg" },
  { name: "Toyota", logo: "/images/logos/toyota.svg", ar: 4.438 },
  { name: "Munchkin", logo: "/images/logos/munchkin.svg", ar: 4.243 },
  { name: "OneDay", logo: "/images/logos/oneday.svg", ar: 3.455 },
  { name: "SkilloVilla", logo: "/images/logos/skillovilla.svg", ar: 5.0 },
  { name: "Ancient Aura", logo: "/images/logos/ancient-aura.png", ar: 4.646 },
  { name: "Heather's Heroes", logo: "/images/logos/heathers-heroes.png", ar: 2.609 },
  { name: "Sway Medical", logo: "/images/logos/sway-medical.png", ar: 4.103 },
  { name: "Fathom", logo: "/images/logos/fathom.svg", ar: 6.64 },
  { name: "The Rollout Crew", logo: "/images/logos/rollout-crew.png", ar: 2.239 },
  { name: "National Facility Contractors", logo: "/images/logos/nfc.png", ar: 6.122 },
  { name: "Nurse Life Coach Academy", logo: "/images/logos/nlca.png", ar: 1.526 },
  { name: "Pest Share", logo: "/images/logos/pest-share.svg", ar: 6.478 },
  { name: "Makobi", logo: "/images/logos/makobi-usa.png", ar: 0.932 },
  { name: "Lulu", logo: "/images/logos/lulu.png", ar: 0.924 },
  { name: "Goody's", logo: "/images/logos/goodys.png", ar: 2.817 },
  { name: "Frozen Fun", logo: "/images/logos/frozen-fun.png", ar: 5.207 },
  { name: "The Kenko Life", logo: "/images/logos/kenko.png", ar: 1.392 },
  { name: "Buck's Dog Training", badge: "/images/logos/bucks-badge.png", wordmark: "font-sans font-bold text-[16px] leading-[1.1] tracking-wide [font-variant:small-caps]" },
  { name: "Strat-O-Matic", logo: "/images/logos/strat-o-matic.svg", ar: 7.219 },
  { name: "Powder Addicts", logo: "/images/logos/powder-addicts.png", ar: 2.003 },
  { name: "Rennoa", logo: "/images/logos/rennoa.png", ar: 5.592 },
  { name: "Comforth", logo: "/images/logos/comforth.png", ar: 3.687 },
  { name: "IWAO", logo: "/images/logos/iwao.svg", ar: 1.22 },
  { name: "Sitre", logo: "/images/logos/sitre.png", ar: 2.432 },
  { name: "Body Ops", logo: "/images/logos/body-ops.png", ar: 0.85 },
  { name: "All Paws Retreat", logo: "/images/logos/all-paws.png", ar: 3.104 },
  { name: "Modern Thyroid Clinic", logo: "/images/logos/modern-thyroid.png", ar: 1.206 },
];

export const REVIEWS = {
  rating: "4.9",
  count: "100+",
  faces: ["/images/people/jeremy-kins.jpg", "/images/people/vivek.jpg", "/images/people/isaac-twidale.jpg", "/images/people/kalpana.jpg", "/images/people/santosh.jpg"],
};
