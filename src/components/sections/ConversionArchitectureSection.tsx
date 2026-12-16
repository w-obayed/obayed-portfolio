import {
  CONVERSION_SECTION_COPY,
  HOMEPAGE_BLUEPRINT_ITEMS,
  HONEST_REVIEWS_NOTE,
} from "@/data/process";
import type { AssetDescriptor } from "@/lib/asset-manifest";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionShell } from "@/components/ui/SectionShell";
import { ConversionJourneyDiagram } from "@/components/sections/ConversionJourneyDiagram";

export interface ConversionArchitectureSectionProps {
  conversionAsset?: AssetDescriptor;
}

function ConversionArchitectureFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        <span>PAGE ARCHITECTURE // 16:9</span>
        <span className="text-[var(--accent)]">9 MODULES</span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2 py-3 sm:gap-2.5">
        {HOMEPAGE_BLUEPRINT_ITEMS.map((item, idx) => {
          const isKeyAction = idx === 0 || idx === 8;
          return (
            <div
              key={item.number}
              className={`flex flex-col justify-between border p-2 sm:p-2.5 ${
                isKeyAction
                  ? "border-[var(--accent)]/50 bg-[var(--accent-muted)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono-tech text-[9px] ${
                    isKeyAction
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {item.number}
                </span>
                <svg
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 text-[var(--border-strong)]"
                  fill="none"
                >
                  <path
                    d="M2 6h8M7 3l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="mt-1.5 truncate font-mono-tech text-[9px] uppercase tracking-[0.08em] text-[var(--text-primary)]">
                {item.title}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        <span>CLARITY → TRUST → ACTION</span>
        <span className="text-[var(--accent)]">ESTIMATE READY</span>
      </div>
    </div>
  );
}

export function ConversionArchitectureSection({
  conversionAsset,
}: ConversionArchitectureSectionProps) {
  return (
    <SectionShell id="conversion">
      {/* Balanced Two-Column Top Row: Narrative + Wide Landscape Visual */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Conversion Narrative & Genuine Reviews Principle */}
        <div className="space-y-5 lg:col-span-5">
          <EditorialReveal>
            <div className="space-y-3.5">
              <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {CONVERSION_SECTION_COPY.kicker}
              </p>
              <h2 className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
                {CONVERSION_SECTION_COPY.heading}
              </h2>
              <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)] md:text-base">
                {CONVERSION_SECTION_COPY.intro}
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <div className="border-l-2 border-[var(--accent)] bg-[var(--bg-surface)] p-4 text-sm leading-[1.55] text-[var(--text-secondary)]">
              <p className="mb-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                AUTHENTIC TRUST STANDARD
              </p>
              <p>{HONEST_REVIEWS_NOTE}</p>
            </div>
          </EditorialReveal>
        </div>

        {/* Right Column — Wide Landscape Conversion Architecture Visual */}
        <div className="lg:col-span-7">
          <EditorialReveal variant="plate" delay={0.06}>
            <MediaFrame
              asset={conversionAsset}
              alt="Nine-part local service homepage conversion architecture showing hero, company overview, services, trust signals, projects, service areas, FAQs, and estimate intake flow"
              aspect="video"
              sizes="(max-width: 1024px) 100vw, 56vw"
              frameHeader={{
                leftLabel: "HOMEPAGE CONVERSION ARCHITECTURE",
                rightLabel: "SPEC // CONV-09",
              }}
              frameFooter={{
                leftLabel: "9-PART STRUCTURED FLOW",
                rightLabel: "LOCAL SERVICE BLUEPRINT",
                accentRight: true,
              }}
              fallbackContent={<ConversionArchitectureFallback />}
            />
          </EditorialReveal>
        </div>
      </div>

      {/* Compact Supporting 9-Part Homepage Blueprint Grid */}
      <div className="mt-8">
        <EditorialReveal variant="ledger" delay={0.07}>
          <div className="double-rule-y bg-[var(--bg-surface)] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span>9-PART HOMEPAGE BLUEPRINT</span>
              <span>SPEC // CONV-09</span>
            </div>

            <ol className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {HOMEPAGE_BLUEPRINT_ITEMS.map((item) => (
                <li
                  key={item.number}
                  className="border-l border-[var(--border-hairline)] pl-3"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                      {item.number}
                    </span>
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {item.title}
                    </span>
                  </div>
                  {item.description && (
                    <p className="mt-1 text-xs leading-[1.5] text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </EditorialReveal>
      </div>

      {/* Five-Stage Conversion Journey Diagram */}
      <div className="mt-8 md:mt-10">
        <EditorialReveal delay={0.08}>
          <ConversionJourneyDiagram />
        </EditorialReveal>
      </div>
    </SectionShell>
  );
}
