export interface ContentPillar {
  number: string;
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description?: string;
}

export interface ProcessStage {
  stage: string;
  phaseLabel: string;
  title: string;
  description: string;
  clientExpectation: string;
}

export interface StrategicLayer {
  number: string;
  title: string;
  role: string;
  description: string;
}

export const STRATEGIC_FOUNDATION_COPY = {
  kicker: "02 · STRATEGIC FOUNDATION",
  heading: "Your Website Should Work as a Business Asset.",
  intro:
    "For a local service company, a website is more than an online brochure. It should actively attract local homeowners and property managers, demonstrate credibility, and guide visitors to request an estimate.",
} as const;

export const STRATEGIC_LAYERS: StrategicLayer[] = [
  {
    number: "01",
    title: "Website First",
    role: "THE FOUNDATION",
    description:
      "Your website is the core asset: fast, clear, mobile-ready, and structured so homeowners immediately understand your services and how to request an estimate.",
  },
  {
    number: "02",
    title: "Local SEO Built In",
    role: "DISCOVERY ARCHITECTURE",
    description:
      "Built-in service and location page structure helps search engines and local customers discover the specific trades and areas you serve without thin filler pages.",
  },
  {
    number: "03",
    title: "AI When It Makes Sense",
    role: "OPTIONAL AUTOMATION",
    description:
      "AI chat, voice reception, and automation are strictly optional add-ons—never mandatory and never a substitute for a strong website or a guarantee of more leads.",
  },
];

export const STRATEGIC_PILLARS: ContentPillar[] = [
  {
    number: "01",
    title: "First Impressions & Clarity",
    description:
      "Present a clean, modern layout that immediately communicates professionalism. Organize services so visitors quickly find the solution they need.",
  },
  {
    number: "02",
    title: "Credibility & Discoverability",
    description:
      "Showcase real work, company values and helpful answers. Build a clear structure that helps visitors understand your business and search engines understand your pages.",
  },
  {
    number: "03",
    title: "Action & Lead Generation",
    description:
      "Provide clear service areas, direct contact pathways and straightforward estimate forms that customers can use from any device.",
  },
];

export const CUSTOMER_JOURNEY_STEPS: StepItem[] = [
  { number: "01", title: "Website Visit" },
  { number: "02", title: "Explore Services" },
  { number: "03", title: "Build Trust" },
  { number: "04", title: "Request Estimate" },
];

export const ABOUT_COPY = {
  kicker: "03 · ABOUT OUR APPROACH",
  folioLabel: "FOLIO 04",
  heading: "Built Around Your Business, Not a Generic Template.",
  lead: "Every website is planned around your services, target customers, service areas and brand identity. We focus on practical digital foundations for local service businesses—making it easy for customers to understand what you do, trust your business, and take the next step.",
  footnote: "ENGINEERED FOR LOCAL HOME-SERVICE OPERATORS",
} as const;

export const ABOUT_PRINCIPLES: string[] = [
  "Practical digital foundations built around your trade, service areas, and customer needs.",
  "Custom design and responsive layouts focused on clarity, trust, and clear customer action.",
  "Useful, locally relevant SEO content rather than mass-produced duplicate location pages.",
  "Clean Next.js engineering where technical performance, security, and maintainability matter.",
  "Clear estimate and contact pathways—with AI and automation treated strictly as optional tools, not promises or substitutes for a solid website.",
];

export const CONVERSION_SECTION_COPY = {
  kicker: "05 · HOMEPAGE CONVERSION ARCHITECTURE",
  heading: "Every Section Has a Purpose.",
  intro:
    "A well-structured local business homepage guides a visitor from first impression to taking action—answering common customer questions, building confidence, and providing clear pathways to request an estimate.",
} as const;

export const HOMEPAGE_BLUEPRINT_ITEMS: StepItem[] = [
  {
    number: "01",
    title: "Hero Banner & Strong CTA",
    description: "Communicates what you do, who you serve, and the primary estimate action immediately.",
  },
  {
    number: "02",
    title: "About the Company",
    description: "Presents accurate business background and values tailored to local homeowners.",
  },
  {
    number: "03",
    title: "Services Overview",
    description: "Organizes core services clearly so visitors find the right solution without friction.",
  },
  {
    number: "04",
    title: "Why Choose Us",
    description: "Explains practical differentiators and expectations honestly without exaggerated claims.",
  },
  {
    number: "05",
    title: "Projects & Work Gallery",
    description: "Displays real project photography and completed work to demonstrate workmanship.",
  },
  {
    number: "06",
    title: "Testimonials & Reviews",
    description: "Features verified feedback from real customers only—or “How We Work” until supplied.",
  },
  {
    number: "07",
    title: "Service Areas",
    description: "Defines the real cities, towns, and regions covered by your team.",
  },
  {
    number: "08",
    title: "FAQs",
    description: "Answers common homeowner questions upfront to reduce hesitation before reaching out.",
  },
  {
    number: "09",
    title: "Contact Info & Estimate CTA",
    description: "Provides direct contact pathways and a straightforward estimate request form.",
  },
];

export const HONEST_REVIEWS_NOTE =
  "Testimonial content must come strictly from genuine customer feedback. If verified reviews are not yet available, we use an honest “How We Work” or “What to Expect” section instead of fabricated quotes or star ratings.";

export const LOCAL_SEO_SECTION_COPY = {
  kicker: "06 · SCALABLE LOCAL SEO",
  heading: "Build a Website That Can Grow With Your Business.",
  intro:
    "Instead of cramming every service and city onto a single page, we build dedicated, well-structured pages tailored to what customers actually search for.",
} as const;

export const LOCAL_SEO_POINTS: string[] = [
  "Individual service pages with unique service scope, benefits and FAQs.",
  "Dedicated location pages for real service areas.",
  "Locally relevant content written for people, not duplicate filler.",
  "Unique titles and meta descriptions.",
  "Natural internal links between related pages.",
  "Structured data, XML sitemap and robots.txt.",
];

export const LOCAL_SEO_QUALITY_NOTE =
  "Quality control over volume: Every service or location page must provide genuinely useful, locally relevant information—never mass-produced duplicate city pages, doorway pages, or keyword stuffing. Indexing and search rankings depend on multiple external factors and are never guaranteed.";

export const LOCAL_SEO_URL_TREE = {
  root: "Home (/)",
  branches: [
    {
      path: "/services/[service-name]",
      note: "Dedicated service scope, benefits & FAQs",
      examples: [
        "/services/[primary-service]",
        "/services/[secondary-service]",
      ],
    },
    {
      path: "/service-areas/[city-or-region]",
      note: "Distinct coverage & locally relevant content",
      examples: [
        "/service-areas/[primary-city]",
        "/service-areas/[surrounding-region]",
      ],
    },
  ],
};

export const ESTIMATE_SECTION_COPY = {
  kicker: "07 · ESTIMATE REQUEST & LEAD CAPTURE",
  heading: "Make It Easy for Customers to Request an Estimate.",
  intro:
    "Clear calls to action, relevant intake fields, validation, and reliable email routing help visitors share project details cleanly—so your team can review and follow up directly when your form integration is configured.",
} as const;

export const ESTIMATE_WORKFLOW_STEPS: StepItem[] = [
  { number: "01", title: "Customer completes the estimate request form." },
  { number: "02", title: "Form validates contact and project information." },
  { number: "03", title: "Request is securely processed by the backend." },
  { number: "04", title: "Business receives an email with the estimate details." },
  { number: "05", title: "Customer receives an automatic confirmation email." },
  { number: "06", title: "Customer sees an on-screen confirmation message." },
];

export const ESTIMATE_FORM_FIELDS: string[] = [
  "Name",
  "Phone",
  "Email",
  "Service needed",
  "Service address",
  "Project details / property notes",
  "Urgency",
  "Optional photo or file attachments",
];

export const ESTIMATE_EMAIL_SUBJECT = "New Estimate Request — [Selected Service]";

export const ESTIMATE_CONFIRMATION_MESSAGE =
  "Thank you! We have successfully received your estimate request. Our team will review your information and get back to you shortly.";

export const ESTIMATE_DISCLOSURE_NOTE =
  "Sample workflow illustration: Email notifications and automated confirmations require a configured email provider on deployment. Submitting an estimate form delivers project details for review and does not automatically guarantee a response time or booked appointment.";

export const PROCESS_SECTION_COPY = {
  kicker: "11 · OUR PROCESS",
  heading: "A Practical Approach to Building Your Online Presence.",
  intro:
    "We follow a straightforward, transparent process designed to respect your time while ensuring every detail of your business is represented accurately.",
} as const;

export const PROCESS_STAGES: ProcessStage[] = [
  {
    stage: "Stage 01",
    phaseLabel: "PLANNING",
    title: "Discovery & Business Alignment",
    description:
      "Understand your business, core services, ideal customers and the exact service areas you want to target.",
    clientExpectation:
      "You share your service scope, real coverage areas, and existing brand details.",
  },
  {
    stage: "Stage 02",
    phaseLabel: "ARCHITECTURE",
    title: "Website Structure & Design Plan",
    description:
      "Plan the sitemap, homepage conversion flow, service/location page hierarchy and visual direction.",
    clientExpectation:
      "You review and confirm the planned page structure before build work starts.",
  },
  {
    stage: "Stage 03",
    phaseLabel: "IMPLEMENTATION",
    title: "Development & Lead Capture",
    description:
      "Build the responsive Next.js website, custom estimate request forms, validation and email notifications.",
    clientExpectation:
      "You review staging progress and verify real service copy and form fields.",
  },
  {
    stage: "Stage 04",
    phaseLabel: "REVIEW & DELIVERY",
    title: "SEO Foundations & Launch",
    description:
      "Implement metadata, schema markup, XML sitemap, Search Console and Analytics, then launch the site.",
    clientExpectation:
      "Final walkthrough of live pages, forms, and analytics readiness before launch.",
  },
  {
    stage: "Stage 05",
    phaseLabel: "EVOLUTION",
    title: "Ongoing Growth & Optional AI",
    description:
      "Provide ongoing updates, new service/location pages and optional AI chat or voice integrations when needed.",
    clientExpectation:
      "Request updates or add new pages and optional tools as your business expands.",
  },
];
