import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  SELECTED_WORK_COPY,
  type ProjectItem,
} from "@/data/projects";
import type { AssetDescriptor, SiteAssetManifest } from "@/lib/asset-manifest";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionShell } from "@/components/ui/SectionShell";

export interface SelectedWorkSectionProps {
  projectAssets: SiteAssetManifest["projects"];
}

function ProjectPreviewFallback({
  project,
  asset,
}: {
  project: ProjectItem;
  asset: AssetDescriptor;
}) {
  const isLocalService = project.group === "local-service";

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[#0B0B0B] p-4 font-mono-tech text-[10px] text-[var(--text-muted)] sm:p-5"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
        <span className="uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          {project.type}
        </span>
        <span
          className={
            isLocalService
              ? "text-[var(--accent)]"
              : "text-[var(--text-secondary)]"
          }
        >
          {project.number} // PLATE
        </span>
      </div>

      {/* Tailored dark UI wireframe silhouette per project archetype */}
      {project.id === "247-hvac" && (
        <div className="my-auto grid grid-cols-12 gap-2.5 py-3">
          <div className="col-span-7 space-y-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="h-2 w-1/2 bg-[var(--accent)]/60" />
            <div className="h-3.5 w-4/5 bg-[var(--text-primary)]/20" />
            <div className="h-2 w-3/4 bg-[var(--bg-surface-hover)]" />
            <div className="mt-2 inline-block border border-[var(--accent)]/60 bg-[var(--accent-muted)] px-2 py-1 text-[9px] text-[var(--accent)]">
              REQUEST ESTIMATE
            </div>
          </div>
          <div className="col-span-5 grid grid-rows-3 gap-1.5">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-[9px]">
              HEATING / COOLING
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-[9px]">
              LONG ISLAND SEO
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-[9px]">
              LEAD CAPTURE
            </div>
          </div>
        </div>
      )}

      {project.id === "ela-moving" && (
        <div className="my-auto space-y-2 py-3">
          <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="space-y-1.5">
              <div className="h-2.5 w-32 bg-[var(--text-primary)]/20" />
              <div className="h-2 w-24 bg-[var(--bg-surface-hover)]" />
            </div>
            <span className="border border-[var(--accent)]/60 px-2 py-1 text-[9px] text-[var(--accent)]">
              MOVING QUOTE
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[9px]">
              RESIDENTIAL
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[9px]">
              COMMERCIAL
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[9px]">
              PACKING
            </div>
          </div>
        </div>
      )}

      {project.id === "lcs-home-inspections" && (
        <div className="my-auto space-y-2 py-3">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="mb-2 flex justify-between text-[9px] text-[var(--text-secondary)]">
              <span>INSPECTION SCOPE</span>
              <span className="text-[var(--accent)]">LOCAL</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[9px]">
              <div className="h-5 border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 flex items-center">
                STRUCTURAL
              </div>
              <div className="h-5 border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 flex items-center">
                SYSTEMS
              </div>
            </div>
          </div>
        </div>
      )}

      {project.id === "panigale-papers" && (
        <div className="my-auto space-y-2 py-3">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="mb-2 flex items-center justify-between text-[9px]">
              <span className="text-[var(--text-primary)]">EDITORIAL BROADSHEET</span>
              <span>SCROLL SEQUENCE</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-8 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
              <div className="h-8 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
              <div className="h-8 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
            </div>
          </div>
        </div>
      )}

      {project.id === "gt3rs-teardown" && (
        <div className="my-auto space-y-2 py-3">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="mb-2 flex items-center justify-between text-[9px]">
              <span className="text-[var(--text-primary)]">INTERACTIVE TEARDOWN</span>
              <span>MOTION CRAFT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 flex-1 border border-[var(--border-hairline)] bg-[var(--bg-primary)]" />
              <div className="h-8 w-16 border border-[var(--border-strong)] bg-[var(--bg-primary)]" />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 text-[9px]">
        <span className="truncate">SCREENSHOT SLOT: {asset.expectedPath}</span>
        <span className="shrink-0 uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          LIVE URL
        </span>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  asset,
  sizes,
  delay = 0,
  featured = false,
}: {
  project: ProjectItem;
  asset: AssetDescriptor;
  sizes: string;
  delay?: number;
  featured?: boolean;
}) {
  const isLocalService = project.group === "local-service";

  return (
    <EditorialReveal variant="plate" delay={delay} className="h-full">
      <article className="group editorial-plate flex h-full flex-col justify-between p-4 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-5">
        <div className="space-y-4">
          <MediaFrame
            asset={asset}
            alt={`${project.name} — ${project.type} screenshot`}
            aspect="16/10"
            sizes={sizes}
            browserChrome={{
              url: project.displayHost,
              indexLabel: project.number,
            }}
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            fallbackContent={
              <ProjectPreviewFallback project={project} asset={asset} />
            }
            className="border-[var(--border-hairline)]"
          />

          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] ${
                  isLocalService
                    ? "border-[var(--accent)]/40 bg-[var(--accent-muted)] text-[var(--accent)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-muted)]"
                }`}
              >
                {project.groupLabel}
              </span>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                {project.type}
              </span>
            </div>

            <h3
              className={`font-display font-semibold tracking-tight text-[var(--text-primary)] ${
                featured ? "text-xl md:text-2xl" : "text-lg md:text-xl"
              }`}
            >
              {project.name}
            </h3>

            <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
              {project.description}
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View live project: ${project.name} (opens in a new tab)`}
            className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>View Live Project</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </article>
    </EditorialReveal>
  );
}

export function SelectedWorkSection({ projectAssets }: SelectedWorkSectionProps) {
  const leadProjects = PROJECTS.slice(0, 2);
  const secondaryProjects = PROJECTS.slice(2, 5);

  return (
    <SectionShell
      id="work"
      kicker={SELECTED_WORK_COPY.kicker}
      heading={SELECTED_WORK_COPY.heading}
      intro={SELECTED_WORK_COPY.intro}
    >
      {/* Row 1: Asymmetric 2-Plate Lead Showcase (7 / 5 Desktop Split) */}
      <p className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
        {SELECTED_WORK_COPY.leadGroupLabel}
      </p>

      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {leadProjects.map((project, index) => (
          <div
            key={project.id}
            className={index === 0 ? "lg:col-span-7" : "lg:col-span-5"}
          >
            <ProjectCard
              project={project}
              asset={projectAssets[project.assetKey]}
              sizes={
                index === 0
                  ? "(max-width: 1024px) 100vw, 56vw"
                  : "(max-width: 1024px) 100vw, 40vw"
              }
              delay={index * 0.04}
              featured={index === 0}
            />
          </div>
        ))}
      </div>

      {/* Row 2: 3-Column Editorial Showcase */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        {secondaryProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            asset={projectAssets[project.assetKey]}
            sizes="(max-width: 768px) 100vw, 33vw"
            delay={(index + 2) * 0.04}
          />
        ))}
      </div>

      {/* Context Clarification Note */}
      <p className="mt-8 border-l-2 border-[var(--border-strong)] pl-4 text-xs leading-[1.6] text-[var(--text-muted)]">
        {SELECTED_WORK_COPY.interactiveNote}
      </p>
    </SectionShell>
  );
}
