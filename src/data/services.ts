import type { SiteAssetManifest } from "@/lib/asset-manifest";

export interface CoreService {
  id: string;
  number: string;
  kicker: string;
  title: string;
  description: string;
  features: string[];
  note?: string;
  honestyStatement?: {
    heading: string;
    body: string;
  };
  worksWith: string;
  assetKey?: keyof SiteAssetManifest["services"];
}

export const SERVICES_SECTION_COPY = {
  kicker: "04 · CORE SERVICES",
  heading: "Focused Capabilities for Local Service Growth.",
  intro:
    "Your website is the central foundation. Local SEO, estimate capture, technical optimization, and ongoing support are structured to work together as one connected system.",
} as const;

export interface SpecRow {
  label: string;
  value: string;
}

export interface TechnicalFoundationGroup {
  id: string;
  title: string;
  rows: SpecRow[];
}

export interface OngoingGrowthPillar {
  number: string;
  title: string;
  description: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "service-01",
    number: "01",
    kicker: "SERVICE 01 · DESIGN & BUILD",
    title: "Custom Website Design & Development",
    description:
      "Custom-designed, responsive websites built with modern Next.js architecture. Create a professional online presence with clear navigation, fast-loading pages and layouts tailored to your business.",
    features: [
      "Custom professional design.",
      "Next.js development.",
      "Desktop, tablet and mobile layouts.",
      "Modern typography and purposeful interactions.",
      "Fast-loading pages.",
      "User-friendly navigation.",
    ],
    worksWith:
      "CORE FOUNDATION · Pairs with Local SEO (02) and Estimate Capture (03)",
    assetKey: "webDevelopment",
  },
  {
    id: "service-02",
    number: "02",
    kicker: "SERVICE 02 · SEARCH ARCHITECTURE",
    title: "Local SEO & Scalable Service Pages",
    description:
      "Build a clear website structure around the services you offer and the real areas you serve. Dedicated pages help customers find relevant information without cramming everything onto one page.",
    features: [
      "Individual service pages.",
      "Dedicated location pages.",
      "Useful, locally relevant content.",
      "Unique page titles and meta descriptions.",
      "Strategic internal linking.",
      "Structured data, XML sitemap and robots.txt.",
    ],
    note: "No artificial page-count limit in the architecture. New pages should be added when the business has real services or service areas to support—never thin, repetitive, or doorway pages.",
    worksWith:
      "BUILT ON WEBSITE (01) · Supported by Technical SEO (04)",
    assetKey: "localSeo",
  },
  {
    id: "service-03",
    number: "03",
    kicker: "SERVICE 03 · LEAD CAPTURE",
    title: "Estimate Request & Lead Capture",
    description:
      "Make it straightforward for customers to explain what they need and send an estimate request directly to your business.",
    features: [
      "Custom form fields.",
      "Service selection.",
      "Property and project details.",
      "Client and server validation.",
      "Spam protection.",
      "Optional file and image attachments.",
      "Business email notification.",
      "Automatic customer confirmation email.",
      "On-screen confirmation state.",
    ],
    worksWith:
      "EMBEDDED ACROSS SERVICE & LOCATION PAGES (01–02)",
    assetKey: "leadCapture",
  },
  {
    id: "service-04",
    number: "04",
    kicker: "SERVICE 04 · INFRASTRUCTURE",
    title: "Performance & Technical SEO",
    description:
      "Behind the visual design is a clean technical foundation that supports a fast, stable experience and helps search engines crawl and understand the website.",
    features: [
      "Next.js performance optimization.",
      "Image optimization.",
      "Core Web Vitals improvements.",
      "Metadata and canonical URLs.",
      "Schema markup.",
      "XML sitemap and robots.txt.",
      "Redirect management when replacing an existing website.",
      "Google Search Console integration.",
      "Google Analytics integration and audits.",
    ],
    honestyStatement: {
      heading: "SEO Honesty Statement",
      body: "Search engine rankings depend on many external factors, so we never make unrealistic guarantees. We build a sound technical and content foundation that gives your business the best opportunity to compete locally.",
    },
    worksWith:
      "POWERS WEBSITE SPEED & CRAWLABILITY (01–03)",
    assetKey: "technicalSeo",
  },
  {
    id: "service-05",
    number: "05",
    kicker: "SERVICE 05 · CONTINUITY",
    title: "Ongoing Website & SEO Support",
    description:
      "Launching your website is the starting point. As your company adds services, team members or service areas, your website can evolve with your business.",
    features: [
      "Website and content updates.",
      "New service and location pages.",
      "On-page SEO improvements.",
      "Internal linking and metadata refinement.",
      "Design improvements.",
      "Technical maintenance and form checks.",
    ],
    worksWith:
      "EVOLVES ALL CORE PAGES & FORMS (01–04) OVER TIME",
    assetKey: "ongoingSupport",
  },
];

export const TECHNICAL_FOUNDATION_COPY = {
  kicker: "08 · TECHNICAL FOUNDATION",
  heading: "A Strong Technical Foundation.",
  intro:
    "Behind a clean visual design sits clean, well-structured engineering. Technical quality supports a faster, smoother user experience and helps search engines accurately crawl and understand your website.",
} as const;

export const TECHNICAL_FOUNDATION_GROUPS: TechnicalFoundationGroup[] = [
  {
    id: "speed-ux",
    title: "Speed & User Experience",
    rows: [
      { label: "FRAMEWORK", value: "Next.js performance optimization" },
      { label: "DELIVERY", value: "Efficient page rendering and asset delivery" },
      { label: "MEDIA", value: "Responsive image sizing and compression" },
      { label: "VITALS", value: "Core Web Vitals improvements" },
      { label: "MIGRATION", value: "Redirect handling for existing URLs" },
    ],
  },
  {
    id: "search-analytics",
    title: "Search & Analytics Infrastructure",
    rows: [
      { label: "METADATA", value: "Metadata and canonical URLs" },
      { label: "SCHEMA", value: "Schema markup" },
      { label: "CRAWLING", value: "XML sitemap and robots.txt" },
      { label: "SEARCH CONSOLE", value: "Google Search Console" },
      { label: "ANALYTICS", value: "Google Analytics" },
      { label: "REVIEWS", value: "Technical SEO reviews" },
    ],
  },
];

export const ONGOING_GROWTH_COPY = {
  kicker: "10 · ONGOING WEBSITE & SEO SUPPORT",
  heading: "Your Website Can Continue Growing With Your Business.",
  intro:
    "Launching your website is the starting point. As your company hires more technicians, adds new equipment, or expands into new neighborhoods, your website can evolve right alongside your operations.",
  arrangementNote:
    "Ongoing support is discussed and arranged around your actual business needs—not rigid monthly tiers, long-term lock-in contracts, or artificial SLA promises.",
} as const;

export const ONGOING_GROWTH_PILLARS: OngoingGrowthPillar[] = [
  {
    number: "01",
    title: "Website & Content Updates",
    description:
      "Keep business hours, seasonal promotions and team details current. Add fresh project photos, updated FAQs and service descriptions.",
  },
  {
    number: "02",
    title: "Expansion & SEO Growth",
    description:
      "Add new service and location pages as your business expands. Refine on-page structure, internal links and metadata over time.",
  },
  {
    number: "03",
    title: "Design & Technical Care",
    description:
      "Improve page layouts and conversion sections based on real business needs. Maintain framework updates, forms and site reliability.",
  },
];
