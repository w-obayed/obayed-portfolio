"use client";

import { useState, type ReactNode } from "react";

interface TechnicalModule {
  id: string;
  number: string;
  title: string;
  summary: string;
  tags: string[];
  branchX: number; // Target X coordinate in 1000px-wide SVG manifold
  icon: ReactNode;
}

const TECHNICAL_MODULES: TechnicalModule[] = [
  {
    id: "architecture",
    number: "01",
    title: "Website Architecture",
    summary:
      "Structured frontend, backend, database, and hosting layers designed for clarity and maintainability.",
    tags: ["Frontend", "Backend", "Database", "Hosting"],
    branchX: 100,
    icon: (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="14" height="4" stroke="currentColor" strokeWidth="1.3" />
        <rect x="3" y="9" width="14" height="4" stroke="currentColor" strokeWidth="1.3" />
        <rect x="3" y="15" width="14" height="2.5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: "performance",
    number: "02",
    title: "Performance",
    summary:
      "Optimized images, asset caching, and efficient page loading for smooth everyday browsing.",
    tags: ["Optimized Images", "Caching", "Efficient Loading"],
    branchX: 300,
    icon: (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M2.5 11h3l2.2-5 3.6 8 2.2-4h4"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "responsive",
    number: "03",
    title: "Responsive Design",
    summary:
      "Intentional desktop, tablet, and mobile layouts built so every screen size remains legible.",
    tags: ["Desktop", "Tablet", "Mobile Layouts"],
    branchX: 500,
    icon: (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="2.5" y="3.5" width="11" height="9" stroke="currentColor" strokeWidth="1.3" />
        <rect x="13" y="7.5" width="4.5" height="9" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5.5 15.5h5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: "security",
    number: "04",
    title: "Security",
    summary:
      "HTTPS transport, validated form handling, and practical data protection safeguards.",
    tags: ["HTTPS", "Secure Forms", "Data Protection"],
    branchX: 700,
    icon: (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M10 2.5L16 5v4.8c0 3.8-2.5 6.8-6 7.7-3.5-.9-6-3.9-6-7.7V5l6-2.5z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 10l1.7 1.7L12.8 8"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "technical-seo",
    number: "05",
    title: "Technical SEO",
    summary:
      "Clean XML sitemaps, metadata, structured data, and crawlable semantic markup.",
    tags: ["Sitemap", "Metadata", "Structured Data", "Crawlability"],
    branchX: 900,
    icon: (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="5.2" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M13 13l4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function TechnicalArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>("architecture");
  const activeModule =
    TECHNICAL_MODULES.find((m) => m.id === activeId) ?? TECHNICAL_MODULES[0];

  return (
    <div className="editorial-plate p-5 sm:p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#168CFF]">
            ENGINEERING ARCHITECTURE SCHEMATIC
          </p>
          <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
            Five connected technical modules supporting one cohesive website
          </p>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          SYSTEM OVERVIEW
        </span>
      </div>

      {/* Central Website Architecture Hub */}
      <div className="mx-auto max-w-md rounded-sm border border-[#168CFF]/50 bg-[#080808] p-4 text-center">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
          <span className="text-[#168CFF]">CENTRAL SYSTEM</span>
          <span className="text-[var(--text-muted)]">CORE FOUNDATION</span>
        </div>
        <p className="mt-3 font-display text-base font-bold tracking-tight text-[#F5F5F0]">
          Website Engineering Core
        </p>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5 font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#A3A3A3]">
          <span className="border border-[var(--border-hairline)] bg-[#151515] py-1">
            Frontend
          </span>
          <span className="border border-[var(--border-hairline)] bg-[#151515] py-1">
            Backend
          </span>
          <span className="border border-[var(--border-hairline)] bg-[#151515] py-1">
            Data
          </span>
          <span className="border border-[var(--border-hairline)] bg-[#151515] py-1">
            Hosting
          </span>
        </div>
      </div>

      {/* Desktop 5-Branch SVG Manifold (lg+) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 56"
        preserveAspectRatio="none"
        className="pointer-events-none hidden h-14 w-full lg:block"
      >
        {TECHNICAL_MODULES.map((mod) => {
          const isActive = mod.id === activeId;
          const d = `M 500 0 C 500 28, ${mod.branchX} 28, ${mod.branchX} 56`;
          return (
            <g key={mod.id}>
              <path
                d={d}
                fill="none"
                stroke={isActive ? "#168CFF" : "rgba(255,255,255,0.16)"}
                strokeWidth={isActive ? 1.8 : 1.15}
                className="transition-all duration-200"
              />
              <circle
                cx={mod.branchX}
                cy={53}
                r={isActive ? 3.5 : 2.5}
                fill={isActive ? "#168CFF" : "rgba(255,255,255,0.3)"}
                className="transition-all duration-200"
              />
            </g>
          );
        })}
        <circle cx="500" cy="3" r="3.5" fill="#168CFF" />
      </svg>

      {/* Mobile Vertical Connector Spine (< lg) */}
      <div
        aria-hidden="true"
        className="mx-auto h-5 w-px bg-[#168CFF]/60 lg:hidden"
      />

      {/* Five Connected Technical Modules */}
      <ol className="grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-3.5">
        {TECHNICAL_MODULES.map((mod) => {
          const isActive = mod.id === activeId;
          return (
            <li key={mod.id} className="flex">
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveId(mod.id)}
                onFocus={() => setActiveId(mod.id)}
                onClick={() => setActiveId(mod.id)}
                className={`flex w-full cursor-pointer flex-col justify-between rounded-sm border p-4 text-left transition-colors duration-200 ${
                  isActive
                    ? "border-[#168CFF] bg-[#168CFF]/10"
                    : "border-[var(--border-hairline)] bg-[#151515] hover:border-[var(--border-strong)] hover:bg-[#1C1C1C]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#168CFF]">
                      {mod.number}
                    </span>
                    <span
                      className={
                        isActive ? "text-[#168CFF]" : "text-[#A3A3A3]"
                      }
                    >
                      {mod.icon}
                    </span>
                  </div>

                  <h3 className="font-display text-sm font-semibold tracking-tight text-[#F5F5F0]">
                    {mod.title}
                  </h3>

                  <p className="text-xs leading-[1.55] text-[#A3A3A3]">
                    {mod.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
                  {mod.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border-hairline)] bg-[#080808] px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.08em] text-[#A3A3A3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Active Module Readout Bar */}
      <div
        aria-live="polite"
        className="mt-5 flex flex-col justify-between gap-2 border border-[var(--border-hairline)] bg-[#080808] px-4 py-3 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
          <span className="h-1.5 w-1.5 bg-[#168CFF]" aria-hidden="true" />
          <span className="text-[#168CFF]">
            MODULE {activeModule.number}: {activeModule.title}
          </span>
        </div>
        <p className="text-xs text-[#A3A3A3]">{activeModule.summary}</p>
      </div>
    </div>
  );
}
