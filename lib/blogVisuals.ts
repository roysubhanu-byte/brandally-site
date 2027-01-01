// Data for visuals in the facility services and MER vs ROAS guides.
export const blogPhotos = {
  "V1-2": { src: "/images/blog/facility-services-office-desk-cleaning-v2.webp", alt: "Woman wiping down a white office desk beside a man working at the desk", width: 1200, height: 800 },
  "V1-3": { src: "/images/blog/facility-services-landscaping-maintenance-v2.webp", alt: "Landscaper in a high-visibility shirt using a backpack leaf blower to clear a walkway beside maintained lawns", width: 1200, height: 800 },
  "V1-4": { src: "/images/blog/facility-services-daylight-snow-plow-v2.webp", alt: "Snow plow truck pushing snow off a road in daylight during winter in Minnesota", width: 1200, height: 800 },
  "V1-5": { src: "/images/blog/facility-services-asphalt-paving-v2.webp", alt: "Dump truck unloading asphalt for a paving job on a sunny day, with a worker in a high-visibility vest nearby", width: 1200, height: 800 },
  "V2-4": { src: "/images/blog/mer-vs-roas-performance-report-v2.webp", alt: "Two colleagues reviewing a printed report with charts while one holds a laptop in an office", width: 1200, height: 800 },
  "V2-6": { src: "/images/blog/mer-vs-roas-online-store-team-v2.webp", alt: "Two women working together at a laptop, with notes and cardboard boxes on the desk", width: 1200, height: 800 },
};

export const leadPath = [
  { title: "Search ad", text: "A buyer searches for a commercial service on Google." },
  { title: "Landing page", text: "A dedicated page for the service in the ad." },
  { title: "Call or form", text: "Save the ad source with the inquiry when it is available." },
  { title: "CRM stages", text: "" },
  { title: "Data sent back to Google", text: "Send qualified leads, walkthroughs or bids, and signed contracts from the CRM using enhanced conversions for leads or offline conversion imports." },
];
export const crmStages = ["Lead", "Walkthrough or site visit", "Proposal", "Signed contract"];

export const seasonalPlan = [
  { service: "Commercial cleaning and janitorial", buy: "Missed work or contract renewal", buyText: "Buyers may look for a new cleaner when cleaning is missed or a contract comes up for renewal.", work: "Recurring office and medical cleaning", workText: "Post-construction cleaning usually follows a finished project." },
  { service: "Commercial landscaping", buy: "Before the season gets busy", buyText: "Maintenance contracts are often bid ahead of time. Start advertising before the season gets busy.", work: "Recurring maintenance or installations", workText: "Maintenance recurs. Plant installations and entrance redesigns are one-time projects." },
  { service: "Snow removal", buy: "Before winter", buyText: "Commercial contracts are often sold before the snow arrives. Reach property managers while they arrange coverage.", work: "During winter storms", workText: "Separate urgent storm inquiries from advance contract inquiries." },
  { service: "Asphalt and paving", buy: "While the owner plans", buyText: "Large repaving projects may stay open while the owner sets aside money.", work: "When your company can do the work", workText: "The months depend on where you operate. Use your own project history." },
];

export const formulas = [
  { name: "MER", full: "marketing efficiency ratio", formula: "Total store revenue / total ad spend", period: "Use the same period for revenue and ad spend.", example: ["$40,000 / $12,000 = ", "3.33 MER"], use: "Use MER to decide whether the business can afford to spend more overall." },
  { name: "ROAS", full: "return on ad spend", formula: "Attributed revenue / ad spend", period: "Measure an ad account, one campaign or a single ad.", example: ["$8,000 / $2,000 = ", "4 ROAS"], use: "Use ROAS to compare campaigns and ads within a platform." },
];

export const revenueScale = 50000;
export const revenueBars = [
  { label: "Credited by Meta", value: 28000, color: "#6e6765" },
  { label: "Credited by Google", value: 20000, color: "#6e6765" },
  { label: "Meta and Google combined", value: 48000, color: "#dc4441" },
  { label: "Recorded by the whole store", value: 40000, color: "#2b2423" },
];

export const attributionTimeline = [
  { title: "Monday", text: "Shopper sees a product in an Instagram ad." },
  { title: "Wednesday", text: "Shopper clicks a Google Shopping ad." },
  { title: "Thursday", text: "Shopper buys the product." },
];
export const attributionRecords = [
  { title: "Meta", text: "May count the purchase because of the earlier ad." },
  { title: "Google", text: "May count the purchase because of the later click." },
  { title: "Store records", text: "Count the order once." },
];
export const attributionReasons = [
  { title: "Attribution windows", text: "Platforms can use different periods after a click or view." },
  { title: "Dates and time zones", text: "A purchase can land on different days or weeks in different reports." },
  { title: "Late or missed tracking", text: "Some sales arrive in reports late, and some never get recorded." },
];

export const breakEven = {
  order: [
    { label: "Product costs", value: 40, pct: 40, color: "#2b2423" },
    { label: "Shipping costs", value: 20, pct: 20, color: "#6e6765" },
    { label: "Left before ad spend", value: 40, pct: 40, color: "#c6f24e" },
  ],
  scenarios: [
    { title: "Break-even MER 2.5", segments: [{ label: "Spent on advertising", value: 40, pct: 100, color: "#dc4441" }] },
    { title: "Target MER 3.33", segments: [
      { label: "Spent on advertising", value: 30, pct: 75, color: "#dc4441" },
      { label: "Left after ads", value: 10, pct: 25, color: "#c6f24e" },
    ] },
  ],
};
