import { SITE_CONFIG } from "@/config/site";
import type { AssetDescriptor } from "@/lib/asset-manifest";
import { AmbientModelCanvas } from "@/components/three/AmbientModelCanvas";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { OpenInquiryButton } from "@/components/sections/inquiry/OpenInquiryButton";

export interface FinalCtaSectionProps {
  ctaModelAsset?: AssetDescriptor;
}

function FinalCtaArchitecturalPlate() {
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-square max-w-[260px] mx-auto flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 font-mono-tech text-[10px] text-[var(--text-muted)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
        <span>PLATE // NEXT-STEPS</span>
        <span className="text-[var(--accent)]">01</span>
      </div>

      {/* Concentric architectural blueprint lines */}
      <div className="relative mx-auto my-auto flex h-32 w-32 items-center justify-center rounded-full border border-[var(--border-hairline)]">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-strong)]">
          <div className="h-3 w-3 bg-[var(--accent)]" />
        </div>
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--border-hairline)]" />
        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[var(--border-hairline)]" />
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5">
        <span>DISCOVERY</span>
        <span>LOCAL GROWTH</span>
      </div>
    </div>
  );
}

export function FinalCtaSection({ ctaModelAsset }: FinalCtaSectionProps) {
  const plateFallback = <FinalCtaArchitecturalPlate />;

  return (
    <SectionShell id="next-steps">
      <EditorialReveal>
        <div className="editorial-plate grid grid-cols-1 items-center gap-8 p-6 sm:p-10 md:p-14 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-8">
            <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              NEXT STEPS
            </p>

            <h2 className="font-display text-[28px] leading-[1.1] font-bold tracking-[-0.03em] text-[var(--text-primary)] md:text-5xl md:leading-[1.06]">
              Let&apos;s Build a Better Digital Foundation for Your Business.
            </h2>

            <p className="max-w-2xl text-[15px] leading-[1.65] text-[var(--text-secondary)] md:text-base">
              Tell us about your business, your website, and what you want to
              improve. We&apos;ll discuss a practical next step.
            </p>

            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {SITE_CONFIG.additionalPositioning}
            </p>

            <div className="pt-2">
              <OpenInquiryButton
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {SITE_CONFIG.primaryCta.label}
              </OpenInquiryButton>
            </div>
          </div>

          <div className="lg:col-span-4">
            {ctaModelAsset?.exists && ctaModelAsset.publicUrl ? (
              <div className="mx-auto aspect-square max-w-[260px] border border-[var(--border-hairline)] bg-[var(--bg-primary)]">
                <AmbientModelCanvas
                  modelUrl={ctaModelAsset.publicUrl}
                  fallback={plateFallback}
                />
              </div>
            ) : (
              plateFallback
            )}
          </div>
        </div>
      </EditorialReveal>
    </SectionShell>
  );
}
