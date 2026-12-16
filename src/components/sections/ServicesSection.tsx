import type { ReactNode } from "react";
import { CORE_SERVICES, SERVICES_SECTION_COPY } from "@/data/services";
import type { SiteAssetManifest } from "@/lib/asset-manifest";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionShell } from "@/components/ui/SectionShell";
import { ServicesIndexNav } from "@/components/sections/ServicesIndexNav";

export interface ServicesSectionProps {
  serviceAssets: SiteAssetManifest["services"];
}

function ServiceSchematicFallback({
  assetKey,
}: {
  assetKey: keyof SiteAssetManifest["services"];
}) {
  if (assetKey === "webDevelopment") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
          <span>UI WIREFRAME</span>
          <span className="text-[var(--accent)]">1440PX</span>
        </div>
        <div className="my-auto space-y-2 py-2">
          <div className="h-2.5 w-2/3 bg-[var(--bg-surface-hover)]" />
          <div className="h-5 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 flex items-center text-[9px] text-[var(--text-secondary)]">
            NEXT.JS APP ROUTER
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[9px]">
              NAV / CTA
            </div>
            <div className="h-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[9px]">
              RESPONSIVE
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
          <span>MOBILE + DESKTOP</span>
          <span>FOUNDATION</span>
        </div>
      </div>
    );
  }

  if (assetKey === "localSeo") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
          <span>SITE HIERARCHY</span>
          <span className="text-[var(--accent)]">SCALABLE</span>
        </div>
        <div className="my-auto space-y-1.5 py-2 text-[10px]">
          <div className="text-[var(--text-primary)]">/ (Home)</div>
          <div className="border-l border-[var(--border-hairline)] pl-3 space-y-1">
            <div className="text-[var(--text-secondary)]">
              ├─ /services/[service]
            </div>
            <div className="text-[var(--text-secondary)]">
              └─ /service-areas/[city]
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
          <span>SCHEMA + SITEMAP</span>
          <span>NO DOORWAYS</span>
        </div>
      </div>
    );
  }

  if (assetKey === "technicalSeo") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
          <span>TECHNICAL SEO</span>
          <span className="text-[var(--accent)]">CRAWLABLE</span>
        </div>
        <div className="my-auto space-y-2 py-2 text-[9px]">
          <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5">
            <span>CORE VITALS</span>
            <span className="text-[var(--text-secondary)]">FAST DELIVERY</span>
          </div>
          <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5">
            <span>SCHEMA + XML</span>
            <span className="text-[var(--text-secondary)]">INDEXING</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
          <span>CANONICALS</span>
          <span>FOUNDATION</span>
        </div>
      </div>
    );
  }

  if (assetKey === "ongoingSupport") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 font-mono-tech text-[10px] text-[var(--text-muted)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
          <span>ONGOING SUPPORT</span>
          <span className="text-[var(--accent)]">CONTINUITY</span>
        </div>
        <div className="my-auto space-y-2 py-2 text-[9px]">
          <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5">
            <span>CONTENT UPDATES</span>
            <span className="text-[var(--text-secondary)]">NEW PAGES</span>
          </div>
          <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5">
            <span>MAINTENANCE</span>
            <span className="text-[var(--text-secondary)]">FORM CHECKS</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
          <span>ON-PAGE SEO</span>
          <span>EVOLVING</span>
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
        <span>ESTIMATE FLOW</span>
        <span className="text-[var(--accent)]">VALIDATED</span>
      </div>
      <div className="my-auto space-y-2 py-2">
        <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[9px]">
          <span>01 INTAKE</span>
          <span className="text-[var(--text-secondary)]">SERVICE + NOTES</span>
        </div>
        <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[9px]">
          <span>02 VERIFY</span>
          <span className="text-[var(--text-secondary)]">SPAM CHECK</span>
        </div>
        <div className="flex items-center justify-between border border-[var(--accent)]/40 bg-[var(--accent-muted)] px-2.5 py-1.5 text-[9px] text-[var(--text-primary)]">
          <span>03 NOTIFY</span>
          <span className="text-[var(--accent)]">EMAIL + CONFIRM</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[9px]">
        <span>CLIENT + SERVER</span>
        <span>DIRECT ROUTE</span>
      </div>
    </div>
  );
}

export function ServicesSection({ serviceAssets }: ServicesSectionProps) {
  return (
    <SectionShell id="services">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Sticky Editorial Header & Section Index */}
        <div className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="space-y-4">
              <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {SERVICES_SECTION_COPY.kicker}
              </p>
              <h2 className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
                {SERVICES_SECTION_COPY.heading}
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                {SERVICES_SECTION_COPY.intro}
              </p>
            </div>

            <ServicesIndexNav
              items={CORE_SERVICES.map((service) => ({
                id: service.id,
                number: service.number,
                title: service.title,
              }))}
            />
          </div>
        </div>

        {/* Right Column — 5 Stacked Editorial Service Plates */}
        <div className="space-y-6 lg:col-span-8">
          {CORE_SERVICES.map((service, index) => {
            const asset = service.assetKey
              ? serviceAssets[service.assetKey]
              : undefined;

            const featureGrid: ReactNode = (
              <ul
                className={
                  service.assetKey
                    ? "space-y-2.5 text-sm text-[var(--text-secondary)] md:col-span-7"
                    : "grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[var(--text-secondary)] sm:grid-cols-2"
                }
              >
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 inline-block h-1 w-1 shrink-0 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="leading-[1.55]">{feature}</span>
                  </li>
                ))}
              </ul>
            );

            return (
              <EditorialReveal
                key={service.id}
                variant="plate"
                delay={index * 0.03}
              >
                <article
                  id={service.id}
                  className="scroll-mt-24 editorial-plate p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6 md:p-8"
                >
                  {/* Plate Header */}
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        {service.kicker}
                      </p>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] md:text-2xl">
                        {service.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-display text-3xl font-bold leading-none text-[var(--border-strong)] select-none md:text-4xl"
                    >
                      {service.number}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mb-6 max-w-2xl text-sm leading-[1.65] text-[var(--text-secondary)] md:text-[15px]">
                    {service.description}
                  </p>

                  {/* Features + Optional Media/Schematic Plate */}
                  {service.assetKey ? (
                    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
                      {featureGrid}
                      <div className="md:col-span-5">
                        <MediaFrame
                          asset={asset}
                          alt={`${service.title} editorial visual`}
                          aspect="4/3"
                          sizes="(max-width: 768px) 100vw, 24vw"
                          fallbackContent={
                            <ServiceSchematicFallback
                              assetKey={service.assetKey}
                            />
                          }
                        />
                      </div>
                    </div>
                  ) : (
                    featureGrid
                  )}

                  {/* Service 02 Architecture Note */}
                  {service.note && (
                    <div className="mt-6 border-l-2 border-[var(--border-strong)] pl-4 text-xs leading-[1.6] text-[var(--text-secondary)]">
                      {service.note}
                    </div>
                  )}

                  {/* Service 04 SEO Honesty Statement */}
                  {service.honestyStatement && (
                    <div className="mt-6 border border-[var(--border-strong)] bg-[var(--bg-primary)] p-4">
                      <p className="mb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        {service.honestyStatement.heading}
                      </p>
                      <p className="text-xs leading-[1.6] text-[var(--text-secondary)]">
                        {service.honestyStatement.body}
                      </p>
                    </div>
                  )}

                  {/* Connected System Relationship */}
                  <div className="mt-6 border-t border-[var(--border-hairline)] pt-3.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {service.worksWith}
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
