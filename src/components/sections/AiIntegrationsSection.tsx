import {
  AI_OPTIONS,
  AI_OVERSIGHT_NOTE,
  AI_SECTION_COPY,
  AI_TRANSPARENCY_NOTE,
  type AiIntegrationOption,
} from "@/data/ai-integrations";
import type { SiteAssetManifest } from "@/lib/asset-manifest";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionShell } from "@/components/ui/SectionShell";

export interface AiIntegrationsSectionProps {
  aiAssets: SiteAssetManifest["ai"];
}

function AiSchematicFallback({ optionId }: { optionId: string }) {
  if (optionId === "ai-chat") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
          <span>ON-SITE ASSISTANT</span>
          <span className="text-[var(--accent)]">OPTIONAL</span>
        </div>
        <div className="my-auto space-y-2 py-2 text-[9px]">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-secondary)]">
            Q: SERVICE SCOPE &amp; COVERAGE AREA?
          </div>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]">
            A: EXPLAINS SERVICES → GUIDES TO ESTIMATE FORM
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
          <span>HUMAN REVIEW</span>
          <span>HANDOFF READY</span>
        </div>
      </div>
    );
  }

  if (optionId === "ai-voice") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
          <span>CALL RECEPTION WORKFLOW</span>
          <span className="text-[var(--accent)]">OPTIONAL</span>
        </div>
        <div className="my-auto space-y-1.5 py-2 text-[9px]">
          <div className="flex justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5">
            <span>01 INCOMING CALL</span>
            <span className="text-[var(--text-secondary)]">COMMON Q&amp;A</span>
          </div>
          <div className="flex justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5">
            <span>02 COLLECT DETAILS</span>
            <span className="text-[var(--text-secondary)]">TEAM FOLLOW-UP</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
          <span>STAFF OVERSIGHT</span>
          <span>CALL CAPTURE</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
        <span>WORKFLOW AUTOMATION</span>
        <span className="text-[var(--accent)]">TAILORED</span>
      </div>
      <div className="my-auto grid grid-cols-2 gap-2 py-2 text-[9px]">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)]">
          INQUIRY ROUTING
        </div>
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)]">
          LEAD QUALIFICATION
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
        <span>WORKFLOW FIT</span>
        <span>TEAM CONTROL</span>
      </div>
    </div>
  );
}

function AiOptionCard({
  option,
  aiAssets,
  delay,
}: {
  option: AiIntegrationOption;
  aiAssets: SiteAssetManifest["ai"];
  delay: number;
}) {
  const asset = option.assetKey ? aiAssets[option.assetKey] : undefined;

  return (
    <EditorialReveal delay={delay} className="h-full">
      <article className="editorial-plate flex h-full flex-col justify-between p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {option.optionLabel}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {option.useCaseLabel}
            </span>
          </div>

          <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            {option.title}
          </h3>

          {option.summary && (
            <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
              {option.summary}
            </p>
          )}

          <MediaFrame
            asset={asset}
            alt={`${option.title} workflow schematic`}
            aspect="16/10"
            sizes="(max-width: 1024px) 100vw, 30vw"
            fallbackContent={<AiSchematicFallback optionId={option.id} />}
          />

          <ul className="space-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--text-secondary)]">
            {option.capabilities.map((capability) => (
              <li key={capability} className="flex items-start gap-2.5">
                <span
                  className="mt-2 inline-block h-1 w-1 shrink-0 bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="leading-[1.55]">{capability}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 border-t border-[var(--border-hairline)] pt-3.5 text-xs leading-[1.55] text-[var(--text-muted)]">
          {option.oversightNote}
        </p>
      </article>
    </EditorialReveal>
  );
}

export function AiIntegrationsSection({
  aiAssets,
}: AiIntegrationsSectionProps) {
  return (
    <SectionShell
      id="ai"
      kicker={AI_SECTION_COPY.kicker}
      heading={AI_SECTION_COPY.heading}
      intro={AI_SECTION_COPY.intro}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {AI_OPTIONS.map((option, index) => (
          <AiOptionCard
            key={option.id}
            option={option}
            aiAssets={aiAssets}
            delay={index * 0.05}
          />
        ))}
      </div>

      <EditorialReveal delay={0.1}>
        <div className="mt-8 space-y-3 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 md:p-6">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
            TRANSPARENCY &amp; HUMAN OVERSIGHT
          </p>
          <p className="text-sm leading-[1.65] text-[var(--text-primary)]">
            {AI_TRANSPARENCY_NOTE}
          </p>
          <p className="text-xs leading-[1.6] text-[var(--text-secondary)]">
            {AI_OVERSIGHT_NOTE}
          </p>
        </div>
      </EditorialReveal>
    </SectionShell>
  );
}
