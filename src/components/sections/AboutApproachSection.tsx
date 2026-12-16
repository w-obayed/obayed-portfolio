import { ABOUT_COPY, ABOUT_PRINCIPLES } from "@/data/process";
import type { SiteAssetManifest } from "@/lib/asset-manifest";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionShell } from "@/components/ui/SectionShell";

export interface AboutApproachSectionProps {
  aboutAsset?: SiteAssetManifest["about"];
}

export function AboutApproachSection({
  aboutAsset,
}: AboutApproachSectionProps) {
  return (
    <SectionShell id="about">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Left Column — CSS Architectural Blueprint Plate + Editorial Spine */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-[var(--border-hairline)] lg:pr-12">
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span className="kicker-rule">{ABOUT_COPY.kicker}</span>
              <span>{ABOUT_COPY.folioLabel}</span>
            </div>

            <EditorialReveal>
              <MediaFrame
                asset={aboutAsset?.visual}
                alt="Custom web engineering, local SEO analytics, and practical digital strategy"
                aspect="4/3"
                sizes="(max-width: 1024px) 100vw, 38vw"
                frameHeader={{
                  leftLabel: "BLUEPRINT // CUSTOM_BUILD",
                  rightLabel: "NO TEMPLATES",
                }}
                frameFooter={{
                  leftLabel: "RESPONSIVE ARCHITECTURE",
                  rightLabel: "BESPOKE SPEC",
                  accentRight: true,
                }}
                fallbackContent={
                  <div
                    aria-label="Custom local-service website architecture blueprint"
                    className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-5"
                  >
                    {/* Wireframe Skeleton */}
                    <div className="my-auto space-y-3" aria-hidden="true">
                      <div className="flex items-center justify-between">
                        <div className="h-2.5 w-1/3 bg-[var(--bg-surface-hover)]" />
                        <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                          GRID_12
                        </span>
                      </div>

                      <div className="flex h-9 w-full items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                        [SERVICE_CATEGORY] · [PRIMARY_MARKET]
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <div className="flex h-16 flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                          <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                            HERO_CTA
                          </span>
                        </div>
                        <div className="flex h-16 flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                          <span className="h-1.5 w-6 bg-[var(--border-strong)]" />
                          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                            LOCAL_SEO
                          </span>
                        </div>
                        <div className="flex h-16 flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                          <span className="h-1.5 w-6 bg-[var(--border-strong)]" />
                          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                            ESTIMATE
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                          CORE_VITALS
                        </div>
                        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                          SCHEMA_JSONLD
                        </div>
                      </div>
                    </div>
                  </div>
                }
              />
            </EditorialReveal>
          </div>

          <p className="hidden pt-8 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] lg:block">
            {ABOUT_COPY.footnote}
          </p>
        </div>

        {/* Right Column — Narrative & Principles Ledger */}
        <div className="space-y-8 lg:col-span-7 lg:pl-12">
          <EditorialReveal delay={0.05}>
            <div className="space-y-5">
              <h2 className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
                {ABOUT_COPY.heading}
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)] md:text-base">
                {ABOUT_COPY.lead}
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal variant="ledger" delay={0.08}>
            <ol className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {ABOUT_PRINCIPLES.map((principle, index) => (
                <li
                  key={principle}
                  className="flex items-start gap-4 py-4 md:py-4.5"
                >
                  <span className="shrink-0 pt-0.5 font-mono-tech text-xs text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-[1.6] text-[var(--text-primary)] md:text-[15px]">
                    {principle}
                  </span>
                </li>
              ))}
            </ol>
          </EditorialReveal>
        </div>
      </div>
    </SectionShell>
  );
}
