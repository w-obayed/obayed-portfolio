export interface NavItem {
  label: string;
  href: string;
}

export interface FooterServiceLink {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  /**
   * Central editable agency brand name.
   * Update this single string when the final agency name is supplied.
   */
  agencyName: "obayed",

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  heroEyebrow: "DIGITAL EXPERIENCES / LOCAL GROWTH",
  mainHeadline: "Modern Websites. Local SEO. More Customer Inquiries.",
  heroHeadlineLines: [
    "Modern Websites.",
    "Local SEO.",
    "More Customer Inquiries.",
  ],
  heroSupportingCopy:
    "We build high-performance websites for local service businesses, combining thoughtful design, conversion-focused experiences, and a strong local SEO foundation.",
  supportingMessage:
    "High-performance websites designed to strengthen your online presence, build customer trust, and generate more estimate requests.",
  additionalPositioning:
    "Website First. Local SEO Built In. AI When It Makes Sense.",
  audienceLine:
    "Serving HVAC, Plumbing, Garage Door, Moving, Home Inspection, Landscaping and Home Service Companies.",
  heroFeatureLabels: [
    "Custom Next.js Development",
    "Scalable Service & Location Pages",
    "Estimate Forms & Email Notifications",
  ],
  footerDescription:
    "Custom Next.js websites, local SEO architecture, and estimate lead-capture systems for local service businesses.",

  primaryCta: {
    label: "Discuss Your Project",
    mobileLabel: "Discuss",
    href: "/#contact",
  },
  secondaryCta: {
    label: "Explore Our Work",
    href: "/#work",
  },
  finalCta: {
    label: "Let’s Discuss Your Website Project",
    href: "/#contact",
  },

  navLinks: [
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],

  serviceLinks: [
    { label: "Custom Website Design & Development", href: "/#service-01" },
    { label: "Local SEO & Scalable Service Pages", href: "/#service-02" },
    { label: "Estimate Request & Lead Capture", href: "/#service-03" },
    { label: "Performance & Technical SEO", href: "/#service-04" },
    { label: "Ongoing Website & SEO Support", href: "/#service-05" },
  ] satisfies FooterServiceLink[],

  /**
   * Real business contact details are intentionally null until supplied by the owner.
   * Never invent phone numbers, email addresses, office addresses, or social URLs.
   */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    location: null as string | null,
  },
} as const;
