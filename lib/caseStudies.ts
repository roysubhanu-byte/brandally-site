// Full case studies, rendered at /case-studies/[slug].
// Every number traces to a screenshot in public/images/case-studies or the
// original decks in clients/brandally (proof-pack, case-study-src). Brand
// names stay private; agency labels are blurred in screenshots.

export type CaseStudy = {
  slug: string;
  brand?: string;
  logo?: string;
  label: string; // eyebrow: sector · channel · window
  title: string;
  seoTitle: string; // niche-only document title, no client brand name
  metaDescription: string; // niche-only meta description, no client brand name
  lede: string;
  stats: { v: string; l: string }[];
  facts: { k: string; v: string }[];
  relatedServices: { label: string; href: string }[]; // contextual links to the matching money pages
  situation: { title: string; body: string };
  broken: { title: string; items: { t: string; d: string }[] };
  method: { title: string; items: { t: string; d: string }[] };
  finding: string;
  result: { title: string; body: string };
  table?: { head: [string, string, string]; rows: [string, string, string][]; note?: string };
  proof: { src: string; caption: string }[];
};

export const CASE_STUDY_PAGES: CaseStudy[] = [
  {
    slug: "baby-formula",
    relatedServices: [
      { label: "D2C ecommerce paid media", href: "/d2c" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Baby Formula D2C Brand Case Study: 60% More Orders",
    metaDescription:
      "Baby formula D2C brand case study: website orders rose from 179 to 286 a day, up 60% in one month, after waste, tracking and the landing page were fixed.",
    brand: "Munchkin",
    logo: "/images/logos/munchkin.svg",
    label: "D2C · Baby products · Meta + Shopify · Jun to Aug 2026",
    title: "60% more orders a day, in one month",
    lede:
      "A US baby brand sold in big-box retail, with a busy online store and a new infant formula line that was burning cash. We fixed the waste and tracking first, gave every campaign one job, rewrote the offer for each type of parent, then rebuilt the landing page.",
    stats: [
      { v: "179 → 286", l: "Website orders a day, July to August" },
      { v: "1.64% → 2.79%", l: "Store conversion rate" },
      { v: "$13,134", l: "Zero-sale Meta spend cut in week one" },
    ],
    facts: [
      { k: "Client", v: "US baby brand, online + retail" },
      { k: "Sector", v: "D2C baby products and formula" },
      { k: "Period", v: "Jun to Aug 2026" },
      { k: "Channels", v: "Meta Ads, Shopify landing page" },
    ],
    situation: {
      title: "Most revenue came through retail. The website had to prove the ads worked.",
      body: "Cups, bottles and feeding gear, sold in big-box stores and on their own Shopify site. In 2026 they also launched an organic infant formula, starting from zero. We ran paid media for both the main store and the formula line, with Meta as the main engine.",
    },
    broken: {
      title: "What was broken",
      items: [
        { t: "$13,134 for zero sales", d: "A formula traffic campaign bought 47,302 landing page views at $0.28 each. Not one purchase." },
        { t: "$219.62 per formula sale", d: "$77,307 of Meta spend for 352 purchases on the new formula line, Jun 1 to Jul 29." },
        { t: "$337 per subscriber", d: "The subscription campaign spent $6,749 to get 20 sign-ups." },
        { t: "Platforms over-counting", d: "Meta's pixel reported about 4.8x the sales Shopify recorded. Budget was following numbers that weren't real." },
      ],
    },
    method: {
      title: "Stop the waste, give every campaign one job, then fix the page",
      items: [
        { t: "Killed the zero-sale campaign", d: "The $13,134 traffic campaign went off in week one. Every campaign was switched to buy purchases, not clicks." },
        { t: "Shopify became the scorecard", d: "With the pixel over-counting 4.8x, every call got checked against real Shopify orders." },
        { t: "One job per campaign", d: "Top of funnel reached parents in the buying window. Cold sales campaigns won the first order, one per product line. Retargeting closed visitors. Subscription and email made it a habit." },
        { t: "A different reason to buy for each parent", d: "The pregnant mom reading labels got \"10 ingredients shared with breastmilk\". The tired new mom got \"gentle on tummy, try one can first\". The offer moved from a one-time BOGO to \"try one can, get one free\" on subscription." },
        { t: "One page, one offer, one button", d: "Hero shows mom and baby, not a product grid. Proof right under the headline: 4.7 stars from 178 reviews. Everything else got cut." },
      ],
    },
    finding: "Fewer visitors, 60% more orders a day. The page and the offer did more than extra budget would have.",
    result: {
      title: "More orders from less traffic",
      body: "July to August, website orders went from 179 a day to 286 while visitors fell 6%. Add-to-cart rose from 6.15% to 9.02% and store conversion from 1.64% to 2.79%. The first test of the new page and offer brought 38 sales at $9.37 each (Meta-reported). Orders, conversion and visitors are from Shopify.",
    },
    table: {
      head: ["Shopify, online store", "July", "Aug 1 to 26"],
      rows: [
        ["Visitors a day", "10,906", "10,242"],
        ["Added to cart", "6.15%", "9.02%"],
        ["Reached checkout", "3.86%", "7.31%"],
        ["Conversion rate", "1.64%", "2.79%"],
        ["Orders a day", "179", "286"],
      ],
    },
    proof: [
      { src: "/images/case-studies/baby-formula-1.jpg", caption: "Shopify conversion funnel, July 1 to 31, 2026: 1.64%" },
      { src: "/images/case-studies/baby-formula-2.jpg", caption: "Shopify conversion funnel, August 1 to 26, 2026: 2.79%" },
      { src: "/images/case-studies/baby-formula-3.jpg", caption: "Shopify net sales, formula products, May to mid-August 2026" },
    ],
  },
  {
    slug: "sports-games",
    relatedServices: [
      { label: "D2C ecommerce paid media", href: "/d2c" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Sports Games D2C Brand Case Study: New Customers $65 to $25",
    metaDescription:
      "Sports games D2C brand case study: cost per new customer fell from $65 to $25 in the first 2 months, after Meta was rebuilt to find new customers.",
    brand: "Strat-O-Matic",
    logo: "/images/logos/strat-o-matic.svg",
    label: "D2C · Sports games · Meta · Sep to Dec 2025",
    title: "New customers from $65 to $25, in our first 2 months",
    lede:
      "A 60-year-old sports simulation games brand. Loyal fans kept buying, so the account looked healthy. But 9 in 10 orders came from people who'd bought before. We gave Meta one job: find new customers.",
    stats: [
      { v: "$65 → $25", l: "Cost per new customer" },
      { v: "330 → 810", l: "New customers in 2 months" },
      { v: "Same spend", l: "About $21.5K before, $20.7K after" },
    ],
    facts: [
      { k: "Client", v: "US games brand, 60 years old" },
      { k: "Sector", v: "D2C sports simulation games" },
      { k: "Period", v: "Sep to Dec 2025" },
      { k: "Channels", v: "Meta Ads" },
    ],
    situation: {
      title: "The account looked great. It wasn't growing.",
      body: "Fans manage teams and replay whole seasons with real player stats, on board, computer and online formats. Repeat buyers carry most of the revenue, which is great for the business and easy to mistake for ads working.",
    },
    broken: {
      title: "What we walked into",
      items: [
        { t: "330 new customers in 2 months", d: "3,107 repeat orders and 330 new ones, Sep to Oct. 9 in 10 orders came from people who'd already bought." },
        { t: "$65.24 per new customer", d: "About $21.5K of ad spend for 330 first-time buyers." },
        { t: "An 11.48 ROAS that hid it", d: "Blended ROAS counted $247K of revenue, most of it from repeat buyers who'd have come back anyway." },
        { t: "$27,966 from new customers", d: "That's the part of revenue the ads actually added. About 11% of the total." },
      ],
    },
    method: {
      title: "Pay Meta for new customers, nothing else",
      items: [
        { t: "Score Meta on new customers", d: "Repeat buyers come back through email and search. The target became cost per new customer." },
        { t: "Keep spend flat until the cost drops", d: "About $21K went in, the same as the 2 months before. Adding budget first would have hidden whether the fix worked." },
        { t: "Rebuild structure and creative", d: "The account was half-run. We rebuilt it from campaign structure down to the ads, built to reach people who'd never bought." },
        { t: "Check every number in the store data", d: "Meta reported 4.6X for these months. We judged on new customers and first-order revenue in the store dashboard instead." },
      ],
    },
    finding: "A high ROAS from repeat buyers can hide an account that isn't growing. Cost per new customer is the number that tells the truth.",
    result: {
      title: "Same spend, 2.5x the new customers",
      body: "Nov to Dec is their busy season, so total revenue would rise anyway. That's why we lead with cost per new customer. Ads cost more in Q4, not less, and it still fell 61%.",
    },
    table: {
      head: ["Store dashboard", "Sep to Oct", "Nov to Dec"],
      rows: [
        ["Ad spend (approx.)", "$21.5K", "$20.7K"],
        ["New customers", "330", "810"],
        ["Cost per new customer", "$65.24", "$25.51"],
        ["Revenue from new customers", "$27,966", "$66,248"],
        ["Total revenue", "$247,110", "$429,733"],
      ],
      note: "Spend = cost per new customer x new customers, which matches Meta's own spend for Nov to Dec.",
    },
    proof: [
      { src: "/images/case-studies/sports-games-1.jpg", caption: "Customer dashboard, Sep 1 to Oct 31 2025: 330 new, $65.24 per new customer" },
      { src: "/images/case-studies/sports-games-2.jpg", caption: "Same dashboard, Nov 1 to Dec 31 2025: 810 new, $25.51 per new customer" },
    ],
  },
  {
    slug: "ski-apparel",
    relatedServices: [
      { label: "D2C ecommerce paid media", href: "/d2c" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Ski Apparel D2C Brand Case Study: Meta ROAS 1.79X to 3.41X",
    metaDescription:
      "Ski apparel D2C brand case study: Meta ROAS rose from 1.79X to 3.41X on 10x the spend, after losing ad sets were cut and seasonal budget was pushed.",
    brand: "Powder Addicts",
    logo: "/images/logos/powder-addicts.png",
    label: "D2C · Ski apparel & home goods · Meta + Google · May to Dec 2025",
    title: "ROAS from 1.79X to 3.41X, on 10x the spend",
    lede:
      "A US brand making blankets and home goods from real ski trail maps. Meta was stuck at 1.79X on about $1.5K a month, with half the ad sets selling nothing. We cut those, backed the ones that sold, and pushed spend when ski season started.",
    stats: [
      { v: "1.79X → 3.41X", l: "Meta ROAS in 100 days" },
      { v: "$1.5K → $14.5K", l: "Meta spend a month" },
      { v: "$249K", l: "Shopify sales, Sep 1 to Dec 11" },
    ],
    facts: [
      { k: "Client", v: "US ski brand, home goods" },
      { k: "Sector", v: "D2C gifts and home goods" },
      { k: "Period", v: "May to Dec 2025" },
      { k: "Channels", v: "Meta Ads, Google Search" },
    ],
    situation: {
      title: "A seasonal gift, bought to remember a mountain",
      body: "People buy in autumn and before Christmas, which shaped every budget call we made.",
    },
    broken: {
      title: "What was broken",
      items: [
        { t: "180 purchases in 4 months", d: "About 45 a month, $10,616 in Meta-reported sales at 1.79X, May 1 to Aug 31." },
        { t: "5 of 10 ad sets sold nothing", d: "Bid caps, bid limits and value bidding on small audiences split a small budget that never got enough sales to learn." },
        { t: "Paying up to $34.72 per 1,000 people", d: "Some ad sets paid three times the account's $10.89 average to reach people, with zero sales." },
        { t: "No search to catch demand", d: "Google wasn't running. People who saw the ads and searched later landed on someone else's ad." },
      ],
    },
    method: {
      title: "Fewer ad sets, more money where it sold",
      items: [
        { t: "Cut what wasn't selling", d: "The zero-sale ad sets went off. The budget went into 4 ad sets, all buying purchases, with no bid caps choking delivery." },
        { t: "Back the winner hard", d: "The best ad set got $450 a day and brought 645 sales at 3.37X." },
        { t: "Spend when the buyers show up", d: "Summer sales cost too much for a ski gift. We held spend low until the season, then raised it as buyers came in." },
        { t: "Add Google search", d: "$13.4K on Google search caught the people Meta had made curious: 637 conversions at 6.1X, Google-reported." },
      ],
    },
    finding: "Meta spend went up almost 10x a month and ROAS still nearly doubled, because the money went in when the buyers were there.",
    result: {
      title: "100 days in the store data",
      body: "$240K in order sales on $62.8K total ad spend, a $35 blended CAC and $69K contribution profit (31% margin). Each Meta sale cost more than before ($33 to $42), but orders were worth more than twice as much ($59 to $144).",
    },
    table: {
      head: ["Meta, then store", "May to Aug", "Sep 1 to Dec 11"],
      rows: [
        ["Meta spend a month (approx.)", "$1.5K", "$14.5K"],
        ["Meta purchases", "180", "1,165"],
        ["Meta ROAS", "1.79X", "3.41X"],
        ["Sales value per Meta purchase", "$59", "$144"],
        ["Shopify sales", "", "$249,389"],
      ],
    },
    proof: [
      { src: "/images/case-studies/ski-apparel-1.jpg", caption: "Meta Ads Manager, May 1 to Aug 31 2025: 180 purchases at 1.79X" },
      { src: "/images/case-studies/ski-apparel-2.jpg", caption: "Meta Ads Manager, Sep 1 to Dec 11 2025: 1,165 purchases at 3.41X" },
      { src: "/images/case-studies/ski-apparel-3.jpg", caption: "Store dashboard, Sep 1 to Dec 11 2025: $240K order sales, $35 blended CAC" },
      { src: "/images/case-studies/ski-apparel-4.jpg", caption: "Shopify total sales, Sep 1 to Dec 11 2025: $249,389" },
      { src: "/images/case-studies/ski-apparel-5.jpg", caption: "Google Ads, Sep 1 to Dec 10 2025: 637 conversions on $13.4K" },
    ],
  },
  {
    slug: "dog-products",
    relatedServices: [
      { label: "Dog brand paid media", href: "/dog-training" },
      { label: "D2C ecommerce paid media", href: "/d2c" },
    ],
    seoTitle: "Dog Products D2C Brand Case Study: Meta ROAS 1.51X to 3.09X",
    metaDescription:
      "Dog products D2C brand case study: Meta ROAS rose from 1.51X to 3.09X with 55% more spend, after losing ad sets were cut and new ads were tested.",
    brand: "Heather's Heroes",
    logo: "/images/logos/heathers-heroes.png",
    label: "D2C · Dog training products · Meta · Jul to Dec 2025",
    title: "ROAS from 1.51X to 3.09X, with 55% more spend",
    lede:
      "A dog training brand selling no-pull tools and training programs. Meta was stuck at 1.51X, with one ad set carrying the account and two losing money. We cut the losers, built more ads that sell, and raised spend only while cost per sale kept falling.",
    stats: [
      { v: "1.51X → 3.09X", l: "Meta ROAS, quarter on quarter" },
      { v: "$37 → $19.39", l: "Cost per purchase" },
      { v: "$182.5K", l: "Shopify sales, Oct to Dec 2025" },
    ],
    facts: [
      { k: "Client", v: "US dog training brand" },
      { k: "Sector", v: "D2C dog products" },
      { k: "Period", v: "Jul to Dec 2025" },
      { k: "Channels", v: "Meta Ads" },
    ],
    situation: {
      title: "Low order value, so every dollar of cost per sale matters",
      body: "A brand started by a professional dog trainer, selling no-pull tools and training programs for owners and dog pros. Orders run around $45 to $55. There's not much room after product and shipping.",
    },
    broken: {
      title: "What was broken",
      items: [
        { t: "1.51X on about $33.7K", d: "$50,877 in Meta-reported sales for 914 purchases, Jul 1 to Sep 30." },
        { t: "About $37 per sale on a $56 order", d: "Cost per purchase took two-thirds of the order." },
        { t: "Two ad sets losing money", d: "One at 0.30X, one at 0.93X. Every dollar in them came back as less than a dollar." },
        { t: "One ad set carried the account", d: "631 of 914 purchases (69%) came from one ad set at 1.58X. Any dip there hit the whole month." },
      ],
    },
    method: {
      title: "Cut the losers, then spend more in steps",
      items: [
        { t: "Turn off what loses money", d: "The 0.30X and 0.93X ad sets went off. Their budget moved to the ads that were selling." },
        { t: "More than one ad that sells", d: "Four ads now sell above 2.7X, the best at 5.35X. One dip doesn't sink the month." },
        { t: "Raise spend only while it holds", d: "Budget went up in steps, and only while cost per sale kept falling. Spend rose about 55% over the quarter." },
        { t: "Judge on store profit", d: "Low order value means ROAS can look fine while the business loses money. We tracked contribution profit per order in the store data." },
      ],
    },
    finding: "Oct to Dec includes Black Friday, when ad prices go up, not down. Cost per sale still halved while spend went up 55%.",
    result: {
      title: "The quarter in the store data",
      body: "$52.7K of Meta spend, a $26 blended CAC and $35K contribution profit at a 24% margin. Shopify recorded $182,518 in sales for Oct 1 to Dec 30.",
    },
    table: {
      head: ["Meta, then store", "Jul to Sep", "Oct to Dec"],
      rows: [
        ["Meta spend (approx.)", "$33.7K", "$52.7K"],
        ["Meta ROAS", "1.51X", "3.09X"],
        ["Cost per purchase", "$37", "$19.39"],
        ["Meta purchases (approx.)", "914", "2,700"],
        ["Shopify sales", "", "$182,518"],
      ],
    },
    proof: [
      { src: "/images/case-studies/dog-products-1.jpg", caption: "Meta Ads Manager, Jul 1 to Sep 30 2025: 914 purchases at 1.51X" },
      { src: "/images/case-studies/dog-products-2.jpg", caption: "Meta Ads Manager, Oct 1 to Dec 31 2025: $19.39 per purchase at 3.09X" },
      { src: "/images/case-studies/dog-products-3.jpg", caption: "Store dashboard, Oct to Dec 2025: $26 blended CAC, $52.7K Meta spend" },
      { src: "/images/case-studies/dog-products-4.jpg", caption: "Shopify total sales, Oct 1 to Dec 30 2025: $182,518" },
    ],
  },
  {
    slug: "dog-local",
    relatedServices: [
      { label: "Dog training marketing", href: "/dog-training" },
      { label: "Local service paid media", href: "/local" },
    ],
    seoTitle: "Dog Daycare & Training Facility Case Study: 1,240 Conversions",
    metaDescription:
      "Dog daycare and training facility case study: 1,240 Google conversions at $11.09 each, after booking data, Performance Max on Maps and Meta were rebuilt.",
    brand: "All Paws Retreat",
    logo: "/images/logos/all-paws.png",
    label: "Local · Dog training & daycare · Google + Meta · Sep 2025 to Jun 2026",
    title: "1,240 Google conversions at $11.09",
    lede:
      "A local dog training and daycare facility that competitors outranked on the map. We wired Gingr booking data into Google, launched Performance Max on Search and Maps, then layered Meta from November.",
    stats: [
      { v: "1,240", l: "Google conversions in 10 months" },
      { v: "$11.09", l: "Cost per conversion" },
      { v: "118", l: "Meta training leads at $35.37" },
    ],
    facts: [
      { k: "Client", v: "Local dog training & daycare facility" },
      { k: "Sector", v: "Local services" },
      { k: "Period", v: "Sep 2025 to Jun 2026" },
      { k: "Channels", v: "Google Ads (PMax, Search), Meta Ads" },
    ],
    situation: {
      title: "A good facility nobody new could find",
      body: "Board & train, day training and daycare, with every booking running through Gingr, its booking software. Competitors owned the map, and the ad account was working against itself.",
    },
    broken: {
      title: "What was broken",
      items: [
        { t: "Fragmented campaigns", d: "A pile of disconnected Google campaigns, each pulling its own direction. No structure, no learning." },
        { t: "Gingr data went nowhere", d: "Bookings lived in Gingr. Google never saw them, so it had no idea what a paying customer looked like." },
        { t: "80% of budget on brand terms", d: "Paying to catch existing customers who were just looking up their next booking anyway." },
        { t: "Invisible on Maps", d: "High local competition, and they barely showed up as map ads or search ads where new owners look." },
      ],
    },
    method: {
      title: "Tracking first, then Maps, then Meta",
      items: [
        { t: "Wired Gingr into Google", d: "Fixed conversion tracking first. Every booking now teaches Google who to find more of." },
        { t: "Launched Performance Max", d: "One campaign covering Search and Maps at once. For a local business, Maps is the storefront." },
        { t: "Went after non-brand search", d: "A new campaign on what owners actually type: dog training near me, dog trainers, and more." },
        { t: "Layered Meta from November", d: "Creatives built on real owner frustrations. Training form leads went from zero to 20+ a month." },
      ],
    },
    finding: "Send the booking data to Google and stop paying mostly for your own brand name. That's where the new owners were.",
    result: {
      title: "315,264 local impressions at $0.69 a click",
      body: "Google Ads recorded 1,240.31 conversions at $11.09 each on $13,750.71 of spend (Sep 1, 2025 to Jun 30, 2026). Meta added 118 training form submissions at $35.37 each on $4,174.17 (Nov 1, 2025 to Jun 30, 2026).",
    },
    table: {
      head: ["Google Ads, all campaigns", "Metric", "Value"],
      rows: [
        ["Reach", "Impressions", "315,264"],
        ["Traffic", "Clicks · CTR", "19,906 · 6.31%"],
        ["Cost", "Avg. CPC", "$0.69"],
        ["Results", "Conversions · conv. rate (Google-reported)", "1,240.31 · 4.52%"],
        ["Efficiency", "Cost / conv. · total cost", "$11.09 · $13,750.71"],
      ],
    },
    proof: [
      { src: "/images/case-studies/dog-local-google.jpg", caption: "Google Ads, all campaigns, Sep 1 2025 to Jun 30 2026" },
      { src: "/images/case-studies/dog-local-meta.jpg", caption: "Meta training form leads, Nov 1 2025 to Jun 30 2026" },
    ],
  },
  {
    slug: "dog-board-train",
    relatedServices: [
      { label: "Dog training marketing", href: "/dog-training" },
      { label: "Local service paid media", href: "/local" },
    ],
    seoTitle: "Dog Board & Train Facility Case Study: CPL $21 to $15",
    metaDescription:
      "Dog board and train facility case study: Meta cost per lead from $21.44 to $14.62 with 52% more spend, and 955 leads in a quarter, up from 429.",
    brand: "Buck's Dog Training",
    label: "Local · Dog board & train · Meta · Apr to Sep 2026",
    title: "CPL from $21 to $15, with 52% more spend",
    lede:
      "This Virginia facility raised its Meta budget in June and got pricier leads, not more of them. In August the team launched new ads, led by a new video of the founder and a dog. That quarter brought 955 leads, up from 429 the quarter before.",
    stats: [
      { v: "955", l: "Leads, Jul to Sep (was 429)" },
      { v: "$14.62", l: "Cost per lead (was $21.44)" },
      { v: "+52%", l: "Ad spend, quarter on quarter" },
    ],
    facts: [
      { k: "Client", v: "Dog training facility, Virginia" },
      { k: "Sector", v: "Local services" },
      { k: "Period", v: "Apr to Sep 2026" },
      { k: "Channels", v: "Meta Ads" },
    ],
    situation: {
      title: "June: more spend, no more leads",
      body: "Owners leave their dog for a stay, and it comes home trained, on leash and off. Programs are advertised from $3,000. Nobody buys that from one ad, so Meta has one job here: get the right owner to ask for a call. CPL hit $27.15 in June, up from $19.52 in April and $18.10 in May.",
    },
    broken: {
      title: "What was holding it back",
      items: [
        { t: "CPL hit $27.15 in June", d: "June had the most spend of the three months and no more leads than April." },
        { t: "One video carried the account", d: "A founder video brought 186 of the 429 leads. When one ad does that much, a dip in it hits everything." },
        { t: "A third of spend went to $25 leads", d: "Two of the videos took 36% of the money and averaged $25.28 per lead." },
        { t: "Same video, twice the cost on a form", d: "The founder video got leads at $18.10 through the website and $37.46 through a Meta lead form." },
      ],
    },
    method: {
      title: "New video first, then move the money",
      items: [
        { t: "Film the founder again", d: "Her video was the best ad in spring. So August led with a new one: outside, close to the camera, dog in frame. It became the best ad of the quarter." },
        { t: "Make the offer concrete", d: "Two weeks, on leash to off leash. Come and see the facility, then decide. Easy to understand in one read." },
        { t: "Put the higher price in the ad", d: "The top ad in spring said \"starts from $1500\". The top ad in summer said \"starts from $3000\". CPL still came down." },
        { t: "Move budget to the cheaper route", d: "Website leads cost $13.13 and form leads $18.24 that quarter. By September, 96% of pet owner spend went to the website campaign." },
      ],
    },
    finding:
      "It wasn't cheaper reach. CPM was $21.54 in spring and $21.59 in summer. CTR went from 3.7% to 4.3%, and more of the clicks turned into leads. The new ads did the work.",
    result: {
      title: "The best new video: 504 leads at $11.28",
      body: "Ads launched in August and September brought 534 leads at $11.58, against $18.49 for the ads already running. The best new video alone brought 504 leads at $11.28 from Aug 13 to Sep 30, 53% of the quarter's leads. Leads as reported by Meta: they're enquiries, not booked dogs.",
    },
    table: {
      head: ["Meta, pet owner campaigns", "Apr to Jun", "Jul to Sep"],
      rows: [
        ["Ad spend", "$9,200", "$13,964"],
        ["Leads", "429", "955"],
        ["Leads a month", "143", "318"],
        ["Cost per lead", "$21.44", "$14.62"],
        ["CTR", "3.7%", "4.3%"],
        ["CPM", "$21.54", "$21.59"],
      ],
      note: "January to March had a lower CPL, $9.77, on 44% less spend and a different mix of campaigns. A separate campaign aimed at dog trainers ($1,136, 76 leads, September) is left out.",
    },
    proof: [
      { src: "/images/case-studies/dog-board-train-ads.jpg", caption: "The real ads. Left: the August founder video, 504 leads at $11.28. Then the spring ads: founder video ($18.10), testimonials ($25.72), trainer video ($24.67)" },
      { src: "/images/case-studies/dog-board-train-1.jpg", caption: "Every ad that ran, Meta Ads, Apr 1 to Jun 30 2026" },
      { src: "/images/case-studies/dog-board-train-2.jpg", caption: "Cost per lead by month, Meta, Apr to Sep 2026" },
      { src: "/images/case-studies/dog-board-train-3.jpg", caption: "Quarter before vs quarter after, Meta pet owner campaigns" },
    ],
  },
  {
    slug: "coaching",
    relatedServices: [
      { label: "B2B SaaS paid media", href: "/b2b" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Nursing Coaching Program Case Study: $1.47M Closed-Won",
    metaDescription:
      "Nursing coaching program case study: $1.47M closed-won from $293K of Meta spend in 6 months, after the audience was split into separate nurse segments.",
    brand: "Nurse Life Coach Academy",
    logo: "/images/logos/nlca.png",
    label: "High-ticket · Nurse coaching certification · Meta · Jan to Jun 2026",
    title: "$1.47M closed-won from $293K of Meta spend, in 6 months",
    lede:
      "A $4,000 coaching certification sold to nurses is a trust sale, not an impulse buy. The bet: \"nurses\" wasn't one audience, and treating it as one was what capped the account.",
    stats: [
      { v: "5.05x", l: "Closed-won revenue / Meta spend" },
      { v: "$829", l: "Cost per customer on a $4,184 average order" },
      { v: "$1.47M", l: "Closed-won, 353 deals in HubSpot" },
    ],
    facts: [
      { k: "Client", v: "Nurse coaching program" },
      { k: "Sector", v: "High-ticket education" },
      { k: "Period", v: "Jan to Jun 2026" },
      { k: "Channels", v: "Meta Ads, persona-matched landing pages" },
    ],
    situation: {
      title: "The two ways high-ticket funnels die",
      body: "A burned-out nurse makes a $4,000 decision carefully. High-ticket education funnels on Meta usually die one of two ways: creative that speaks to everyone and moves no one, or a cost per customer that eats the margin. This account risked both.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "\"Nurses\" is not one audience", d: "A nurse of 20 years facing burnout, a younger nurse looking for side income, and a nurse already coaching informally respond to different stories." },
        { t: "Generic creative was the real cost problem", d: "If each segment got its own angle and its own page, conversion should rise enough to hold cost per customer at scale." },
      ],
    },
    method: {
      title: "One funnel per story, tested continuously",
      items: [
        { t: "Segment-level creative testing", d: "Each nurse segment got its own creative angles, tested continuously rather than in one-off batches. 39 campaigns over the period." },
        { t: "Persona-matched landing pages", d: "The page continued the exact story the ad started, per segment, instead of routing everyone to one generic page." },
        { t: "Funnel rebuilt end to end", d: "From cold guide downloads through the booked advisor call to enrollment, so spend could scale without audience fatigue." },
      ],
    },
    finding: "At $4,000 a seat, the ad's job isn't to sell. It's to make the right nurse feel found.",
    result: {
      title: "The economics held while scaling",
      body: "$292,703 of Meta spend over six months. HubSpot shows 2,855 advisor calls booked, 891 completed and 353 closed-won deals worth $1,477,096. That's $829 per customer against a $4,184 average order.",
    },
    proof: [
      { src: "/images/case-studies/coaching-1.jpg", caption: "Meta Ads Manager: $292,703 across 39 campaigns. Client name blurred." },
      { src: "/images/case-studies/coaching-2.jpg", caption: "HubSpot, Jan 1 to Jun 22 2026: 353 closed-won deals, $1,477,096. Agency labels blurred." },
    ],
  },
  {
    slug: "fitness-coaching",
    relatedServices: [
      { label: "B2B SaaS paid media", href: "/b2b" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Veteran Fitness Coaching Case Study: Meta DM Leads from $4.53",
    metaDescription:
      "Veteran fitness coaching case study: Meta DM leads from $4.53, after CRM data was cleaned, the offer was rewritten for veterans and Meta was rebuilt.",
    brand: "Body Ops",
    logo: "/images/logos/body-ops.png",
    label: "Coaching · Veteran fitness · Meta · Jan to Jun 2026",
    title: "Meta DM leads from $4.53 for a veteran fitness program",
    lede:
      "Online fitness coaching for military veterans, most of them fighting low testosterone. The funnel was built for everyone, the CRM was a mess, and the budget was leaking. We cleaned the data, rewrote the offer for veterans, and rebuilt Meta around them.",
    stats: [
      { v: "$4.53", l: "Lowest cost per Meta DM lead" },
      { v: "792", l: "DM leads from two live campaigns, $6.47 blended" },
      { v: "1,270", l: "Ads tested to find the winners" },
    ],
    facts: [
      { k: "Client", v: "Veteran fitness coaching" },
      { k: "Sector", v: "Online coaching" },
      { k: "Period", v: "Jan to Jun 2026" },
      { k: "Channels", v: "Meta Ads, local service ads" },
    ],
    situation: {
      title: "A veteran's body, drive and routine back. Not a generic workout plan.",
      body: "So the marketing had to sound like it was written by someone who gets that, not a regular gym brand.",
    },
    broken: {
      title: "What was broken",
      items: [
        { t: "Messy CRM, zero attribution", d: "Duplicate records everywhere. Nobody could say which ad or channel produced a paying lead." },
        { t: "A landing page for everyone", d: "Generic fitness copy. No mention of the veteran, the low-T fight, or a reason to act now." },
        { t: "No local lead engine", d: "High-intent local searches went straight to competitors." },
        { t: "Budget leaking on Meta", d: "Broad targeting, climbing costs, creative that didn't speak to the guy reading it." },
      ],
    },
    method: {
      title: "Clean data, a sharper offer, then test hard",
      items: [
        { t: "Cleaned the CRM, fixed attribution", d: "Deduped the data and tied every lead to its true source. Spend now follows what works." },
        { t: "Rewrote the page and the offer", d: "Messaging built for veterans with low T, not the general gym crowd." },
        { t: "Launched local service ads", d: "To catch the high-intent local searches that had been going to competitors." },
        { t: "Tested, then scaled", d: "1,270 ads across 275 campaigns. Losers cut, winners kept." },
      ],
    },
    finding: "The cheapest lead came from the ad that sounded most like a veteran talking to another veteran.",
    result: {
      title: "Two live campaigns, 792 DM leads",
      body: "The \"New DM ads\" campaign brought 136 Meta DM conversations at $4.53 each. \"Female Banners\" brought 656 at $6.88. Together: 792 conversations for $5,126, or $6.47 each (Meta-reported, Jan 1 to Jun 22 2026).",
    },
    proof: [
      { src: "/images/case-studies/fitness-coaching-1.jpg", caption: "Meta campaigns, Jan 1 to Jun 22 2026: 136 at $4.53 and 656 at $6.88" },
      { src: "/images/case-studies/fitness-coaching-2.jpg", caption: "Meta ad-level view: 1,270 ads tested" },
    ],
  },
  {
    slug: "construction-tech",
    relatedServices: [
      { label: "B2B SaaS paid media", href: "/b2b" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Construction Tech B2B Case Study: $1M Closed-Won",
    metaDescription:
      "Construction tech B2B case study: $1M closed-won from a $1.5M pipeline in 11 months, from a demand gen and ABM plan the internal team executed.",
    brand: "The Rollout Crew",
    logo: "/images/logos/rollout-crew.png",
    label: "B2B · Construction tech consulting · Google Ads + ABM · 2025",
    title: "$1M closed-won from a $1.5M pipeline, in 11 months",
    lede:
      "No lead nurturing and no clear sales process. We designed the demand gen and ABM plan: channel mix, campaign structure and budget. The internal team executed it. The test was whether the strategy worked without its author in the account every day.",
    stats: [
      { v: "72", l: "SQLs from about $50K of Google Ads spend" },
      { v: "$1.08M", l: "Closed-won revenue, 32 deals" },
      { v: "$1.57M", l: "Pipeline in deals created" },
    ],
    facts: [
      { k: "Client", v: "Construction tech consulting firm" },
      { k: "Sector", v: "B2B construction technology" },
      { k: "Period", v: "Jan to Dec 2025" },
      { k: "Channels", v: "Google Ads, ABM targeting layer" },
    ],
    situation: {
      title: "A practical category, allergic to SaaS playbooks",
      body: "Construction-tech buyers are practical, sales cycles run long, and generic SaaS playbooks miss. The company needed a paid program that produced sales-qualified pipeline, not form fills, and a plan the internal team could run themselves.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "The risk was structure, not targeting", d: "Construction-tech search demand is specific and high-intent. If the channel mix, campaign architecture and budget thresholds were designed right, a capable internal team could run them." },
        { t: "If it failed, the problem was the plan", d: "Not the people. So the plan had to be documented well enough to run without us in the account daily." },
      ],
    },
    method: {
      title: "Architecture, documented to be run by someone else",
      items: [
        { t: "Channel mix", d: "Where Google Ads earns its budget in this category and what each campaign type's job is." },
        { t: "Campaign structure", d: "Search intent mapped to campaigns and ad groups, with ABM-style targeting layered on top for named accounts." },
        { t: "Budget plan", d: "Spend allocation with clear thresholds for scaling up or cutting." },
        { t: "Handoff", d: "The internal team ran execution against the documented plan, with sales and marketing working off the same SQL definition." },
      ],
    },
    finding: "A strategy that only works with its author in the room isn't a strategy. It's a dependency.",
    result: {
      title: "The plan survived the handoff",
      body: "HubSpot for Jan 1 to Dec 17, 2025: 1,317 contacts, 64 MQLs, 72 SQLs, 58 deals created worth $1,567,173, and 32 closed-won deals worth $1,080,684.",
    },
    proof: [
      { src: "/images/case-studies/construction-tech-1.jpg", caption: "HubSpot marketing dashboard, Jan 1 to Dec 17 2025. Brand covered." },
    ],
  },

  {
    slug: "proptech-saas",
    relatedServices: [
      { label: "B2B SaaS paid media", href: "/b2b" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "PropTech B2B SaaS Case Study: ARR from $410K to $1.23M",
    metaDescription:
      "PropTech B2B SaaS case study: ARR grew from $410K to $1.23M and MQL-to-demo rose from 13% to 55%, after an inbound rebuild with LinkedIn ABM and Google.",
    brand: "Pest Share",
    logo: "/images/logos/pest-share.svg",
    label: "B2B SaaS · PropTech · LinkedIn ABM + Google · 2024 to Q1 2026",
    title: "ARR from $410K to $1.23M, after an inbound rebuild",
    lede:
      "In 2024, only 13 of every 100 marketing leads booked a demo. Before changing anything, the question was whether the campaigns were broken or aimed at the wrong buyer. The answer decided everything that followed.",
    stats: [
      { v: "13% → 55%", l: "MQL-to-demo rate, 2024 vs 2025 to Q1 2026" },
      { v: "$410K → $1.23M", l: "ARR in 12 months, about 23% above target" },
      { v: "$4.92M", l: "ABM-engaged pipeline on $21K LinkedIn spend" },
    ],
    facts: [
      { k: "Client", v: "B2B SaaS for property managers" },
      { k: "Sector", v: "PropTech" },
      { k: "Period", v: "2024 to Q1 2026" },
      { k: "Channels", v: "LinkedIn Ads (ABM), Google Search" },
    ],
    situation: {
      title: "Healthy lead volume, terrible CRM",
      body: "The company sells pest-control coverage software to property management companies. Lead volume looked fine on paper and terrible in HubSpot: a 13% MQL-to-demo rate meant sales spent most of its time disqualifying. The brief was blunt: fix lead quality, then grow.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "The campaigns weren't broken", d: "Sensible structure, reasonable costs, no tracking gaps. Tearing it down blind would have thrown away working machinery." },
        { t: "The targeting was aimed at the wrong buyer", d: "Ads and pages spoke to a generic property manager, not the person who feels the pest problem and buys software to fix it." },
      ],
    },
    method: {
      title: "Rebuild the go-to-market from the ICP up",
      items: [
        { t: "Research first", d: "Who at a property management company feels the problem, the words they use, and the objections that kill deals. Every ad and page was rewritten around those before new spend went out." },
        { t: "LinkedIn Ads (ABM)", d: "Account-based campaigns against a defined target list, with account-level attribution and pipeline truth in HubSpot." },
        { t: "Google Search", d: "Intent capture rebuilt on the same messaging, so the click and the page told one story." },
        { t: "Landing pages and nurture", d: "Weekly creative testing on pages that held 4 to 6% conversion through scaling, plus full-funnel email so not-ready leads didn't leak." },
      ],
    },
    finding: "The 2024 problem wasn't traffic. It was who the ads were talking to.",
    result: {
      title: "Hypothesis confirmed, then compounded",
      body: "MQL-to-demo climbed from 13% to 55% and held through Q1 2026. Closed-won revenue rose 264% year on year in HubSpot. The LinkedIn ABM layer engaged target accounts representing $4.92M in open pipeline on $21K of spend over seven months. ARR grew from $410K to $1.23M.",
    },
    proof: [
      { src: "/images/case-studies/proptech-saas-1.jpg", caption: "HubSpot: MQL-to-demo rate by month, from the 2024 lows through the rebuild" },
      { src: "/images/case-studies/proptech-saas-2.jpg", caption: "Account-level attribution: $4.92M influenced pipeline on $21,145 ad spend" },
      { src: "/images/case-studies/proptech-saas-3.jpg", caption: "HubSpot: closed-won this year vs last, up 264%" },
      { src: "/images/case-studies/proptech-saas-4.jpg", caption: "LinkedIn Campaign Manager: conversions synced from HubSpot stages. Agency label blurred." },
    ],
  },
  {
    slug: "ai-notetaker-saas",
    relatedServices: [
      { label: "B2B SaaS paid media", href: "/b2b" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "AI Notetaker SaaS Case Study: Brand Signups $50 to Under $10",
    metaDescription:
      "AI notetaker SaaS case study: brand signup cost fell from $50 to under $10 in 3 weeks, after brand search was won back from competitors on Google.",
    brand: "Fathom",
    logo: "/images/logos/fathom.svg",
    label: "B2B SaaS · AI notetaker · Google Search · US, UK, CA, AU",
    title: "Brand signups from $50 to under $10, in 3 weeks",
    lede:
      "People searching for the product by name were landing on competitors. The first question wasn't how to grow. It was why the company's own demand cost $50 a signup to capture.",
    stats: [
      { v: "<10% → 80–90%", l: "Brand impression share, 4 markets" },
      { v: "$50 → <$10", l: "Cost per signup on brand, in 3 weeks" },
      { v: "$210 → $80", l: "Cost per signup on non-brand, in 2 months" },
    ],
    facts: [
      { k: "Client", v: "Top-5 AI notetaker on G2" },
      { k: "Sector", v: "B2B SaaS, meeting intelligence" },
      { k: "Markets", v: "US, UK, Canada, Australia" },
      { k: "Channels", v: "Google Search (brand + non-brand)" },
    ],
    situation: {
      title: "A contested category, starting with your own name",
      body: "Zoom, Otter and Fireflies contest every keyword in this category, including each other's brand names. When we took over Google Search, the brand's own terms showed under 10% impression share, and brand signups cost $50 each.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "Competitors were pricing the brand's own demand", d: "Auction insights showed the problem wasn't demand, it was ownership of the branded traffic." },
        { t: "Non-brand can't work until that stops", d: "Launching non-brand first would have poured budget into a leaking account." },
      ],
    },
    method: {
      title: "Defense first, then offense",
      items: [
        { t: "Brand defense", d: "Brand campaigns rebuilt market by market across the US, UK, Canada and Australia: structure, match types and ad copy." },
        { t: "Non-brand entry", d: "With the base secured, non-brand search went into head terms contested by companies with far bigger budgets." },
        { t: "Message fit as the wedge", d: "Separate ad copy for sales and marketing buyers, matched to what each wants from a notetaker, instead of trying to outbid." },
        { t: "Both sides of the click", d: "Worked with the marketing director on site page changes to lift conversion rates." },
      ],
    },
    finding: "If a competitor owns your brand keyword, they set the price of your own demand.",
    result: {
      title: "Both stages confirmed",
      body: "Within three weeks, brand impression share sat at 80 to 90% in every market and cost per signup fell from $50 to under $10. Non-brand then hit conversion rates up to 6%, and cost per signup fell from $210 to $80 within two months.",
    },
    proof: [
      { src: "/images/case-studies/ai-notetaker-saas-1.jpg", caption: "Google Ads: brand search, before and after the rebuild" },
      { src: "/images/case-studies/ai-notetaker-saas-2.jpg", caption: "Google Ads: non-brand search performance" },
    ],
  },
  {
    slug: "healthcare-saas",
    relatedServices: [
      { label: "B2B SaaS paid media", href: "/b2b" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Healthcare SaaS Case Study: Closed-Won Revenue Up 52%",
    metaDescription:
      "Healthcare SaaS case study: closed-won revenue rose 52% year on year, after budget moved off low-quality Google leads to channels that produced buyers.",
    brand: "Sway Medical",
    logo: "/images/logos/sway-medical.png",
    label: "Healthcare SaaS · Meta + Google + LinkedIn · 2024 to 2025",
    title: "Closed-won revenue up 52%, by moving budget off Google",
    lede:
      "At a $500 to $1,000 average deal, one bad lead worked by sales erases the margin on a good one. The question wasn't how to get more leads. It was why the existing ones weren't closing.",
    stats: [
      { v: "$170.5K → $259.5K", l: "Closed-won revenue, 2024 vs 2025 (to Nov 30)" },
      { v: "186 → 275", l: "Closed-won deals" },
      { v: "$135.6K", l: "LinkedIn-influenced pipeline on $6.8K spend" },
    ],
    facts: [
      { k: "Client", v: "Concussion and balance testing software" },
      { k: "Sector", v: "Healthcare SaaS (acquired Oct 2025)" },
      { k: "Period", v: "2024 to 2025" },
      { k: "Channels", v: "Meta Ads, Google Ads, LinkedIn Ads, webinar funnel" },
    ],
    situation: {
      title: "Small deals, no room for waste",
      body: "The company sells concussion and balance testing software to athletic trainers and clinics. Google Ads was producing volume, but too few created deals closed, and at this deal size the unit economics die the moment sales works the wrong lead.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "Search can't separate this buyer from lookalikes", d: "An athletic trainer with budget types the same words as students, patients and researchers." },
        { t: "Profession-based targeting can", d: "Meta reaches the buyer by profession and interest. And a demo ask on first touch was too much: a webinar in the middle should convert skeptics." },
      ],
    },
    method: {
      title: "Reallocate, insert a middle step, filter the funnel",
      items: [
        { t: "Channel reallocation", d: "Budget moved from Google to Meta. Meta brought direct response plus a brand lift that showed up as growth in branded search." },
        { t: "Webinar funnel", d: "The bridge between cold attention and a sales conversation for skeptical clinicians: $51K in closed deals on $8K of spend." },
        { t: "Lifecycle filters", d: "HubSpot filters kept non-ICP leads out of the sales funnel entirely, so sales only touched leads worth their time." },
        { t: "LinkedIn layer", d: "LinkedIn Ads for the clinic-side buying committee." },
      ],
    },
    finding: "At a $750 average deal, the win isn't more leads. It's never letting sales touch the wrong ones.",
    result: {
      title: "More closed deals from the same kind of buyer",
      body: "HubSpot shows 653 deals created and 275 closed-won worth $259,503 in 2025 (Jan 1 to Nov 30), against 497 created and 186 closed-won worth $170,508 the year before. The LinkedIn layer influenced $135,561 in pipeline on $6,832 of spend. The company was acquired in October 2025.",
    },
    proof: [
      { src: "/images/case-studies/healthcare-saas-1.jpg", caption: "HubSpot: deals created and closed-won, 2025 vs 2024" },
      { src: "/images/case-studies/healthcare-saas-2.jpg", caption: "LinkedIn account engagement: $135,561 influenced pipeline on $6,832" },
    ],
  },
  {
    slug: "facility-services",
    relatedServices: [
      { label: "Local service paid media", href: "/local" },
      { label: "B2B SaaS paid media", href: "/b2b" },
    ],
    seoTitle: "Facility Services B2B Case Study: $14.6M Google Ads Pipeline",
    metaDescription:
      "Facility services B2B case study: Google Ads fed a $14.6M pipeline over 18 months, with budget pacing matched to storm, snow and budget seasons.",
    brand: "National Facility Contractors",
    logo: "/images/logos/nfc.png",
    label: "B2B facility services · Google Ads · 18 months",
    title: "Google Ads feeding a $14.6M pipeline over 18 months",
    lede:
      "Facility services demand moves with the seasons: storm season, snow season, budget season. The bet was that budget pacing matched to that calendar would beat any evergreen structure.",
    stats: [
      { v: "$14.65M", l: "Open pipeline, 130 new opportunities" },
      { v: "Per service", l: "Seasonal campaigns for each service line" },
      { v: "Full funnel", l: "Urgent intent through early research queries" },
    ],
    facts: [
      { k: "Client", v: "National commercial facility contractor" },
      { k: "Sector", v: "B2B facility services" },
      { k: "Period", v: "Nov 2024 to Jan 2026" },
      { k: "Channels", v: "Google Ads, conversion-focused landing pages" },
    ],
    situation: {
      title: "Six-figure contracts, weather-driven demand",
      body: "A single contract can be worth six or seven figures, and the moment of need is set by weather, compliance deadlines and fiscal calendars. Demand for parking lot repairs and demand for snow removal don't peak in the same month.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "Evergreen structure averages away the edge", d: "One structure overspends in dead months and starves the weeks when facilities managers actually buy." },
        { t: "Budget pacing is the strategy", d: "Give each service line its own campaign, budget curve and landing page, and the same total spend should produce more pipeline." },
      ],
    },
    method: {
      title: "A system built on the service calendar",
      items: [
        { t: "Service-specific campaigns", d: "Each line of business scheduled and budgeted around its own seasonal demand curve." },
        { t: "Pages per service", d: "A facilities manager searching for one specific problem lands on that problem, not a generic services page." },
        { t: "Full-funnel coverage", d: "From urgent, high-intent searches to the earlier research queries that fill next quarter's pipeline." },
      ],
    },
    finding: "Paid search here doesn't need to close the deal. It needs to reliably put the company in the room, season after season.",
    result: {
      title: "A pipeline machine that runs on the calendar",
      body: "HubSpot shows 130 new opportunities worth $14,654,930 from Nov 1, 2024 to Jan 22, 2026, with each service line earning its budget in its own season.",
    },
    proof: [{ src: "/images/case-studies/facility-services-1.jpg", caption: "HubSpot: new opportunities, Nov 2024 to Jan 2026" }],
  },
  {
    slug: "streetwear-apparel",
    relatedServices: [
      { label: "D2C ecommerce paid media", href: "/d2c" },
      { label: "Paid media services", href: "/services" },
    ],
    seoTitle: "Streetwear Apparel D2C Case Study: New-Customer Revenue Up 23%",
    metaDescription:
      "Streetwear apparel D2C case study: new-customer revenue rose 23% in one month, after the product feed and Meta catalog campaigns were rebuilt.",
    brand: "Makobi",
    logo: "/images/logos/makobi-usa.png",
    label: "D2C · Streetwear apparel · Meta catalog + Google + email · 2026",
    title: "New-customer revenue up 23%, in one month",
    lede:
      "Streetwear ecommerce on Shopify lives or dies on its product feed and its repeat rate. The bet was that the account's ceiling wasn't creative or budget. It was plumbing.",
    stats: [
      { v: "+23%", l: "First-time customer sales, one month" },
      { v: "$122.2K", l: "First-time sales, Jun 1 to Jul 11 2026" },
      { v: "Feed fixed", l: "Catalog ads showing the right products and prices" },
    ],
    facts: [
      { k: "Client", v: "LA streetwear brand, Big & Tall range" },
      { k: "Sector", v: "D2C apparel" },
      { k: "Period", v: "Apr to Jul 2026" },
      { k: "Channels", v: "Meta catalog ads, Google Ads, Klaviyo, Omnisend" },
    ],
    situation: {
      title: "A deep catalog with quiet handbrakes on",
      body: "Feed errors were quietly capping catalog performance, acquisition and retention were blurred into the same campaigns, and no email program was catching the buyers the ads brought in.",
    },
    broken: {
      title: "The hypothesis",
      items: [
        { t: "The ceiling is infrastructure, not creative", d: "Catalog ads can only sell what the feed shows them, and this feed showed wrong products at wrong prices." },
        { t: "Fix the plumbing first", d: "Clean the feed, split acquisition from retention, add email flows. If revenue didn't move, the account had a demand problem instead." },
      ],
    },
    method: {
      title: "Fix the plumbing, then separate the jobs",
      items: [
        { t: "Product feed fixes", d: "Cleaned the Shopify-to-Meta feed so catalog ads showed the right products at the right prices." },
        { t: "Catalog campaigns", d: "Dynamic product campaigns restructured around the fixed feed for new-customer acquisition." },
        { t: "Retention campaigns", d: "Repeat-purchase audiences separated from acquisition, each measured and budgeted on its own job." },
        { t: "Email flows", d: "Nurture flows in Klaviyo and Omnisend to turn first-time buyers into repeat customers without more ad spend." },
      ],
    },
    finding: "Nobody screenshots a product feed fix. The revenue graph does it for them.",
    result: {
      title: "The infrastructure bet paid inside a month",
      body: "First-time customer sales reached $122,235 for Jun 1 to Jul 11, 2026, up 23% on the period before, with no new creative spend. The retention layer meant those customers had somewhere to go after the first order.",
    },
    proof: [{ src: "/images/case-studies/streetwear-apparel-1.jpg", caption: "Shopify: first-time customer sales, Jun 1 to Jul 11 2026 vs Apr 21 to May 31" }],
  },
];

export const caseStudyPage = (slug: string) => CASE_STUDY_PAGES.find((c) => c.slug === slug);
