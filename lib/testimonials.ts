// Public LinkedIn recommendations for the BrandAlly founders, quoted word for word.
// "{AGENCY}" marks an agency name we blur on the site (no agency name in the source).
// Subhanu's: clients/brandally/proof-pack. Nayan's: his portfolio site (partner).

export type Testimonial = {
  name: string;
  role: string;
  photo: string;
  about: "Subhanu" | "Nayan";
  relation: string;
  quote: string;
  truncated?: boolean;
};

export const LINKEDIN = {
  Subhanu: "https://www.linkedin.com/in/roy-subhanu/details/recommendations/",
  Nayan: "https://www.linkedin.com/in/nayan-prakash/details/recommendations/",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Jeremy Kins",
    role: "Growth Marketing Manager, Pest Share",
    photo: "/images/people/jeremy-kins.jpg",
    about: "Nayan",
    relation: "Client",
    quote:
      "I wish my team could have had 10 Nayans. I worked with Nayan at Pest Share and he was instrumental to our MQL and SQL growth that we experienced. He helped develop and expand campaigns on LinkedIn, Meta, and search, and drove demand in a very niche market. Nayan was always responsible, professional, and ahead of the curve.",
  },
  {
    name: "Vivek Chandran",
    role: "The Kenko Life",
    photo: "/images/people/vivek.jpg",
    about: "Subhanu",
    relation: "Client, 1+ year",
    quote:
      "Worked closely with Subhanu for over a year for The Kenko Life, helped us scale our performance marketing. Very prompt and great to work with. Would highly recommend.",
  },
  {
    name: "Isaac Twidale",
    role: "Founding Director",
    photo: "/images/people/isaac-twidale.jpg",
    about: "Nayan",
    relation: "Client",
    quote:
      "Nayan is a truly excellent freelancer. His dedication and hard work are exactly what we look for. As a client, I can always rely on Nayan to complete tasks when he says he will and to an excellent standard. Nayan works on PPC projects for me and the quality of his expertise is top level. I'd recommend working with Nayan to anyone who is interested (or maybe not, so I can keep him all to myself! hahah)",
  },
  {
    name: "Kalpana Dogra",
    role: "Asst Director, GSK",
    photo: "/images/people/kalpana.jpg",
    about: "Subhanu",
    relation: "Former manager",
    quote:
      "Subhanu has a great eye for detail in creative design, campaign setup and optimisation which is crucial for success of any performance marketing role. He helped scale lead generation from just a few 100s to 1000s",
    truncated: true,
  },
  {
    name: "Lauren Banks",
    role: "Co-Founder, RepuGen",
    photo: "/images/people/lauren-banks.jpg",
    about: "Nayan",
    relation: "Worked together",
    quote:
      "I had the pleasure of working with Nayan... Nayan consistently demonstrated exceptional skill in managing and optimizing pay-per-click campaigns, contributing significantly to our team's success. I highly recommend Nayan...",
  },
  {
    name: "Santosh Kumar",
    role: "Guided PPC · $600M+ ad spend managed",
    photo: "/images/people/santosh.jpg",
    about: "Subhanu",
    relation: "Mentor",
    quote:
      "Subhanu is a very professional, experienced, and talented performance marketer. He specializes in Google Ads, has been on my courses and coaching program at Guided PPC",
    truncated: true,
  },
  {
    name: "Duyen Le",
    role: "Digital Marketing Coordinator",
    photo: "/images/people/duyen-le.jpg",
    about: "Nayan",
    relation: "Teammate",
    quote:
      "What truly sets Nayan apart is his trustworthiness and ability to deliver results quickly and efficiently. You can always count on him to handle campaigns with precision, bringing creative strategies to the table while also keeping a sharp eye on performance. Plus, his positive attitude and approachable personality make him a joy to work with! I wholeheartedly recommend Nayan for any PPC-related roles.",
  },
  {
    name: "Oliver Blanco",
    role: "Marketing & Account Manager, RepuGen",
    photo: "/images/people/oliver-blanco.jpg",
    about: "Nayan",
    relation: "Teammate",
    quote:
      "Nayan is an absolute PPC guru as well as a dedicated and patient teacher. From the moment we started working together, Nayan shared his knowledge and experience, guiding me through everything concerning PPC with clarity and insight. He has a knack for making complex concepts easy to grasp, which was key to my growth in this field. Additionally, he possesses an exceptional talent for identifying key opportunities and delivering results that exceed expectations. Nayan's strategic thinking and innovative approach has consistently driven successful campaigns, proving his expertise time and time again. I wholeheartedly recommend Nayan if you are looking for someone who manages PPC campaigns with precision, elevate your team's capabilities, and is a joy to work with.",
  },
  {
    name: "Avinash Kumar",
    role: "Digital Marketing Manager",
    photo: "/images/people/avinash-kumar.jpg",
    about: "Nayan",
    relation: "Worked together",
    quote:
      "I had the pleasure of collaborating with Nayan. His expertise in paid advertising is truly commendable. Nayan's ability to navigate the complexities of Google Ads, LinkedIn Ads while delivering exceptional performance marketing outcomes, is unparalleled. Nayan's strategic acumen and data-driven approach consistently yielded impressive results for our campaigns. His ability to optimize bids, create compelling ad copy, and identify high-performing audiences is exceptional. His dedication to staying updated with the latest industry trends and best practices ensured that our campaigns were always at the forefront of innovation. Beyond his technical proficiency, Nayan is a highly collaborative and results-oriented individual. His positive attitude and willingness to go above and beyond made him an invaluable asset to our team. I wholeheartedly recommend Nayan to any organization seeking a top-tier PPC professional who can drive significant growth and ROI.",
  },
];
