import {
  ONGOING_GROWTH_COPY,
  ONGOING_GROWTH_PILLARS,
} from "@/data/services";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";

export function OngoingGrowthSection() {
  return (
    <SectionShell
      id="support"
      kicker={ONGOING_GROWTH_COPY.kicker}
      heading={ONGOING_GROWTH_COPY.heading}
      intro={ONGOING_GROWTH_COPY.intro}
    >
      <EditorialReveal>
        <div className="grid grid-cols-1 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] md:grid-cols-3">
          {ONGOING_GROWTH_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="flex flex-col justify-between gap-4 bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:bg-[var(--bg-surface-hover)] md:p-8"
            >
              <div className="space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {pillar.number} {"// SUPPORT PILLAR"}
                </p>
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </EditorialReveal>

      <EditorialReveal delay={0.05}>
        <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-5 py-4 text-xs leading-[1.6] text-[var(--text-muted)]">
          <span className="mr-2 font-mono-tech uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Support Scope:
          </span>
          {ONGOING_GROWTH_COPY.arrangementNote}
        </div>
      </EditorialReveal>
    </SectionShell>
  );
}
