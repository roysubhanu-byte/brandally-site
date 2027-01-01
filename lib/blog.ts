// Blog content for /blog and /blog/[slug].
import newPostData from "./blog-2027-01.json";
// Copy is the approved v2 text from briefs/2026-12-28-dog-training-2-posts-quill-v2.md, unchanged.
// Inline markup: **bold** and [anchor](/href).

export type BlogCategory = "Dog Training" | "Local Services" | "D2C" | "B2B Paid Media";

export type Card = { title: string; body: string };

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string; id?: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "cards4"; groupLabel: string; items: Card[] }
  | { t: "steps3"; items: Card[] }
  | { t: "faq"; items: { q: string; a: string; id?: string }[] }
  | { t: "table"; headers: string[]; rows: string[][]; numeric: number[]; label: string; caption?: string; highlightLast?: boolean; blankTemplate?: boolean }
  | { t: "visual"; id: string };

export type Section = { id: string; h2: string; blocks: Block[] };

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  updated: string;
  updatedIso: string;
  byline: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  intro: string[];
  sections: Section[];
  further?: string; // closing line under the last section, above the audit card
  cta: { h2: string; text: string; href?: string; label?: string };
  editorial?: { width: number; height: number };
  introList?: string[];
};

export const BLOG_CATEGORIES: BlogCategory[] = ["Dog Training", "Local Services", "D2C", "B2B Paid Media"];

const REPORT_LINK =
  "For more data on how dog owners choose a business, see our [Dog Business Marketing Statistics 2027](/dog-business-marketing-statistics) report.";

const CTA_TEXT_TAIL = "[Book a free audit](/dog-training).";

export const ORIGINAL_BLOG_POSTS: Post[] = [
  {
    slug: "google-ads-for-dog-trainers",
    title: "Google Ads for Dog Trainers: The Proven Playbook to Book More Consults",
    seoTitle: "Google Ads for Dog Trainers: The Proven Playbook to Book More Consults | BrandAlly",
    metaDescription:
      "How to run Google Ads for dog trainers: separate ad groups, Performance Max, phrase-to-broad scaling, negative keywords, and CRM tracking to booked consults.",
    excerpt:
      "Separate ad groups, Performance Max alongside Search, phrase-to-broad keyword scaling, day-1 negative keywords, and CRM tracking that moves from form fills to booked consults.",
    category: "Dog Training",
    updated: "December 28, 2026",
    updatedIso: "2026-12-28",
    byline: "BrandAlly",
    image: "/images/blog/google-ads-for-dog-trainers-banner.jpg",
    imageAlt: "Calm German Shepherd sitting beside a professional dog trainer on a sunlit park path",
    imagePosition: "50% 50%",
    intro: [
      "To make Google Ads for dog trainers produce booked consults instead of wasted clicks, group your services into separate ad groups inside a focused Search campaign, run Performance Max alongside Search to cover Maps and Discovery, and cap your brand spend separately. Wire your CRM bookings back into Google Ads so the platform learns what a paying dog owner looks like rather than chasing cheap form fills.",
      "Most dog training PPC accounts we audit suffer from two avoidable mistakes: splitting a local budget across too many campaigns, or paying Google to catch existing clients searching the business name. Fixing both starts with structuring the account around how local dog owners actually search.",
    ],
    sections: [
      {
        id: "separate-brand-spend",
        h2: "Separate Brand Spend From Non-Brand Spend First",
        blocks: [
          {
            t: "p",
            text: "One of the quietest leaks in [dog trainer marketing](/dog-training) is letting non-brand campaigns bid on your own business name. When you do not separate them, Google gravitates toward the easiest clicks available, which are existing clients looking up your phone number or next booking.",
          },
          {
            t: "p",
            text: "Put your business name into its own capped brand campaign, and exclude your business name as a negative keyword across every non-brand campaign. That forces your acquisition budget to go strictly after dog owners who need a trainer right now and have not heard of you yet.",
          },
        ],
      },
      {
        id: "separate-ad-groups",
        h2: "Structure Search Around Separate Ad Groups, Not Bloated Campaigns",
        blocks: [
          {
            t: "p",
            text: "Generic guides often advise dog trainers to launch a separate Search campaign for every service. In a local market, splitting a modest budget across five or six campaigns starves each one of conversion data so Google's bidding system never learns cleanly.",
          },
          {
            t: "p",
            text: "Keep your non-brand Search structure tight and split your offers at the **ad group** level instead:",
          },
          {
            t: "cards4",
            groupLabel: "Separate ad groups",
            items: [
              { title: "Board and train", body: "owners looking for immersive, structured results" },
              { title: "Puppy training", body: "new owners dealing with crate training, nipping, and basic obedience" },
              { title: "Group classes", body: "owners wanting structured socialization and weekly sessions" },
              { title: "Behavior and aggression", body: "owners dealing with reactivity, biting, or severe leash issues" },
            ],
          },
          {
            t: "p",
            text: "Each ad group gets tailored ad copy and a matching landing page, so a board and train prospect never lands on a generic puppy-class page, while your budget stays consolidated enough to feed steady conversion volume.",
          },
        ],
      },
      {
        id: "performance-max",
        h2: "Why We Run Performance Max Alongside Search",
        blocks: [
          {
            t: "p",
            text: "Search ads alone only catch dog owners at the exact second they type a query into Google Search. To cover the rest of the local buying path, we run a [Performance Max (PMax) campaign](https://support.google.com/google-ads/answer/10724817) alongside Search.",
          },
          {
            t: "p",
            text: "Performance Max lets Google show your dog training ads across multiple Google channels from one campaign, including **Search results, Google Maps, Google Discovery, and other Google inventory**, wherever local dog owners are active. For a local facility, showing up cleanly on Google Maps and across Discovery placements while owners compare trainers in their area often drives a large share of local inquiries that Search alone misses.",
          },
        ],
      },
      {
        id: "keywords-radius-cleanup",
        h2: "Keyword Match Types, Radius Targeting, and Bi-Weekly Cleanup",
        blocks: [
          {
            t: "p",
            text: "Older PPC advice pushes exact match keywords for local businesses, but local dog training search volume is usually too thin for exact match to scale. You miss real buyers simply because they typed a longer or slightly different local phrase.",
          },
          { t: "p", text: "Here is the keyword and location setup we use on live accounts:" },
          {
            t: "steps3",
            items: [
              {
                title: "Start with phrase match, and skip exact match.",
                body: "Phrase match keeps your ads relevant while catching the natural ways dog owners search in your area.",
              },
              {
                title: "Layer in broad match with Smart Bidding once conversion data builds.",
                body: "After phrase match identifies winning search terms and steady conversions are flowing in, add broad match paired with Smart Bidding so Google can surface high-intent local queries you would not think to add manually.",
              },
              {
                title: "Use radius targeting around your facility.",
                body: "Set the radius around how far your real clients are willing to drive, adjusted to your preference. Board and train programs can usually pull from a wider radius than weekly group classes.",
              },
              {
                title: "Review your search terms report bi-weekly.",
                body: "Every two weeks, block irrelevant queries (like grooming, shelters, or pet stores) and pull winning searches into your ad groups.",
              },
            ],
          },
        ],
      },
      {
        id: "negative-keywords",
        h2: "Day-1 Negative Keywords for Dog Trainers",
        blocks: [
          {
            t: "p",
            text: "Before your campaigns spend a dollar, block searches from people who have no intention of paying for training. Add these **negative keywords for dog trainers** on day one:",
          },
          {
            t: "ul",
            items: [
              "`free`, `DIY`, `how to`, `tips`, `at home`",
              "`YouTube`, `video`, `online course`",
              "`jobs`, `salary`, `certification`, `become a dog trainer`, `dog trainer course`",
            ],
          },
          {
            t: "p",
            text: "One important rule: **do not exclude competitor names.** When a local owner searches for another training facility nearby, they are already in buying mode and comparing options. Showing up cleanly on those searches brings in high-intent dog training leads who are ready to book.",
          },
        ],
      },
      {
        id: "conversion-tracking",
        h2: "Google Ads Conversion Tracking: From Form Fills to Booked Consults",
        blocks: [
          {
            t: "p",
            text: "Tracking basic website form fills is fine on day one, but stopping there caps your account. If Google only sees form submissions, it treats an unqualified lead who never picks up the phone the same way it treats an owner who books an evaluation.",
          },
          { t: "p", text: "We run **Google Ads conversion tracking** in three stages:" },
          {
            t: "steps3",
            items: [
              { title: "Start with form submissions", body: "so the account builds initial conversion signal quickly." },
              {
                title: "Sync down-funnel CRM events",
                body: "(such as Gingr bookings and scheduled consults) [back into Google Ads](https://support.google.com/google-ads/answer/2998031) so the algorithm sees which clicks turn into real appointments.",
              },
              {
                title: "Switch your primary conversion to booked consults",
                body: "once Google has enough down-funnel data, so Smart Bidding hunts specifically for owners who book.",
              },
            ],
          },
        ],
      },
      {
        id: "live-account-rebuild",
        h2: "What This Rebuild Looks Like in a Live Account",
        blocks: [
          {
            t: "p",
            text: "When we audited a local dog training and daycare facility with strong reviews and a full program, 80% of their Google Ads budget was going to brand terms, and their Gingr booking data was sitting disconnected inside the CRM.",
          },
          {
            t: "p",
            text: "We wired Gingr bookings straight into Google Ads, capped brand spend separately, launched Performance Max across Search and Maps, and built dedicated non-brand Search campaigns around what local dog owners actually type. Over 10 months (Sep 2025 to Jun 2026), the account drove **1,240 Google Ads conversions at $11.09 each**, across **315,264 local impressions at $0.69 a click**. A month into the rebuild, we layered [Facebook ads for dog trainers](/blog/facebook-ads-for-dog-trainers) on top so paid search and paid social fed each other.",
          },
        ],
      },
      {
        id: "quick-answers",
        h2: "Quick Answers on Google Ads for Dog Trainers",
        blocks: [
          {
            t: "faq",
            items: [
              {
                q: "Should dog trainers run Performance Max or Search ads?",
                a: "Run both together. Non-brand Search captures high-intent keyword queries with tight control over ad groups, while Performance Max extends your reach across Google Maps, Search results, Google Discovery, and other Google inventory where local owners compare facilities.",
              },
              {
                q: "Should you exclude competitor names as negative keywords?",
                a: "No. Local dog owners searching a competitor's name are actively shopping for a trainer in your area. Keeping competitor names open lets you capture high-intent prospects comparing options.",
              },
              {
                q: "How often should you check the search terms report?",
                a: "Check it bi-weekly. Every two weeks gives you enough data to cut wasted clicks cleanly without over-reacting to a single day of traffic.",
              },
            ],
          },
        ],
      },
    ],
    further: REPORT_LINK,
    cta: {
      h2: "Want a Second Pair of Eyes on Your Google Ads?",
      text:
        "Start with a quick 30-minute discovery call so we can learn your goals, channels, and budget. From there, our team digs into your market, competitors, customer messaging, and ad accounts behind the scenes and walks you through the full audit on a second call. " +
        CTA_TEXT_TAIL,
    },
  },
  {
    slug: "facebook-ads-for-dog-trainers",
    title: "Facebook Ads for Dog Trainers: The Proven Framework to Book Real Clients",
    seoTitle: "Facebook Ads for Dog Trainers: The Proven Framework to Book Real Clients | BrandAlly",
    metaDescription:
      "How to run Facebook ads for dog trainers without junk leads: pain-point creative from real reviews, dedicated landing pages, fast follow-up, and CRM tracking.",
    excerpt:
      "Why dedicated landing pages beat Meta native lead forms, how to write ad angles from real customer reviews, why to skip discounts, and how fast follow-up plus CRM tracking book real clients.",
    category: "Dog Training",
    updated: "December 28, 2026",
    updatedIso: "2026-12-28",
    byline: "BrandAlly",
    image: "/images/blog/facebook-ads-for-dog-trainers-banner.jpg",
    imageAlt: "Focused Golden Retriever walking calmly on a loose leather leash along a sunlit neighborhood sidewalk",
    imagePosition: "50% 50%",
    intro: [
      "To run Facebook ads for dog trainers without flooding your phone with junk leads, skip Meta's native instant lead forms, write your ad creative directly from real customer reviews and dog-owner forums, and send every click to a dedicated landing page that qualifies the dog and program. Pair that with fast follow-up from your team, automated email reminders, and booked consults synced back to Meta so the platform learns who actually shows up.",
      "Most trainers who swear off Meta tried the exact same setup: a boosted post or a native Facebook lead form pushing a discount, followed by dozens of leads who never answer the phone. The channel works when you control who clicks, where they land, and what happens right after they inquire.",
    ],
    sections: [
      {
        id: "dedicated-landing-pages",
        h2: "Use Dedicated Landing Pages Instead of Meta Native Lead Forms",
        blocks: [
          {
            t: "p",
            text: "Most guides on [dog training Facebook ads](/dog-training) push Meta's [native instant lead forms](https://www.facebook.com/business/help/761812391313386) because the cost per lead looks cheap in Ads Manager. In real life, cheap native leads are usually expensive for your front desk.",
          },
          {
            t: "p",
            text: "Because Meta pre-fills a user's name, email, and phone number in two taps, instant lead forms pull in low-intent people who are often spam or genuinely do not remember submitting the form when your team calls. Worse, Meta sees those cheap form fills as success and keeps finding more casual scrollers just like them.",
          },
          {
            t: "p",
            text: "We send clicks to a focused **dog training landing page** instead. Asking an owner to read how your program works and answer a few short questions about their dog, the program they need, and their timing filters out accidental clicks on the spot. You get fewer dead phone calls and far more conversations with owners who are ready for board and train or obedience work.",
          },
        ],
      },
      {
        id: "customer-pain-points",
        h2: "Research Real Customer Pain Points Before Making a Single Ad",
        blocks: [
          {
            t: "p",
            text: "Before we write ad copy or plan creatives for **Meta ads for dog trainers**, we research the trainer's existing customers first. We read real client reviews, intake notes, and online dog-owner forums to pull the exact complaints local owners repeat when they are fed up.",
          },
          {
            t: "p",
            text: "Dog owners scrolling Facebook are not thinking about training philosophy. They are thinking about daily frustrations at home and on walks:",
          },
          {
            t: "cards4",
            groupLabel: "Common owner frustrations",
            items: [
              { title: "Leash pulling", body: "that turns every walk into a battle" },
              { title: "Aggressive or reactive dogs", body: "that lunge at other dogs or make having guests over stressful" },
              { title: "Dogs not listening at home", body: "ignoring recall, jumping on family members, or destroying furniture" },
            ],
          },
          {
            t: "p",
            text: "Ads that open with those specific frustrations in plain owner language stop the right people mid-scroll. Simple, authentic clips of a calm loose-leash walk or a dog settling on command, paired with copy pulled from real reviews, beat polished generic brand videos.",
          },
        ],
      },
      {
        id: "skip-discounts",
        h2: "Skip Discounts in Dog Trainer Marketing",
        blocks: [
          {
            t: "p",
            text: "Leading with a coupon, percentage off, or cheap intro special is the quickest way to tank lead quality on Meta. Discounts attract price shoppers hunting for the cheapest class in town, not committed owners ready to invest in behavior change or a full board and train program.",
          },
          {
            t: "p",
            text: "Lead with the problem the owner wants solved and the everyday life they want back. Save pricing for the consult, where you can evaluate the dog and recommend the right program properly.",
          },
        ],
      },
      {
        id: "follow-up-and-tracking",
        h2: "Fast Follow-Up, Automated Reminders, and CRM Tracking Back to Meta",
        blocks: [
          {
            t: "p",
            text: "Even strong dog training ads lose momentum if a lead waits two days for a callback. Your team should contact every new inquiry **within a few hours** while the frustration that made them reach out is still fresh.",
          },
          {
            t: "p",
            text: "At BrandAlly, we do not handle your manual sales calls or texts, because owners want to hear directly from the facility working with their dog. What we do set up is the **automated email reminder workflow** behind your booking calendar so once an owner schedules a consult, they stay warm and show up.",
          },
          {
            t: "p",
            text: "At the same time, [sync booked consults back to Meta as conversion events](https://www.facebook.com/business/help/2041148702652965). When Meta sees which owners actually booked an evaluation rather than just clicking an ad, delivery shifts toward higher-intent **dog trainer leads** who show up ready to enroll.",
          },
        ],
      },
      {
        id: "pairing-with-google-ads",
        h2: "Pairing Facebook Ads With Google Ads",
        blocks: [
          {
            t: "p",
            text: "Meta performs best alongside active search demand from [Google Ads for dog trainers](/blog/google-ads-for-dog-trainers). On a local dog training and daycare facility account where we rebuilt Google Ads first (1,240 Google Ads conversions at $11.09 over 10 months) and layered pain-point Meta Ads on top a month later, Meta generated **118 training leads at $35.37 per lead** between Nov 2025 and Jun 2026 while lifting local brand searches at the same time.",
          },
        ],
      },
      {
        id: "quick-answers",
        h2: "Quick Answers on Facebook Ads for Dog Trainers",
        blocks: [
          {
            t: "faq",
            items: [
              {
                q: "Why do native Facebook lead forms bring in bad dog training leads?",
                a: "Meta auto-fills contact details in two taps, which attracts accidental clicks, spam, and low-intent scrollers who often forget they submitted the form. A dedicated landing page adds just enough intent to qualify the dog, program, and timing up front.",
              },
              {
                q: "Should you offer a discount in dog training Facebook ads?",
                a: "No. Discounts train your local market to shop on price and rarely produce committed board and train or obedience clients. Lead with real frustrations like leash pulling, reactivity, or a dog not listening at home.",
              },
              {
                q: "How fast should a dog training business call back a Meta lead?",
                a: "Within a few hours. Fast outreach from your team catches the owner while the problem is top of mind, and an automated email reminder sequence keeps show-up rates high once they book.",
              },
            ],
          },
        ],
      },
    ],
    further: REPORT_LINK,
    cta: {
      h2: "Want Us to Look at Your Meta and Google Ads?",
      text:
        "We start with a 30-minute discovery call to learn your goals, channels, and budget. After that, our team runs deep market, competitor, customer messaging, and ad account research behind the scenes and walks you through the full audit on a second call. " +
        CTA_TEXT_TAIL,
    },
  },
];

// Newest posts first. Keep the existing posts in their original order.
export const POSTS: Post[] = [...(newPostData as Post[]), ...ORIGINAL_BLOG_POSTS];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

function plain(s: string) {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/`/g, "");
}

export function postWordCount(p: Post) {
  const parts: string[] = [p.title, ...p.intro, ...(p.introList ?? []), p.cta.h2, p.cta.text];
  for (const s of p.sections) {
    parts.push(s.h2);
    for (const b of s.blocks) {
      if (b.t === "p" || b.t === "h3") parts.push(b.text);
      else if (b.t === "ul" || b.t === "ol") parts.push(...b.items);
      else if (b.t === "cards4" || b.t === "steps3") b.items.forEach((i) => parts.push(i.title, i.body));
      else if (b.t === "table") parts.push(...b.headers, ...b.rows.flat());
      else if (b.t === "faq") b.items.forEach((i) => parts.push(i.q, i.a));
    }
  }
  return parts.map(plain).join(" ").split(/\s+/).filter(Boolean).length;
}

export function readTime(p: Post) {
  return `${Math.max(1, Math.round(postWordCount(p) / 220))} min read`;
}

export function postFaqs(p: Post) {
  return p.sections.flatMap((s) => s.blocks.flatMap((b) => (b.t === "faq" ? b.items : [])));
}
