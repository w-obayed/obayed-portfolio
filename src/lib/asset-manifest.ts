import fs from "node:fs";
import path from "node:path";

export type AssetKind = "image" | "3d" | "video";

export interface AssetDescriptor {
  key: string;
  kind: AssetKind;
  expectedPath: string;
  publicUrl: string | null;
  exists: boolean;
  fallbackMode: string;
}

export interface SiteAssetManifest {
  hero: {
    model: AssetDescriptor;
    poster: AssetDescriptor;
  };
  about: {
    visual: AssetDescriptor;
  };
  services: {
    webDevelopment: AssetDescriptor;
    localSeo: AssetDescriptor;
    leadCapture: AssetDescriptor;
    technicalSeo: AssetDescriptor;
    ongoingSupport: AssetDescriptor;
    homepageConversionArchitecture: AssetDescriptor;
  };
  projects: {
    "247-hvac": AssetDescriptor;
    "ela-moving": AssetDescriptor;
    "lcs-home-inspections": AssetDescriptor;
    "panigale-papers": AssetDescriptor;
    "gt3rs-teardown": AssetDescriptor;
  };
  ai: {
    chat: AssetDescriptor;
    voice: AssetDescriptor;
    other: AssetDescriptor;
  };
  process: {
    ctaModel: AssetDescriptor;
  };
}

const PUBLIC_DIR = path.join(process.cwd(), "public");

function resolveAsset(
  key: string,
  kind: AssetKind,
  expectedRelativePath: string,
  fallbackMode: string,
  alternateRelativePaths: string[] = [],
  verifiedWorkerRelativePath?: string
): AssetDescriptor {
  let hasPublicDir = false;
  try {
    hasPublicDir = fs.existsSync(PUBLIC_DIR);
  } catch {
    hasPublicDir = false;
  }

  if (hasPublicDir) {
    const candidates = [expectedRelativePath, ...alternateRelativePaths];

    for (const rel of candidates) {
      const fullPath = path.join(PUBLIC_DIR, rel);
      if (fs.existsSync(fullPath)) {
        return {
          key,
          kind,
          expectedPath: `public/${expectedRelativePath}`,
          publicUrl: `/${rel.replace(/\\/g, "/")}`,
          exists: true,
          fallbackMode,
        };
      }
    }
  } else if (verifiedWorkerRelativePath) {
    // Cloudflare Workers serves `public/` via the ASSETS binding rather than `fs`.
    return {
      key,
      kind,
      expectedPath: `public/${expectedRelativePath}`,
      publicUrl: `/${verifiedWorkerRelativePath.replace(/\\/g, "/")}`,
      exists: true,
      fallbackMode,
    };
  }

  return {
    key,
    kind,
    expectedPath: `public/${expectedRelativePath}`,
    publicUrl: null,
    exists: false,
    fallbackMode,
  };
}

/**
 * Checks `public/images/` on the server so components never emit broken media
 * paths and can gracefully switch to static posters or CSS architectural visuals.
 */
export function getSiteAssetManifest(): SiteAssetManifest {
  return {
    hero: {
      model: resolveAsset(
        "hero.model",
        "3d",
        "images/hero/hero-object.glb",
        "Render static hero-poster.webp or CSS sculptural backdrop"
      ),
      poster: resolveAsset(
        "hero.poster",
        "image",
        "images/hero/hero-poster.webp",
        "Render CSS architectural obsidian plate",
        ["images/hero/hero-poster.jpg"],
        "images/hero/hero-poster.webp"
      ),
    },
    about: {
      visual: resolveAsset(
        "about.visual",
        "image",
        "images/about/about-visual.webp",
        "Render CSS blueprint architectural plate",
        [
          "images/about/Gemini_Generated_Image.jpeg",
          "images/about/hvac-technician-editorial.webp",
          "images/about/hvac-technician-editorial.jpg",
        ],
        "images/about/Gemini_Generated_Image.jpeg"
      ),
    },
    services: {
      webDevelopment: resolveAsset(
        "services.webDevelopment",
        "image",
        "images/services/web-development.webp",
        "Render CSS 1440px UI wireframe schematic",
        ["images/services/Gemini_Generated_Image (1).jpeg"],
        "images/services/Gemini_Generated_Image (1).jpeg"
      ),
      localSeo: resolveAsset(
        "services.localSeo",
        "image",
        "images/services/local-seo.webp",
        "Render CSS URL & schema schematic",
        ["images/services/Gemini_Generated_Image (2).jpeg"],
        "images/services/Gemini_Generated_Image (2).jpeg"
      ),
      leadCapture: resolveAsset(
        "services.leadCapture",
        "image",
        "images/services/lead-capture.webp",
        "Render CSS estimate intake schematic",
        ["images/services/Gemini_Generated_Image (3).jpeg"],
        "images/services/Gemini_Generated_Image (3).jpeg"
      ),
      technicalSeo: resolveAsset(
        "services.technicalSeo",
        "image",
        "images/services/technical-seo.webp",
        "Render CSS performance & technical SEO schematic",
        ["images/services/Gemini_Generated_Image (4).jpeg"],
        "images/services/Gemini_Generated_Image (4).jpeg"
      ),
      ongoingSupport: resolveAsset(
        "services.ongoingSupport",
        "image",
        "images/services/ongoing-support.webp",
        "Render CSS ongoing website & SEO support schematic",
        ["images/services/Gemini_Generated_Image (5).jpeg"],
        "images/services/Gemini_Generated_Image (5).jpeg"
      ),
      homepageConversionArchitecture: resolveAsset(
        "services.homepageConversionArchitecture",
        "image",
        "images/services/homepage-conversion-architecture.png",
        "Render compact CSS/SVG 9-part homepage architecture schematic",
        [
          "images/services/homepage-conversion-architecture.jpeg",
          "images/services/homepage-conversion-architecture.webp",
        ],
        "images/services/homepage-conversion-architecture.jpeg"
      ),
    },
    projects: {
      "247-hvac": resolveAsset(
        "projects.247-hvac",
        "image",
        "images/projects/247-hvac/homepage.webp",
        "Render browser-frame CSS placeholder with expected filename",
        [
          "images/projects/247-hvac/247 HVAC of Long Island _ Heating • Cooling • Air Conditioners Repair.png",
        ],
        "images/projects/247-hvac/247 HVAC of Long Island _ Heating • Cooling • Air Conditioners Repair.png"
      ),
      "ela-moving": resolveAsset(
        "projects.ela-moving",
        "image",
        "images/projects/ela-moving/homepage.webp",
        "Render browser-frame CSS placeholder with expected filename",
        [],
        "images/projects/ela-moving/homepage.webp"
      ),
      "lcs-home-inspections": resolveAsset(
        "projects.lcs-home-inspections",
        "image",
        "images/projects/lcs-home-inspections/homepage.webp",
        "Render browser-frame CSS placeholder with expected filename",
        [],
        "images/projects/lcs-home-inspections/homepage.webp"
      ),
      "panigale-papers": resolveAsset(
        "projects.panigale-papers",
        "image",
        "images/projects/panigale-papers/experience.webp",
        "Render browser-frame CSS placeholder with expected filename",
        [
          "images/projects/panigale-papers/Panigale V4 R — The Panigale Papers.png",
        ],
        "images/projects/panigale-papers/Panigale V4 R — The Panigale Papers.png"
      ),
      "gt3rs-teardown": resolveAsset(
        "projects.gt3rs-teardown",
        "image",
        "images/projects/gt3rs-teardown/experience.webp",
        "Render browser-frame CSS placeholder with expected filename",
        [],
        "images/projects/gt3rs-teardown/experience.webp"
      ),
    },
    ai: {
      chat: resolveAsset(
        "ai.chat",
        "image",
        "images/ai/ai-chat.webp",
        "Render CSS dark chat schematic",
        ["images/ai/Gemini_Generated_Image (8).jpeg"],
        "images/ai/Gemini_Generated_Image (8).jpeg"
      ),
      voice: resolveAsset(
        "ai.voice",
        "image",
        "images/ai/ai-voice.webp",
        "Render CSS voice intake schematic",
        ["images/ai/Gemini_Generated_Image (9).jpeg"],
        "images/ai/Gemini_Generated_Image (9).jpeg"
      ),
      other: resolveAsset(
        "ai.other",
        "image",
        "images/ai/ai-other-features.webp",
        "Render CSS AI workflow routing schematic",
        ["images/ai/Gemini_Generated_Image (10).jpeg"],
        "images/ai/Gemini_Generated_Image (10).jpeg"
      ),
    },
    process: {
      ctaModel: resolveAsset(
        "process.ctaModel",
        "3d",
        "images/process/cta-object.glb",
        "Render CSS ambient chrome orb plate"
      ),
    },
  };
}

export function getMissingAssets(
  manifest: SiteAssetManifest = getSiteAssetManifest()
): AssetDescriptor[] {
  const entries: AssetDescriptor[] = [
    manifest.hero.model,
    manifest.hero.poster,
    manifest.about.visual,
    manifest.services.webDevelopment,
    manifest.services.localSeo,
    manifest.services.leadCapture,
    manifest.services.technicalSeo,
    manifest.services.ongoingSupport,
    manifest.services.homepageConversionArchitecture,
    manifest.projects["247-hvac"],
    manifest.projects["ela-moving"],
    manifest.projects["lcs-home-inspections"],
    manifest.projects["panigale-papers"],
    manifest.projects["gt3rs-teardown"],
    manifest.ai.chat,
    manifest.ai.voice,
    manifest.ai.other,
    manifest.process.ctaModel,
  ];

  return entries.filter((item) => !item.exists);
}
