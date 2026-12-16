import type { SiteAssetManifest } from "@/lib/asset-manifest";

export interface AiIntegrationOption {
  id: string;
  optionLabel: string;
  title: string;
  useCaseLabel: string;
  summary?: string;
  capabilities: string[];
  oversightNote: string;
  assetKey?: keyof SiteAssetManifest["ai"];
}

export const AI_SECTION_COPY = {
  kicker: "12 · OPTIONAL AI & AUTOMATION",
  heading: "Make Your Website Even Smarter With AI.",
  intro:
    "Your core website and local SEO work completely on their own. When you are ready for automated visitor engagement or selected call-handling workflows, optional AI tools can be integrated around your real business workflow.",
} as const;

export const AI_OPTIONS: AiIntegrationOption[] = [
  {
    id: "ai-chat",
    optionLabel: "OPTION A",
    title: "AI Chat Widget",
    useCaseLabel: "WEBSITE VISITOR QUESTIONS",
    summary: "An interactive on-site assistant trained on your business details.",
    capabilities: [
      "Answer customer questions.",
      "Explain services.",
      "Provide business and service-area information.",
      "Guide visitors toward estimate requests.",
      "Capture potential customer details.",
    ],
    oversightNote:
      "Guides visitors toward your estimate form and hands off inquiries to your team for review.",
    assetKey: "chat",
  },
  {
    id: "ai-voice",
    optionLabel: "OPTION B",
    title: "AI Voice Agent",
    useCaseLabel: "SELECTED CALL WORKFLOWS",
    summary: "An AI-powered voice receptionist for incoming business calls.",
    capabilities: [
      "Answer incoming business calls.",
      "Respond to common questions.",
      "Collect customer and service information.",
      "Help customers request appointments or estimates.",
    ],
    oversightNote:
      "Supports overflow or after-hours intake while leaving dispatch and final booking decisions with your staff.",
    assetKey: "voice",
  },
  {
    id: "ai-other",
    optionLabel: "OPTION C",
    title: "Other AI Features",
    useCaseLabel: "INQUIRY ROUTING & WORKFLOWS",
    summary:
      "Tailored workflow support for organizing and routing incoming inquiries.",
    capabilities: [
      "AI lead qualification.",
      "Automated customer support.",
      "Tailored automation workflows.",
      "Service recommendations where appropriate.",
    ],
    oversightNote:
      "Implemented only where it fits your existing office workflow, with human oversight over customer follow-up.",
    assetKey: "other",
  },
];

export const AI_TRANSPARENCY_NOTE =
  "AI integrations are optional add-ons, not mandatory. Specific features depend on the selected platform, integrations and configuration. Voice, phone and AI usage costs may be separate.";

export const AI_OVERSIGHT_NOTE =
  "Website First, Human Oversight Always: AI tools support your staff—they do not replace human judgment, guarantee appointments or conversions, and are not required for your website to perform.";
