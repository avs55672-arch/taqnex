import type { AdProof, Reel, Service, Stat } from "./types";

export const site = {
  name: "TAQNEX",
  tagline: "Social media marketing for ambitious brands",
  email: "info@taqnex.com",
  phone: "+971 56 945 6089",
  phoneHref: "tel:+971569456089",
  whatsapp: "971569456089",
  office: "Islamabad, Pakistan",
  instagram: "https://www.instagram.com/taqnex",
  facebook: "https://www.facebook.com/share/1M95eWJFk8/",
  url: "https://www.taqnex.com",
  year: 2026,
};

export const footerLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#creative", label: "Creative" },
  { href: "/#reels", label: "Reels" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/cookies", label: "Cookie policy" },
];

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#creative", label: "Creative" },
  { href: "/#reels", label: "Reels" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const heroCards = [
  { src: "/content/027-049.webp", alt: "AI Pro app promotion creative", platform: "instagram" },
  { src: "/content/029-053.webp", alt: "Innisfree skincare poster", platform: "instagram" },
  { src: "/content/032-065.webp", alt: "Healthworx workplace medicine ad", platform: "facebook" },
  { src: "/content/028-050.webp", alt: "Badmus Autos grand opening creative", platform: "facebook" },
  { src: "/content/034-071.webp", alt: "Beaconhouse IGCSE results feature", platform: "instagram" },
  { src: "/content/037-080.webp", alt: "DecivantIQ campaign creative", platform: "linkedin" },
  { src: "/content/030-056.webp", alt: "Pancharatna real estate creative", platform: "instagram" },
  { src: "/content/031-063.webp", alt: "Bora Coffee salt bread post", platform: "instagram" },
  { src: "/content/038-086.webp", alt: "Curation AI ad creative", platform: "tiktok" },
  { src: "/content/035-075.webp", alt: "Eventions wedding stage decor", platform: "facebook" },
] as const;



export const aboutStats: Stat[] = [
  { value: "500+", label: "Projects delivered" },
  { value: "8+", label: "Years of experience" },
  { value: "400+", label: "Happy clients" },
  { value: "8", label: "Countries served" },
];

export const services: Service[] = [
  {
    title: "Strategy & Research",
    description:
      "We study your business, audience and competitors, then write a plan with goals, content pillars, a posting schedule and a growth roadmap.",
    tags: ["Business analysis", "Competitor research", "Content pillars", "Growth roadmap"],
    image: "/services/strategy.webp",
    imageAlt: "Two people planning a campaign on a whiteboard",
    imageFit: "cover",
  },
  {
    title: "Content & Design",
    description:
      "Post designs, carousels, ad creatives, product visuals and captions that look and sound like your brand.",
    tags: ["Post design", "Carousels", "Ad creatives", "Captions"],
    image: "/services/design.webp",
    imageAlt: "Designer sketching brand artwork at her desk",
    imageFit: "cover",
  },
  {
    title: "Video & Reels",
    description:
      "Short-form video, reels, edits and motion content built to stop the scroll on Instagram, TikTok and Facebook.",
    tags: ["Reels", "TikTok", "Edits", "Motion"],
    image: "/services/video.webp",
    imageAlt: "Phone on a gimbal filming a short video",
    imageFit: "cover",
  },
  {
    title: "Page & Community Management",
    description:
      "Daily posting, scheduling, replies, comments and profile optimization, so your pages never go quiet.",
    tags: ["Daily posting", "Scheduling", "Replies", "Profile setup"],
    image: "/services/community.webp",
    imageAlt: "Hand holding a phone with social media apps",
    imageFit: "cover",
  },
  {
    title: "Paid Advertising",
    description:
      "Meta, Google, TikTok, Pinterest and Snapchat campaigns for leads, sales, messages and traffic, with pixel and conversion tracking.",
    tags: ["Meta Ads", "Google Ads", "TikTok Ads", "Tracking"],
    image: "/services/ads.webp",
    imageAlt: "Laptop showing campaign performance charts",
    imageFit: "cover",
  },
  {
    title: "Analytics & Reporting",
    description:
      "Daily work reports and monthly performance reviews with clear numbers and the next steps we will take.",
    tags: ["Daily reports", "Monthly reviews", "ROAS tracking", "Insights"],
    image: "/services/reporting.webp",
    imageAlt: "Laptop with an analytics dashboard open",
    imageFit: "cover",
  },
];


export const reasons = [
  {
    title: "One coordinated team",
    text: "Strategists, designers, video editors and ads specialists work on your account together, never in silos.",
  },
  {
    title: "Strategy before posting",
    text: "Every account starts with research and a written plan, so each post and ad has a job to do.",
  },
  {
    title: "Proof you can check",
    text: "Public client accounts and real ad dashboards on this page, not mockups.",
  },
  {
    title: "Daily work reports",
    text: "You see what was posted, what was spent and what it achieved, every working day.",
  },
  {
    title: "Built for global brands",
    text: "Clients in the USA, UAE, New Zealand, Iraq, Jordan, Indonesia, India and Pakistan.",
  },
  {
    title: "Ten platforms, one plan",
    text: "Facebook and Instagram to TikTok, LinkedIn and Google Business Profile, run from one calendar.",
  },
];


export const adTotals: Stat[] = [
  { value: "19,495", label: "Messaging conversations" },
  { value: "57", label: "Campaigns managed" },
  { value: "7.28M", label: "Impressions delivered" },
];

export const adProofs: AdProof[] = [
  {
    src: "/ads/ad-meta-account-1.webp",
    platform: "Meta Ads",
    caption: "8,037 messaging conversations across 25 campaigns",
    size: [1023, 409],
  },
  {
    src: "/ads/ad-meta-lead.webp",
    platform: "Meta Ads",
    caption: "Website lead campaign for the USA, UK and Canada",
    size: [1023, 481],
  },
  {
    src: "/ads/ad-meta-account-2.webp",
    platform: "Meta Ads",
    caption: "6,271 conversations from 15 campaigns",
    size: [1023, 351],
  },
  {
    src: "/ads/ad-meta-account-3.webp",
    platform: "Meta Ads",
    caption: "5,187 conversations in the last 30 days",
    size: [1023, 397],
  },
  {
    src: "/ads/ad-meta-messaging.webp",
    platform: "Meta Ads",
    caption: "32 lead and engagement ad sets, 170,916 people reached",
    size: [1023, 441],
  },
  {
    src: "/ads/ad-tiktok.webp",
    platform: "TikTok Ads",
    caption: "Lead generation and Shopify campaigns",
    size: [1023, 313],
  },
];

export const reels: Reel[] = [
  { id: "1zSJAVyhtDLl-b2YoDzrAxjf-27CdqUKX", kind: "drive", video: "/reels/reel-01.mp4", poster: "/reels/reel-01.webp" },
  { id: "1GP_g65HczVaCB-_pjoog2BfsvXal4daH", kind: "drive", video: "/reels/reel-02.mp4", poster: "/reels/reel-02.webp" },
  { id: "15UFRvPCjFmAhVGpr7nnPiu3ui_IRTgzc", kind: "drive", video: "/reels/reel-03.mp4", poster: "/reels/reel-03.webp" },
  { id: "1FMlcl72hfy_fVAziqkj3U8PvvxdBib0R", kind: "drive", video: "/reels/reel-04.mp4", poster: "/reels/reel-04.webp" },
  { id: "1JeW8b-6GNe4UvhfVgfklr2z2WPk6V1SY", kind: "drive", video: "/reels/reel-05.mp4", poster: "/reels/reel-05.webp" },
  { id: "1RFETTf4vXBqjrGdymC42J9nM2rV5IAos", kind: "drive", video: "/reels/reel-06.mp4", poster: "/reels/reel-06.webp" },
  { id: "14QH5qJaXXK1IP09Tyr714ekn_WPA_-Mp", kind: "drive", video: "/reels/reel-07.mp4", poster: "/reels/reel-07.webp" },
  { id: "1R7aJtq1Io0zZb0usSZCeAr-1q5we0jLd", kind: "drive", video: "/reels/reel-08.mp4", poster: "/reels/reel-08.webp" },
  { id: "DcRdwZfirMw", kind: "instagram" },
  { id: "DdB9bk4DXAl", kind: "instagram" },
  { id: "DWQ9Q2AAGXF", kind: "instagram" },
  { id: "Dcg6eFqjaWI", kind: "instagram" },
];

export const steps = [
  { title: "Analyze", text: "We review your business, brand and existing social accounts." },
  { title: "Research", text: "Competitor and audience research to understand your market." },
  { title: "Strategy", text: "A tailored plan with goals, content direction and ad approach." },
  { title: "Execute", text: "Content, page management and ad campaigns go live." },
  { title: "Optimize", text: "We track results every day and refine the plan to keep growing." },
];

export const serviceOptions = ["Content", "Page management", "Paid ads", "Reels", "Strategy", "Full package"];

