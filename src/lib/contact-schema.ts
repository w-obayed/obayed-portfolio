import { z } from "zod";

export const SERVICE_INTEREST_OPTIONS = [
  "Full Website & Local SEO Foundation",
  "Custom Website Design & Development",
  "Local SEO & Scalable Service Pages",
  "Estimate Request & Lead Capture",
  "Performance & Technical SEO",
  "Ongoing Website & SEO Support",
  "Optional AI Integration",
] as const;

export const contactInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .max(120, "Business name must be 120 characters or fewer.")
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number must be 40 characters or fewer.")
    .optional()
    .default(""),
  websiteUrl: z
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
  serviceInterest: z
    .string()
    .trim()
    .refine(
      (value) =>
        (SERVICE_INTEREST_OPTIONS as readonly string[]).includes(value),
      { message: "Please select a primary service interest." }
    ),
  serviceAreas: z
    .string()
    .trim()
    .max(160, "Service areas must be 160 characters or fewer.")
    .optional()
    .default(""),
  projectDetails: z
    .string()
    .trim()
    .min(15, "Please share a brief overview of your project (at least 15 characters).")
    .max(3000, "Project details must be 3,000 characters or fewer."),
  companyWebsiteHp: z.string().max(200).optional().default(""),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type ContactInquiryFormValues = z.input<typeof contactInquirySchema>;
