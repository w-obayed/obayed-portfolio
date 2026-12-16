import {
  LOCAL_SEO_POINTS,
  LOCAL_SEO_QUALITY_NOTE,
  LOCAL_SEO_SECTION_COPY,
  LOCAL_SEO_URL_TREE,
} from "@/data/process";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { InteractiveLocalSeoSitemap } from "@/components/sections/InteractiveLocalSeoSitemap";

export function ScalableLocalSeoSection() {
  return (
    <SectionShell id="local-seo">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Narrative, Principles & Quality Control */}
        <div className="space-y-6 lg:col-span-6">
          <EditorialReveal>
            <div className="space-y-4">
              <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {LOCAL_SEO_SECTION_COPY.kicker}
              </p>
              <h2 className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
                {LOCAL_SEO_SECTION_COPY.heading}
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)] md:text-base">
                {LOCAL_SEO_SECTION_COPY.intro}
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {LOCAL_SEO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 py-3 text-sm">
                  <span
                    className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span className="leading-[1.6] text-[var(--text-secondary)]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-xs leading-[1.6] text-[var(--text-secondary)]">
              <p className="mb-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                EDITORIAL QUALITY &amp; SEARCH HONESTY
              </p>
              <p>{LOCAL_SEO_QUALITY_NOTE}</p>
            </div>
          </EditorialReveal>
        </div>

        {/* Right Column — Editorial URL Architecture Tree Diagram */}
        <div className="lg:col-span-6">
          <EditorialReveal delay={0.08}>
            <div className="editorial-plate p-5 sm:p-6 md:p-8">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                <span>URL ARCHITECTURE TREE</span>
                <span className="text-[var(--accent)]">INTERNAL LINKING</span>
              </div>

              <div className="space-y-4 font-mono-tech text-xs">
                {/* Root Node */}
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[var(--text-primary)]">
                    {LOCAL_SEO_URL_TREE.root}
                  </span>
                </div>

                {/* Branch Nodes */}
                <div className="ml-1 space-y-5 border-l border-[var(--border-hairline)] pl-4 sm:pl-5">
                  {LOCAL_SEO_URL_TREE.branches.map((branch) => (
                    <div key={branch.path} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-px w-3 shrink-0 bg-[var(--border-strong)] sm:w-4"
                          aria-hidden="true"
                        />
                        <span className="break-all text-[var(--text-primary)]">
                          {branch.path}
                        </span>
                      </div>

                      <p className="pl-5 text-[11px] leading-[1.5] text-[var(--text-muted)] sm:pl-6">
                        {branch.note}
                      </p>

                      <div className="ml-3 space-y-1.5 border-l border-[var(--border-hairline)] pl-3 text-[11px] text-[var(--text-secondary)] sm:ml-4 sm:pl-4">
                        {branch.examples.map((example, exIndex) => (
                          <div key={example} className="break-all">
                            <span
                              className="mr-1.5 text-[var(--text-muted)]"
                              aria-hidden="true"
                            >
                              {exIndex === branch.examples.length - 1
                                ? "└─"
                                : "├─"}
                            </span>
                            {example}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <span>CANONICALS · XML SITEMAP · ROBOTS.TXT</span>
                <span className="text-[var(--text-secondary)]">
                  UNIQUE CONTENT PER PAGE
                </span>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>

      {/* Interactive 4-Level Local SEO Sitemap Visualization */}
      <div className="mt-10 md:mt-12">
        <EditorialReveal delay={0.08}>
          <InteractiveLocalSeoSitemap />
        </EditorialReveal>
      </div>
    </SectionShell>
  );
}
