// All chart data for /dog-business-marketing-statistics lives here.
// Every value comes from the approved draft. Bars always start at zero.

export type Bar = { label: string; note?: string; value: number; display: string; muted?: boolean };

const pct = (label: string, value: number, note?: string): Bar => ({ label, value, display: `${value}%`, note });

const BRANDALLY = "BrandAlly, December 2026";
const PET_CARE_BENCHMARK = "IBPSA, The Dog Gurus and PocketSuite, 2026";

export const REVENUE_MIX = {
  title: "Share of pet care operator revenue by service",
  source: PET_CARE_BENCHMARK,
  max: 50,
  bars: [pct("Boarding", 42.1), pct("Daycare", 21.7), pct("Training", 19.3), pct("Grooming", 10.1)],
};

export const AI_VISIBILITY = {
  title: "Share of searches where a business in the study appeared, Google Maps vs AI tools",
  source: "BrightLocal, 2026",
  max: 100,
  bars: [pct("Google Maps", 66), pct("Google AI Overviews", 38), pct("ChatGPT", 33), pct("Google AI Mode", 32)],
};

export const MAP_POSITION = {
  title: "Median Google reviews by map position",
  source: BRANDALLY,
  max: 260,
  series: ["Positions 1 to 3", "Position 4 and below"] as const,
  groups: [
    { label: "Dog training", values: [182, 90] },
    { label: "Boarding and daycare", values: [247.5, 168] },
    { label: "Dog grooming", values: [191, 173] },
  ],
};

export type ServiceCard = { service: string; base: string; bars: Bar[] };

export const WHY_OWNERS_BOOK = {
  title: "What brings owners in (share of reviews for that service)",
  source: BRANDALLY,
  max: 40,
  cards: [
    { service: "Training", base: "1,736 reviews", bars: [pct("Puppy basics", 23), pct("Reactivity or aggression", 22), pct("Jumping, barking or wild behavior", 17)] },
    { service: "Daycare", base: "778 reviews", bars: [pct("A shy dog or one that needs company", 10), pct("Energy to burn", 10), pct("A dog home alone during work", 9)] },
    { service: "Boarding", base: "656 reviews", bars: [pct("A trip", 35), pct("An anxious or shy dog", 9), pct("A first stay", 7)] },
    { service: "Grooming", base: "1,858 reviews", bars: [pct("A dog scared of or stressed by grooming", 17), pct("A matted or overgrown coat", 8), pct("A first groom", 7)] },
  ] as ServiceCard[],
};

export const PAIN_POINTS = {
  title: "Top pain points (share of positive reviews for that service)",
  source: BRANDALLY,
  max: 15,
  cards: [
    {
      service: "Training",
      base: "1,710 reviews",
      bars: [pct("Stressed, exhausted or at wits' end", 12.5), pct("Could not walk, travel or have guests as they wanted", 6.8), pct("Trouble with another business or method", 6.1)],
    },
    { service: "Daycare", base: "745 reviews", bars: [pct("Trouble with another business", 5.8), pct("Work or schedule left no time", 3.9), pct("No one they trusted or hard to find someone", 3.1)] },
    { service: "Boarding", base: "599 reviews", bars: [pct("Trouble with another business", 6.5), pct("No one they trusted or hard to find someone", 5.5)] },
    { service: "Grooming", base: "1,678 reviews", bars: [pct("Trouble with another groomer", 11.6), pct("Dog visibly anxious, matted or in pain", 3.8), pct("No one they trusted", 3.4)] },
  ] as ServiceCard[],
};

export const TOP_PAIN_POINT = {
  title: "Top pain point per service",
  source: BRANDALLY,
  max: 15,
  bars: [
    pct("Training", 12.5, "stressed or exhausted"),
    pct("Daycare", 5.8, "trouble with another business"),
    pct("Boarding", 6.5, "trouble with another business"),
    pct("Grooming", 11.6, "trouble with another groomer"),
  ],
};

export const WORRIES = {
  title: "Worries before booking, all services",
  source: BRANDALLY,
  max: 50,
  bars: [
    pct("A bad experience with another business", 37),
    pct("Leaving the dog", 21),
    pct("Will it work or turn out well", 13),
    pct("Price", 10),
    pct("Will they accept or cope with my dog", 10),
  ],
};

export const PRAISE = {
  title: "What owners praise, top three per service",
  source: BRANDALLY,
  max: 100,
  cards: [
    { service: "Training", base: "1,710 reviews", bars: [pct("A good result", 79), pct("The owner is taught too", 61), pct("Kind, caring staff", 54)] },
    { service: "Daycare", base: "745 reviews", bars: [pct("Kind, caring staff", 87), pct("The dog is happy or loves going", 74), pct("Play, exercise or socializing", 49)] },
    { service: "Boarding", base: "599 reviews", bars: [pct("Kind, caring staff", 86), pct("The dog is happy or loves going", 59), pct("Trust or peace of mind", 58)] },
    { service: "Grooming", base: "1,678 reviews", bars: [pct("Kind, caring staff", 72), pct("A good result", 72), pct("The dog is happy or loves going", 31)] },
  ] as ServiceCard[],
};

export const COMPLAINTS = {
  title: "Complaints in critical reviews",
  source: BRANDALLY,
  max: 60,
  bars: [
    pct("Poor communication", 48),
    pct("Poor result", 39),
    pct("Dog hurt or sick", 34),
    pct("Rude or dismissive staff", 28),
    pct("Instructions ignored", 26),
    pct("Price or extra charges", 25),
  ],
};

const site = (t: number, b: number, g: number, all: number): Bar[] => [
  pct("Trainers", t),
  pct("Boarding and daycare", b),
  pct("Groomers", g),
  { ...pct("All", all), muted: true },
];

export const WEBSITE_FEATURES = {
  title: "Website features by business type",
  source: BRANDALLY,
  max: 100,
  panels: [
    { label: "At least one price", bars: site(78, 92, 63, 76) },
    { label: "A \"book\" or \"schedule\" button", bars: site(50, 55, 51, 51) },
    { label: "Booking software detected", bars: site(39, 57, 37, 42) },
    { label: "Google or Meta ad tag", bars: site(37, 38, 25, 33) },
  ],
};

export const PRICES = {
  title: "Median published price by service, with board and train shown separately",
  source: BRANDALLY,
  max: 300,
  ticks: [0, 100, 200, 300],
  rows: [
    { label: "Daycare, full day", median: 38, low: 32, high: 50, display: "$38", range: "$32 to $50" },
    { label: "Boarding, one night", median: 62.5, low: 54, high: 85, display: "$62.50", range: "$54 to $85" },
    { label: "Full groom", median: 90, low: 70, high: 124, display: "$90", range: "$70 to $124" },
    { label: "Private training session", median: 157.5, low: 120, high: 195, display: "$157.50", range: "$120 to $195" },
    { label: "Group class course", median: 235, low: 191, high: 279, display: "$235", range: "$191 to $279" },
  ],
  boardAndTrain: { label: "Board and train program", display: "$2,700", range: "$2,095 to $3,600" },
};

export const COST_PER_LEAD = {
  title: "Cost per lead by channel and service",
  source: "BrandAlly, US dog business Google and Meta ad accounts we've worked on in 2025 and 2026",
  max: 60,
  bars: [
    { label: "Facebook and Instagram, dog training", note: "(4,615 leads, 2025 to 2026)", value: 19.48, display: "$19.48" },
    { label: "Google Local Services Ads, dog training", note: "(2,714 leads, 2025 to 2026)", value: 31.44, display: "$31.44" },
    { label: "Google Performance Max, all services", note: "(468 leads, 2025 to 2026)", value: 43.58, display: "$43.58" },
    { label: "Google Performance Max, dog training only", note: "(195 leads, 2025 to 2026, mostly 2025)", value: 52.16, display: "$52.16" },
    { label: "Google Search, dog training, our best-performing account", note: "(108 leads, 2026)", value: 35, display: "$35" },
  ] as Bar[],
};
