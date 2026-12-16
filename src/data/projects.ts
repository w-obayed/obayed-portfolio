import type { SiteAssetManifest } from "@/lib/asset-manifest";

export type ProjectGroup = "local-service" | "interactive-experience";

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  type: string;
  group: ProjectGroup;
  groupLabel: string;
  description: string;
  url: string;
  displayHost: string;
  assetKey: keyof SiteAssetManifest["projects"];
}

export const SELECTED_WORK_COPY = {
  kicker: "09 · SELECTED WORK",
  heading: "Real Projects. Real Development Experience.",
  intro:
    "Local home-service websites built for clear presentation and estimate capture, alongside interactive web experiences demonstrating custom front-end execution.",
  leadGroupLabel: "LOCAL HOME-SERVICE WEBSITES",
  interactiveGroupLabel: "INTERACTIVE VISUAL EXPERIENCES",
  interactiveNote:
    "Panigale Papers and GT3 RS Teardown are interactive visual and front-end experiences demonstrating UI craft and scroll-driven execution, not local home-service business clients.",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "247-hvac",
    number: "01",
    name: "247 HVAC Long Island",
    type: "HVAC Business Website",
    group: "local-service",
    groupLabel: "LOCAL HOME-SERVICE WEBSITE",
    description:
      "Service presentation, location-focused SEO architecture, and estimate request experience.",
    url: "https://247-hvac-long-island-xi.vercel.app/",
    displayHost: "247-hvac-long-island-xi.vercel.app",
    assetKey: "247-hvac",
  },
  {
    id: "ela-moving",
    number: "02",
    name: "ELA Moving",
    type: "Moving Company Website",
    group: "local-service",
    groupLabel: "LOCAL HOME-SERVICE WEBSITE",
    description:
      "Professional business presentation, service pages, and conversion-focused layout.",
    url: "https://elamoving.vercel.app/",
    displayHost: "elamoving.vercel.app",
    assetKey: "ela-moving",
  },
  {
    id: "lcs-home-inspections",
    number: "03",
    name: "LCS Home Inspections",
    type: "Home Inspection Business Website",
    group: "local-service",
    groupLabel: "LOCAL HOME-SERVICE WEBSITE",
    description: "Website project for a local home inspection business.",
    url: "https://lcshomeinspections.glowingcoders.com/",
    displayHost: "lcshomeinspections.glowingcoders.com",
    assetKey: "lcs-home-inspections",
  },
  {
    id: "panigale-papers",
    number: "04",
    name: "Panigale Papers",
    type: "Interactive Motorcycle Web Experience",
    group: "interactive-experience",
    groupLabel: "INTERACTIVE VISUAL EXECUTION",
    description:
      "Visual presentation and interactive web design showcasing custom UI craft and modern front-end execution.",
    url: "https://panigale-papers-887a.vercel.app/",
    displayHost: "panigale-papers-887a.vercel.app",
    assetKey: "panigale-papers",
  },
  {
    id: "gt3rs-teardown",
    number: "05",
    name: "GT3 RS Teardown",
    type: "Interactive Automotive Experience",
    group: "interactive-experience",
    groupLabel: "INTERACTIVE VISUAL EXECUTION",
    description:
      "Scroll-driven storytelling and immersive product presentation demonstrating refined animations and layout precision.",
    url: "https://gt3rs-teardown.vercel.app/",
    displayHost: "gt3rs-teardown.vercel.app",
    assetKey: "gt3rs-teardown",
  },
];
