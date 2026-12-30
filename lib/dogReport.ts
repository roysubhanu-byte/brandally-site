// Approved copy for /dog-business-marketing-statistics.
// Taken word for word from the approved draft and the approved edits of 31 December 2026. Do not reword here.
// Inline markup: **bold** and [anchor](url), rendered by components/blog/Inline.tsx.
// Chart values live in lib/dogReportCharts.ts.

export type ReportTable = { head: string[]; rows: string[][] };
export type ReportPart = { id: string; heading: string; p: string[]; list: string[]; tables: ReportTable[] };
export type ReportSection = ReportPart & { sub: Record<string, ReportPart> };

export const REPORT_META = {
  path: "/dog-business-marketing-statistics",
  seoTitle: "Dog Business Marketing Statistics 2027 | Pet Industry Stats",
  description:
    "Dog business marketing statistics for 2027: US dog ownership, pet spending, how owners find businesses, Google reviews, AI search and websites.",
  datePublished: "2026-12-30",
  dateModified: "2026-12-31",
  ogImage: "/images/reports/dog-business-marketing-statistics-2027-og.png",
};

export const REPORT_TITLE = "Dog Business Marketing Statistics 2027: Training, Daycare, Boarding and Grooming";
export const REPORT_BYLINE = "By BrandAlly · Data collected December 2026";
export const REPORT_INTRO =
  "Dog business marketing statistics on how big the market is, how owners find a business and what they say about it afterward. We looked at dog training, daycare, boarding and grooming businesses in 50 large US cities and added the latest published industry figures.";

export const REPORT_TOP_STATS: { value: string; text: string; source: string }[] = [
  { value: "43.7%", text: "of US households (58.9 million) own a dog.", source: "AVMA, 2026" },
  { value: "88.9 million", text: "pet dogs in US homes.", source: "AVMA, 2026" },
  { value: "$158 billion", text: "US pet spending in 2025, up 3.7%.", source: "APPA" },
  { value: "$14.3 billion", text: "spent on pet services outside vet care in 2025.", source: "APPA" },
  { value: "45%", text: "of consumers have used AI for local business recommendations, up from 6%.", source: "BrightLocal, 2026" },
  { value: "97%", text: "of consumers read reviews for local businesses.", source: "BrightLocal, 2026" },
  { value: "158", text: "median Google reviews for dog businesses near the top of Maps.", source: "Google Maps, Dec 2026" },
  { value: "182", text: "median reviews for top 3 dog trainers, vs 90 below them.", source: "Google Maps, Dec 2026" },
  { value: "48%", text: "of 280 critical reviews mention poor communication.", source: "Google reviews, 2025 to 2026" },
];

export const REPORT_METHOD_SUMMARY: string[] = [
  "Study of 1,116 US dog businesses in 50 cities, collected December 30, 2026",
  "Data from Google Maps listings, 4,619 Google reviews, 634 business websites and Google and Meta ad accounts",
  "Research compiled by BrandAlly. Percentages are as recorded and were not weighted.",
];

// Every outside link that used to sit in the body, once each. Items without a url stay plain text.
export const REPORT_SOURCES: { publisher: string; items: { title: string; url?: string }[] }[] = [
  {
    publisher: "AVMA",
    items: [
      { title: "US pet ownership statistics", url: "https://www.avma.org/resources-tools/reports-statistics/us-pet-ownership-statistics" },
      { title: "Dogs still reign, cats are closing gap, AVMA data show", url: "https://www.avma.org/news/dogs-still-reign-cats-are-closing-gap-avma-data-show" },
    ],
  },
  {
    publisher: "APPA",
    items: [
      { title: "US pet industry reaches $158 billion in 2025", url: "https://americanpetproducts.org/news/u.s.-pet-industry-reaches-158-billion-in-2025-poised-for-continued-growth-in-2026" },
      { title: "Industry trends and stats", url: "https://americanpetproducts.org/industry-trends-and-stats" },
    ],
  },
  {
    publisher: "BrightLocal",
    items: [
      { title: "Local Consumer Review Survey 2026", url: "https://www.brightlocal.com/research/local-consumer-review-survey/" },
      { title: "Consumer search behavior: channels", url: "https://www.brightlocal.com/research/consumer-search-behavior-channels/" },
      { title: "Consumer search behavior: decisions", url: "https://www.brightlocal.com/research/consumer-search-behavior-decisions/" },
      { title: "Local AI visibility study", url: "https://www.brightlocal.com/research/local-ai-visibility-study/" },
    ],
  },
  { publisher: "The Harris Poll", items: [{ title: "The State of Pets, July 2026", url: "https://theharrispoll.com/wp-content/uploads/2026/07/2026-The-State-of-Pets-July-2026.pdf" }] },
  { publisher: "Gingr", items: [{ title: "2026 Pet Parent Survey, with IBPSA", url: "https://www.gingrapp.com/gingr-ibpsa/report" }] },
  { publisher: "Whitespark", items: [{ title: "Local Search Ranking Factors 2026", url: "https://whitespark.ca/local-search-ranking-factors/" }] },
  { publisher: "LocaliQ", items: [{ title: "2026 search advertising benchmarks", url: "https://localiq.com/blog/search-advertising-benchmarks/" }] },
  { publisher: "IBPSA, The Dog Gurus and PocketSuite", items: [{ title: "2026 Pet Boarding Industry Benchmarking Survey, as reported by GlobalPETS" }] },
];

export const REPORT_SECTIONS: Record<string, ReportSection> = {
  "top-statistics": {
    "id": "top-statistics",
    "heading": "Top statistics",
    "p": [],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "dog-industry-size": {
    "id": "dog-industry-size",
    "heading": "Dog industry size and demand statistics",
    "p": [
      "More than four in ten US households own a dog, and spending on pets is still growing.",
      "The AVMA counted 58.9 million dog-owning households in 2026, up from 56.3 million in 2025. Those households have 88.9 million dogs between them, about 1.5 per household.",
      "APPA reports US pet spending grew 3.7% in 2025 to $158 billion and projects $165 billion for 2026. It projects $14.9 billion for pet services outside veterinary care in 2026. The 2025 figure, $14.3 billion, covers boarding, grooming, training, sitting and walking. It includes pet insurance too.",
      "Younger owners spend on these services more often. In The Harris Poll's 2026 research, 36% of Gen Z and Millennial pet owners spent on training in an average month, compared with 9% of Gen X and Boomer owners. For grooming it was 63% against 43%.",
      "Inside pet care businesses, boarding brings in the most money. The 2026 Pet Boarding Industry Benchmarking Survey by IBPSA, The Dog Gurus and PocketSuite put boarding at 42.1% of operator revenue. Daycare followed at 21.7%, training at 19.3% and grooming at 10.1%.",
      "60% of the operators in that survey grew their revenue over the past year. Regulars carry a lot of the weight, with more than half of operators getting at least 75% of their monthly revenue from repeat customers. Training and grooming businesses had plenty of room left, though. On average they used less than 30% of their capacity over the year.",
      "Owners also seem to want fewer places to deal with. In the 2026 Pet Parent Survey from Gingr and IBPSA, 80% of pet parents said they'd like one facility for boarding, daycare and grooming, yet only 36% use one today. 54% prefer package or membership pricing."
    ],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "how-owners-find-businesses": {
    "id": "how-owners-find-businesses",
    "heading": "How dog owners find businesses, and AI search",
    "p": [
      "Most people still turn to Google when they need a local business. Asking an AI tool like ChatGPT has caught on fast, though.",
      "BrightLocal asked consumers in 2026 about their most recent local search. 71% used Google Search at some point and 23% used an AI tool. People don't shop around much either. 72% look at three or fewer businesses before they choose, which leaves little room for anyone further down the list."
    ],
    "list": [],
    "tables": [],
    "sub": {
      "ai-search": {
        "id": "ai-search",
        "heading": "AI search",
        "p": [
          "It's harder to show up in an AI answer than on the map. BrightLocal's local AI visibility study followed a set of businesses and found that Google Maps showed them in 66% of searches. AI tools such as Google's AI Overviews and ChatGPT mentioned them in 32% to 38%.",
          "Much of what these tools cite is something an owner can work on. Business websites made up 42% of the sources cited in that study, and Google Business Profiles made up 28.5%. Showing up in one tool doesn't guarantee the others, since ChatGPT's picks overlapped with Google's AI results only about 20% of the time.",
          "Whitespark's Local Search Ranking Factors report asked 47 local search experts what matters most. For Google Maps they put the main category on your Google Business Profile first, followed by how close you are to the searcher and keywords in the business name. For AI search they favored being on expert \"best of\" lists, having a separate page for each service, and standing out on the main websites in your industry.",
          "BrightLocal and Whitespark cover local businesses in general. For dog businesses specifically, we went to Google Maps ourselves."
        ],
        "list": [],
        "tables": []
      }
    }
  },
  "google-reviews": {
    "id": "google-reviews",
    "heading": "Google review statistics for dog businesses",
    "p": [
      "Almost every dog business near the top of Google Maps has a high rating. 95% of the rated businesses we found scored 4.5 stars or higher. The number of reviews varies a lot more.",
      "Trainers have the highest ratings and the fewest reviews. Nearly a third of them (31.5%) have a perfect 5.0, so in a big city a flawless rating is fairly ordinary.",
      "We then compared median review counts (the middle value) for the top 3 listings with those further down.",
      "The gap is widest in dog training. Top 3 trainers had about twice as many reviews at the median, and in 42 of the 50 cities they had more reviews than the trainers below them. For groomers the difference is small. This doesn't prove that reviews push a listing up, because Google also considers distance and relevance.",
      "Customers are getting choosier about ratings. In BrightLocal's 2026 survey, 31% of consumers said they'd only use a business rated 4.5 stars or more, up from 17% the year before. 47% won't use a business with fewer than 20 reviews, and 74% only care about reviews written in the last three months."
    ],
    "list": [],
    "tables": [
      {
        "head": [
          "Business type",
          "Businesses",
          "Median reviews",
          "Median rating"
        ],
        "rows": [
          [
            "Dog trainers",
            "496",
            "130",
            "4.9"
          ],
          [
            "Boarding and daycare",
            "206",
            "186",
            "4.8"
          ],
          [
            "Groomers",
            "411",
            "176",
            "4.7"
          ],
          [
            "All",
            "1,116",
            "158",
            "4.8"
          ]
        ]
      }
    ],
    "sub": {}
  },
  "what-owners-say": {
    "id": "what-owners-say",
    "heading": "What dog owners say in Google reviews",
    "p": [
      "When dog owners write reviews, some describe the specific problem that brought them in. Happy customers talk about the staff and the result much more than the price. Unhappy ones complain most about poor communication.",
      "We went through 4,619 reviews from 2025 and 2026 that Google Maps showed for these businesses and counted the 4,486 that clearly described training, daycare, boarding or grooming. One review can touch on several topics, so the shares below don't add up to 100%."
    ],
    "list": [],
    "tables": [],
    "sub": {
      "why-owners-book": {
        "id": "why-owners-book",
        "heading": "Why owners book",
        "p": [
          "Someone with a new puppy and someone with a reactive dog need very different things from a trainer, and they show up about equally often. For groomers, the most common theme is a dog that's scared of grooming. Plenty of owners never mention why they came, so the real shares are probably higher."
        ],
        "list": [],
        "tables": []
      },
      "pain-points-before-they-found-this-business": {
        "id": "pain-points-before-they-found-this-business",
        "heading": "Pain points before they found this business",
        "p": [
          "Then we went back through the 4,206 four and five star reviews to see what owners had been struggling with beforehand.",
          "With training, the pain point owners mention most is how worn out they were. Some had even thought about giving up their dog. Where training reviews mention trouble with another business or method, 71% of those 104 reviews say the earlier approach didn't work. Our guide to [Facebook ads for dog trainers](https://brandally.net/blog/facebook-ads-for-dog-trainers) shows how to build ads around those problems.",
          "For the other three services, trouble with a previous business comes first. In grooming reviews, owners describe dogs that came back scared or were handled roughly, bad cuts, and groomers who turned them away."
        ],
        "list": [],
        "tables": []
      },
      "objections-and-worries-before-booking": {
        "id": "objections-and-worries-before-booking",
        "heading": "Objections and worries before booking",
        "p": [
          "We found a worry from before booking in 685 reviews, or 15% of the ones we counted. The shares here are out of those 685.",
          "Price comes up far less often than a bad experience somewhere else. Split by service, the worries shift:",
          "These reviews come from people who went ahead and booked, so anyone who walked away is missing."
        ],
        "list": [
          "**Training** (262 reviews with a worry): whether it will work, 31%; a bad experience with another business, 30%; leaving the dog, 19%.",
          "**Boarding** (119 reviews with a worry): leaving the dog, 56%; a bad experience with another business, 24%; price, 8%.",
          "**Grooming** (279 reviews with a worry): a bad experience with another business, 49%; whether the groomer will accept or cope with their dog, 15%; price, 11%."
        ],
        "tables": [
          {
            "head": [
              "Worry",
              "Share of the 685 reviews that mention a worry"
            ],
            "rows": [
              [
                "A bad experience with another business",
                "37%"
              ],
              [
                "Leaving the dog",
                "21%"
              ],
              [
                "Will it work or turn out well",
                "13%"
              ],
              [
                "Price",
                "10%"
              ],
              [
                "Will they accept or cope with my dog",
                "10%"
              ]
            ]
          }
        ]
      },
      "what-owners-praise": {
        "id": "what-owners-praise",
        "heading": "What owners praise",
        "p": [
          "Kind, caring staff tops the list for daycare and boarding and ties with a good result for grooming. Training customers praise results most, and well over half also mention that the trainer taught them.",
          "Photos, videos, cameras or report cards show up in 46% of positive boarding reviews and 37% for daycare. Leaving the dog is also the most common worry in boarding reviews. A fair price or good value gets praised much less, in 10% of positive boarding reviews and 17% for grooming."
        ],
        "list": [],
        "tables": []
      },
      "what-goes-wrong-complaints-in-critical-reviews": {
        "id": "what-goes-wrong-complaints-in-critical-reviews",
        "heading": "What goes wrong: complaints in critical reviews",
        "p": [
          "We grouped the 280 reviews with three stars or fewer across all services. One review can raise more than one complaint.",
          "Nearly half of these reviews complain about poor communication, ahead of a poor result. It shows up on the positive side too, with 31% of positive training reviews praising clear communication. You can't always control how fast a dog improves, but you do control how soon you reply and how clearly you explain things."
        ],
        "list": [],
        "tables": [
          {
            "head": [
              "Complaint",
              "Share of the 280 critical reviews"
            ],
            "rows": [
              [
                "Poor communication",
                "48%"
              ],
              [
                "Poor result",
                "39%"
              ],
              [
                "Dog hurt or sick",
                "34%"
              ],
              [
                "Rude or dismissive staff",
                "28%"
              ],
              [
                "Instructions ignored",
                "26%"
              ],
              [
                "Price or extra charges",
                "25%"
              ]
            ]
          }
        ]
      }
    }
  },
  "websites": {
    "id": "websites",
    "heading": "Dog business website statistics",
    "p": [
      "We found at least one price on about three in four dog business websites and a clear booking button on about half.",
      "These figures come from 634 websites. Our automated checks can miss some features, so the real shares may be a bit higher.",
      "We found a price on 78% of trainer websites and 92% of boarding and daycare websites. Groomers were lowest at 63%. Pricing matters to some shoppers. BrightLocal found 29% of consumers named clear pricing or a deal among their top reasons for choosing a local business.",
      "34% of boarding and daycare websites mention webcams or live video. If you send owners photos or report cards, that's worth mentioning on the site too.",
      "We found a Google or Meta ad tag, the code used to measure ads, on 33% of websites and both on 15%. A tag doesn't prove ads are running, but without tracking it's hard to know which ads lead to bookings."
    ],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "prices": {
    "id": "prices",
    "heading": "Dog training, daycare, boarding and grooming prices",
    "p": [
      "Board and train programs are priced in the thousands. For the other services we checked, median prices run from $38 to $235.",
      "These are prices published on business websites in December 2026. They vary with dog size, program length and city, and our cities are large and often expensive."
    ],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "advertising": {
    "id": "advertising",
    "heading": "Dog business advertising statistics",
    "p": [
      "In the US dog business Google and Meta ad accounts we've worked on in 2025 and 2026, the dog training cost per lead was $19.48 on Facebook and Instagram and $31.44 on Google Local Services Ads. On Google Search, our best-performing dog training account paid $35 per lead across 108 leads in 2026."
    ],
    "list": [],
    "tables": [],
    "sub": {
      "cost-per-lead": {
        "id": "cost-per-lead",
        "heading": "Cost per lead",
        "p": [
          "Treat these as reference points, since the channels, services and periods differ. Performance Max leads include new customer accounts and can include people who searched for the business by name."
        ],
        "list": [],
        "tables": []
      },
      "google-search-cost-per-click": {
        "id": "google-search-cost-per-click",
        "heading": "Google Search cost per click",
        "p": [],
        "list": [],
        "tables": [
          {
            "head": [
              "Service",
              "Cost per click",
              "Clicks",
              "Period"
            ],
            "rows": [
              [
                "Grooming",
                "$1.79",
                "1,713",
                "2026"
              ],
              [
                "Daycare and boarding",
                "$3.03",
                "4,150",
                "2025 to 2026"
              ]
            ]
          }
        ]
      },
      "localiq-benchmarks": {
        "id": "localiq-benchmarks",
        "heading": "LocaliQ benchmarks",
        "p": [
          "For a wider view, here are LocaliQ's 2026 search advertising benchmarks. Its Animals and Pets category also includes vets and pet stores.",
          "In the IBPSA, The Dog Gurus and PocketSuite survey, as reported by GlobalPETS, 33% of operators said they pay for digital advertising."
        ],
        "list": [],
        "tables": [
          {
            "head": [
              "Search ads, 2026",
              "Animals and pets",
              "All industries"
            ],
            "rows": [
              [
                "Cost per lead",
                "$31.50",
                "$66.69"
              ],
              [
                "Cost per click",
                "$4.06",
                "$5.42"
              ],
              [
                "Click-through rate",
                "7.49%",
                "6.64%"
              ],
              [
                "Conversion rate",
                "16.22%",
                "8.18%"
              ]
            ]
          }
        ]
      }
    }
  },
  "takeaways": {
    "id": "takeaways",
    "heading": "What this means for your dog business marketing",
    "p": [],
    "list": [
      "**Ask for reviews all year.** Most businesses near the top of the map already have strong ratings, and most consumers only care about recent reviews.",
      "**Give each service its own page** and try to get onto \"best of\" lists and industry sites. Both rank high among experts for AI search.",
      "**Answer the worry up front.** A bad experience elsewhere is the most common worry, so explain how you handle each dog.",
      "**Show owners how their dog is doing.** Boarding and daycare customers value photos, videos and report cards.",
      "**Keep people posted.** Poor communication was the top complaint.",
      "**Make booking easy to do and easy to measure.** Put a price and a booking button where people can find them, and track which ads lead to bookings."
    ],
    "tables": [],
    "sub": {}
  },
  "faq": {
    "id": "faq",
    "heading": "FAQ",
    "p": [],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "methodology": {
    "id": "methodology",
    "heading": "Methodology",
    "p": [
      "**Google Maps.** On December 30, 2026, we searched Google Maps for \"dog training\", \"dog boarding and daycare\" and \"dog grooming\" in 50 of the largest US cities. After removing sponsored listings and duplicates, 1,116 businesses remained: 496 trainers, 206 boarding and daycare, 411 groomers and 3 pet sitters. These businesses rank near the top of Google Maps, so review counts across all US dog businesses are likely lower.",
      "**Google reviews.** We collected the reviews Google Maps shows signed-out visitors, usually five per business, and kept 4,619 text reviews from 2025 and 2026. Google chooses these reviews and most are positive, so they are not a random sample. We counted the 4,486 that clearly described one of the four services. Reviews were sorted by topic with AI assistance under one set of rules. One review can cover several services and topics. Worries are shown as a share of reviews that mention a worry; daycare is left out of that split because fewer than 100 of its reviews did. Complaints come from the 280 reviews with three stars or fewer and reflect what owners wrote.",
      "**Websites.** We checked the home page and up to seven service or pricing pages on 634 websites: 298 trainers, 119 boarding and daycare, 215 groomers and 2 pet sitters. Automated checks can miss some features, so these shares are minimums.",
      "**Prices.** Prices come from the businesses' own websites, counted once per business. Number of businesses: daycare 117, boarding 135, grooming 60, private training 47, group classes 44, board and train 43.",
      "**Advertising.** Figures come from US dog business Google and Meta ad accounts we've worked on in 2025 and 2026. Leads are those reported by Google and Meta. The $35 Google Search figure is from our best-performing dog training account.",
      "**About.** This report was compiled by BrandAlly, a marketing agency that works with dog businesses. No business or reviewer is named."
    ],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "sources": {
    "id": "sources",
    "heading": "Sources",
    "p": [],
    "list": [],
    "tables": [],
    "sub": {}
  },
  "cite": {
    "id": "cite",
    "heading": "How to cite this report",
    "p": [
      "BrandAlly (2026). Dog Business Marketing Statistics 2027: Training, Daycare, Boarding and Grooming. https://brandally.net/dog-business-marketing-statistics"
    ],
    "list": [],
    "tables": [],
    "sub": {}
  }
};

export const REPORT_FAQ: { q: string; a: string }[] = [
  {
    "q": "How many Google reviews do top dog trainers have?",
    "a": "In our study of 50 large US cities, dog trainers in the top 3 Google Maps positions had a median of 182 reviews. Trainers in position 4 and below had a median of 90."
  },
  {
    "q": "How many US households own a dog?",
    "a": "According to the AVMA, 43.7% of US households, about 58.9 million, owned a dog in 2026."
  },
  {
    "q": "How big is the US pet services market?",
    "a": "Americans spent $14.3 billion on pet services outside veterinary care in 2025, including pet insurance, and APPA projects $14.9 billion for 2026."
  },
  {
    "q": "Do people use ChatGPT to find local businesses?",
    "a": "Yes. In 2026, 45% of consumers told BrightLocal they had used ChatGPT or another AI tool for local business recommendations, up from 6% a year earlier."
  },
  {
    "q": "What do dog owners worry about before they book?",
    "a": "Of the 685 reviews in our study that mentioned a worry, 37% were about a bad experience with another business, 21% about leaving the dog and 10% about price."
  },
  {
    "q": "What do dog owners complain about most?",
    "a": "Poor communication, which came up in 48% of the 280 critical reviews we read. A poor result followed at 39%, and a dog getting hurt or sick at 34%."
  },
  {
    "q": "How much does board and train cost?",
    "a": "In December 2026, the median price published on business websites in our study was $2,700. The middle half of businesses charged between $2,095 and $3,600."
  },
  {
    "q": "How much does dog daycare cost per day?",
    "a": "A full day of daycare cost $38 at the median, and the middle half of businesses charged between $32 and $50."
  },
  {
    "q": "How much does a dog training lead cost?",
    "a": "In the US dog business Google and Meta ad accounts we've worked on in 2025 and 2026, a training lead cost $19.48 on Facebook and Instagram (4,615 leads) and $31.44 on Google Local Services Ads (2,714 leads). Our best-performing Google Search account for dog training paid $35 per lead (108 leads, 2026)."
  }
];
