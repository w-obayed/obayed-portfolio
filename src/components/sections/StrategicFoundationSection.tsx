import {
  CUSTOMER_JOURNEY_STEPS,
  STRATEGIC_FOUNDATION_COPY,
  STRATEGIC_LAYERS,
  STRATEGIC_PILLARS,
} from "@/data/process";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";

export function StrategicFoundationSection() {
  return (
    <SectionShell
      id="foundation"
      kicker={STRATEGIC_FOUNDATION_COPY.kicker}
      heading={STRATEGIC_FOUNDATION_COPY.heading}
      intro={STRATEGIC_FOUNDATION_COPY.intro}
    >
      {/* 3-Layer Strategic Positioning: Website First -> Local SEO Built In -> AI When It Makes Sense */}
      <EditorialReveal>
        <div className="mb-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] md:mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] md:px-8">
            <span>STRATEGIC HIERARCHY</span>
            <span className="text-[var(--accent)]">
              FOUNDATION → DISCOVERY → OPTIONAL AUTOMATION
            </span>
          </div>
          <div className="grid grid-cols-1 gap-px bg-[var(--border-hairline)] lg:grid-cols-3">
            {STRATEGIC_LAYERS.map((layer) => (
              <div
                key={layer.number}
                className="flex flex-col justify-between gap-4 bg-[var(--bg-primary)] p-6 md:p-8"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[var(--accent)]">
                      {layer.number} · {layer.role}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {layer.title}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                    {layer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </EditorialReveal>

      {/* Three Content Pillars */}
      <EditorialReveal delay={0.06}>
        <div className="mb-8 grid grid-cols-1 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] md:mb-10 md:grid-cols-3">
          {STRATEGIC_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="space-y-3 bg-[var(--bg-surface)] p-6 md:p-8"
            >
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                {pillar.number} {"// PILLAR"}
              </p>
              <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] md:text-xl">
                {pillar.title}
              </h3>
              <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </EditorialReveal>

      {/* 4-Step Customer Journey */}
      <EditorialReveal delay={0.1}>
        <div className="editorial-plate p-6 md:p-8">
          <p className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            CUSTOMER JOURNEY FLOW
          </p>

          {/* Desktop Horizontal Rail */}
          <ol className="hidden lg:grid lg:grid-cols-4 lg:items-center lg:gap-0">
            {CUSTOMER_JOURNEY_STEPS.map((step, index) => (
              <li key={step.number} className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 shrink-0 bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {step.number}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {step.title}
                  </span>
                </div>
                {index < CUSTOMER_JOURNEY_STEPS.length - 1 && (
                  <div
                    className="mx-4 h-px flex-1 bg-[var(--border-hairline)]"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>

          {/* Mobile Vertical Spine Timeline */}
          <ol className="relative flex flex-col gap-5 border-l border-[var(--border-hairline)] pl-6 lg:hidden">
            {CUSTOMER_JOURNEY_STEPS.map((step) => (
              <li key={step.number} className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-surface)]"
                  aria-hidden="true"
                />
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {step.number}
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </EditorialReveal>
    </SectionShell>
  );
}
