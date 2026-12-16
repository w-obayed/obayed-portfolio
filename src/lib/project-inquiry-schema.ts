import { z } from "zod";

export const INQUIRY_SERVICES = [
  "Website Development",
  "Next.js Development",
  "UI/UX Design",
  "SEO & Local SEO",
  "CRM & Business Automation",
  "AI Integration",
  "Web Application / SaaS",
  "E-commerce Development",
  "Website Maintenance & Optimization",
  "Other",
] as const;

export const CURRENT_WEBSITE_OPTIONS = [
  "Yes, I have an existing website.",
  "No, I need a new website.",
  "Yes, but I want to redesign it.",
  "I need improvements to my existing website.",
] as const;

export const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "I'm open to recommendations.",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 2–4 weeks",
  "Within 1–3 months",
  "Within 3–6 months",
  "Just exploring / Planning ahead",
] as const;

export const ENGAGEMENT_OPTIONS = [
  "One-time project",
  "Monthly ongoing support",
  "Long-term partnership",
  "Not sure yet",
] as const;

export const TIMEZONE_OPTIONS = [
  "Eastern Time (ET)",
  "Central Time (CT)",
  "Mountain Time (MT)",
  "Pacific Time (PT)",
  "UTC",
  "Other",
] as const;

export const DISCOVERY_TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
] as const;

export const MEETING_PLATFORM_OPTIONS = [
  "Google Meet",
  "Zoom",
  "Phone Call",
] as const;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function detectBrowserTimeZoneOption(): (typeof TIMEZONE_OPTIONS)[number] {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (
      tz.includes("New_York") ||
      tz.includes("Detroit") ||
      tz.includes("Toronto") ||
      tz.includes("Indiana")
    ) {
      return "Eastern Time (ET)";
    }
    if (
      tz.includes("Chicago") ||
      tz.includes("Winnipeg") ||
      tz.includes("Mexico_City")
    ) {
      return "Central Time (CT)";
    }
    if (
      tz.includes("Denver") ||
      tz.includes("Phoenix") ||
      tz.includes("Edmonton")
    ) {
      return "Mountain Time (MT)";
    }
    if (
      tz.includes("Los_Angeles") ||
      tz.includes("Vancouver") ||
      tz.includes("Tijuana")
    ) {
      return "Pacific Time (PT)";
    }
    if (tz === "UTC" || tz === "Etc/UTC" || tz === "Europe/London") {
      return "UTC";
    }
  } catch {
    // Fallback to Other when Intl is unavailable
  }
  return "Other";
}

export const projectInquirySchema = z.object({
  // Step 01 — Your Information
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Work email must be 160 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .max(40, "Phone number must be 40 characters or fewer.")
    .optional()
    .default(""),
  companyName: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  currentWebsiteUrl: z
    .string()
    .trim()
    .max(240, "Website URL must be 240 characters or fewer.")
    .refine(
      (value) => {
        if (!value) return true;
        try {
          const parsed = new URL(value);
          return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid URL starting with http:// or https://." }
    )
    .optional()
    .default(""),

  // Step 02 — Project Details
  services: z
    .array(z.string())
    .min(1, "Please select at least one service you are interested in.")
    .refine(
      (items) =>
        items.every((item) =>
          (INQUIRY_SERVICES as readonly string[]).includes(item)
        ),
      { message: "One or more selected services are invalid." }
    ),
  projectDescription: z
    .string()
    .trim()
    .min(
      15,
      "Please share a brief overview of your project (at least 15 characters)."
    )
    .max(3000, "Project description must be 3,000 characters or fewer."),
  hasCurrentWebsite: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (CURRENT_WEBSITE_OPTIONS as readonly string[]).includes(value),
      { message: "Please choose a valid website status option." }
    )
    .optional()
    .default(""),
  referenceWebsites: z
    .string()
    .trim()
    .max(1000, "Reference websites must be 1,000 characters or fewer.")
    .optional()
    .default(""),

  // Step 03 — Budget & Timeline
  estimatedBudget: z
    .string()
    .trim()
    .refine(
      (value) => (BUDGET_OPTIONS as readonly string[]).includes(value),
      { message: "Please select an estimated project budget." }
    ),
  startTimeline: z
    .string()
    .trim()
    .refine(
      (value) => (TIMELINE_OPTIONS as readonly string[]).includes(value),
      { message: "Please select when you would like to start." }
    ),
  engagementType: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (ENGAGEMENT_OPTIONS as readonly string[]).includes(value),
      { message: "Please choose a valid engagement type." }
    )
    .optional()
    .default(""),
  additionalInfo: z
    .string()
    .trim()
    .max(2000, "Additional information must be 2,000 characters or fewer.")
    .optional()
    .default(""),

  // Step 04 — Discovery Call
  preferredMeetingDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred meeting date.")
    .refine(
      (value) => value >= getTodayIsoDate(),
      "Please choose today or a future date."
    ),
  preferredMeetingTime: z
    .string()
    .trim()
    .refine(
      (value) => (DISCOVERY_TIME_SLOTS as readonly string[]).includes(value),
      { message: "Please select a preferred meeting time." }
    ),
  timeZone: z
    .string()
    .trim()
    .refine(
      (value) => (TIMEZONE_OPTIONS as readonly string[]).includes(value),
      { message: "Please select your time zone." }
    ),
  meetingPlatform: z
    .string()
    .trim()
    .refine(
      (value) =>
        (MEETING_PLATFORM_OPTIONS as readonly string[]).includes(value),
      { message: "Please select a preferred meeting platform." }
    ),
  callTopics: z
    .string()
    .trim()
    .max(1500, "Call topics must be 1,500 characters or fewer.")
    .optional()
    .default(""),

  // Spam protection & optional Turnstile token
  companyWebsiteHp: z.string().max(200).optional().default(""),
  turnstileToken: z.string().max(2048).optional().default(""),
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;
export type ProjectInquiryFormValues = z.input<typeof projectInquirySchema>;

export const INQUIRY_STEP_FIELDS: Record<
  1 | 2 | 3 | 4,
  Array<keyof ProjectInquiryFormValues>
> = {
  1: [
    "fullName",
    "workEmail",
    "phoneNumber",
    "companyName",
    "currentWebsiteUrl",
  ],
  2: [
    "services",
    "projectDescription",
    "hasCurrentWebsite",
    "referenceWebsites",
  ],
  3: ["estimatedBudget", "startTimeline", "engagementType", "additionalInfo"],
  4: [
    "preferredMeetingDate",
    "preferredMeetingTime",
    "timeZone",
    "meetingPlatform",
    "callTopics",
  ],
};
