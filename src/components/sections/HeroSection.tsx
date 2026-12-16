import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import type { SiteAssetManifest } from "@/lib/asset-manifest";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { HeroStage } from "@/components/sections/HeroStage";
import { OpenInquiryButton } from "@/components/sections/inquiry/OpenInquiryButton";

export interface HeroSectionProps {
  heroAssets: SiteAssetManifest["hero"];
}

export function HeroSection({ heroAssets }: HeroSectionProps) {
  const posterNode =
    heroAssets.poster.exists && heroAssets.poster.publicUrl ? (
      <div className="relative h-full w-full bg-[var(--bg-primary)]">
        <Image
          src={heroAssets.poster.publicUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75 md:object-right"
        />
      </div>
    ) : (
      <div className="h-full w-full bg-[var(--bg-primary)]" />
    );

  const modelUrl =
    heroAssets.model.exists && heroAssets.model.publicUrl
      ? heroAssets.model.publicUrl
      : null;

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] w-full scroll-mt-16 items-center overflow-hidden bg-[var(--bg-primary)] py-16 md:py-24 lg:py-28"
    >
      {/* Layer 2: Full-Bleed 3D Background (or Static Poster on Mobile / Reduced Motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <HeroStage modelUrl={modelUrl} posterFallback={posterNode} />
      </div>

      {/* Layer 3: Directional Obsidian Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]/95 lg:bg-gradient-to-r lg:from-[#080808]/95 lg:via-[#080808]/70 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#080808] to-transparent"
      />

      {/* Layer 4: Foreground Editorial Content */}
      <Container className="relative z-20">
        <div className="max-w-3xl space-y-6 lg:space-y-7">
          <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            01 · {SITE_CONFIG.heroEyebrow}
          </p>

          <h1 className="font-display text-[34px] leading-[1.06] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[64px] lg:leading-[1.02]">
            {SITE_CONFIG.heroHeadlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <EditorialReveal stable delay={0.04}>
            <div className="space-y-6">
              <p className="max-w-2xl text-[15px] leading-[1.65] text-[var(--text-secondary)] md:text-lg">
                {SITE_CONFIG.heroSupportingCopy}
              </p>

              <p className="max-w-2xl border-l border-[var(--border-strong)] pl-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {SITE_CONFIG.audienceLine}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <OpenInquiryButton
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {SITE_CONFIG.primaryCta.label}
                </OpenInquiryButton>
                <Button
                  href={SITE_CONFIG.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {SITE_CONFIG.secondaryCta.label}
                </Button>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--border-hairline)] pt-6 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {SITE_CONFIG.heroFeatureLabels.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2.5"
                  >
                    <span
                      className="inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </Container>
    </section>
  );
}
