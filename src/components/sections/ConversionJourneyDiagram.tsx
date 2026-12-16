import type { ReactNode } from "react";

interface JourneyStage {
  number: string;
  label: string;
  description: string;
  illustrationTitle: string;
  illustration: ReactNode;
}

function StageHomepageIllustration() {
  return (
    <div
      role="img"
      aria-label="Miniature browser window showing navigation bar, hero banner, primary call-to-action button, and service preview cards"
      className="flex h-[124px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-2.5"
    >
      {/* Browser Top Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1 w-3 bg-white/20" />
          <span className="h-1 w-3 bg-white/20" />
          <span className="h-1 w-3 bg-white/20" />
        </div>
      </div>

      {/* Hero Banner + Primary CTA */}
      <div
        className="space-y-1.5 border border-[var(--border-hairline)] bg-[#121212] p-2"
        aria-hidden="true"
      >
        <div className="h-1.5 w-2/3 bg-[#F5F5F0]/75" />
        <div className="h-1 w-4/5 bg-[#A3A3A3]/40" />
        <div className="pt-0.5">
          <span className="inline-block h-2.5 w-10 rounded-[1px] bg-[#168CFF]" />
        </div>
      </div>

      {/* Service Preview Cards */}
      <div className="grid grid-cols-2 gap-1.5" aria-hidden="true">
        <div className="h-5 border border-[var(--border-hairline)] bg-[#151515] p-1">
          <span className="block h-1 w-2/3 bg-white/25" />
        </div>
        <div className="h-5 border border-[var(--border-hairline)] bg-[#151515] p-1">
          <span className="block h-1 w-2/3 bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function StageServicesIllustration() {
  return (
    <div
      role="img"
      aria-label="Three miniature service cards with icons, content lines, and an active selection highlight"
      className="flex h-[124px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-2.5"
    >
      <div
        className="flex items-center justify-between font-mono-tech text-[8px] uppercase tracking-[0.14em] text-[#A3A3A3]"
        aria-hidden="true"
      >
        <span>SERVICES</span>
        <span className="text-[#168CFF]">SELECTED</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
        {/* Card 1 */}
        <div className="space-y-1.5 border border-[var(--border-hairline)] bg-[#151515] p-1.5">
          <svg viewBox="0 0 16 16" className="h-3 w-3 text-[#A3A3A3]" fill="none">
            <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1.2" />
            <path d="M5 8h6" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <div className="h-1 w-full bg-white/25" />
          <div className="h-1 w-2/3 bg-white/15" />
        </div>

        {/* Card 2 — Selected */}
        <div className="space-y-1.5 border border-[#168CFF] bg-[#168CFF]/10 p-1.5">
          <div className="flex items-center justify-between">
            <svg viewBox="0 0 16 16" className="h-3 w-3 text-[#168CFF]" fill="none">
              <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M5.5 8l1.8 1.8L10.8 6.3" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="h-1.5 w-1.5 rounded-full bg-[#168CFF]" />
          </div>
          <div className="h-1 w-full bg-[#F5F5F0]/75" />
          <div className="h-1 w-3/4 bg-[#A3A3A3]/60" />
        </div>

        {/* Card 3 */}
        <div className="space-y-1.5 border border-[var(--border-hairline)] bg-[#151515] p-1.5">
          <svg viewBox="0 0 16 16" className="h-3 w-3 text-[#A3A3A3]" fill="none">
            <path d="M3 12L8 4l5 8H3z" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <div className="h-1 w-full bg-white/25" />
          <div className="h-1 w-2/3 bg-white/15" />
        </div>
      </div>

      <div
        className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-1.5"
        aria-hidden="true"
      >
        <span className="h-1 w-1/2 bg-white/20" />
        <span className="h-1.5 w-4 bg-[#168CFF]/70" />
      </div>
    </div>
  );
}

function StageTrustIllustration() {
  return (
    <div
      role="img"
      aria-label="Star rating representation, testimonial quote lines, and trust badge placeholders"
      className="flex h-[124px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-2.5"
    >
      {/* 5-Star Representation */}
      <div className="flex items-center justify-between" aria-hidden="true">
        <div className="flex items-center gap-1">
          {[0, 1, 2, 3, 4].map((idx) => (
            <svg
              key={idx}
              viewBox="0 0 12 12"
              className="h-2.5 w-2.5 text-[#168CFF]"
              fill="currentColor"
            >
              <path d="M6 0.8l1.55 3.14 3.46.5-2.5 2.44.59 3.45L6 8.7l-3.1 1.63.59-3.45L1 4.44l3.46-.5L6 0.8z" />
            </svg>
          ))}
        </div>
        <span className="font-mono-tech text-[8px] uppercase tracking-[0.12em] text-[#A3A3A3]">
          CREDIBILITY
        </span>
      </div>

      {/* Testimonial Card Skeleton */}
      <div
        className="space-y-1.5 border border-[var(--border-hairline)] bg-[#151515] p-2"
        aria-hidden="true"
      >
        <div className="h-1 w-full bg-[#F5F5F0]/55" />
        <div className="h-1 w-5/6 bg-[#A3A3A3]/45" />
        <div className="h-1 w-1/3 bg-[#168CFF]/60" />
      </div>

      {/* Trust Badge Placeholders */}
      <div className="grid grid-cols-2 gap-1.5" aria-hidden="true">
        <div className="flex h-5 items-center gap-1 border border-[var(--border-hairline)] bg-[#121212] px-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#168CFF]" />
          <span className="h-1 w-8 bg-white/25" />
        </div>
        <div className="flex h-5 items-center gap-1 border border-[var(--border-hairline)] bg-[#121212] px-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
          <span className="h-1 w-8 bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function StageEstimateFormIllustration() {
  return (
    <div
      role="img"
      aria-label="Minimal estimate request form with name, email, service selection fields, and submit button"
      className="flex h-[124px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-2.5"
    >
      <div
        className="grid grid-cols-2 gap-1.5"
        aria-hidden="true"
      >
        <div className="space-y-1">
          <span className="block h-1 w-6 bg-[#A3A3A3]/50" />
          <div className="h-4 border border-[var(--border-hairline)] bg-[#151515]" />
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-6 bg-[#A3A3A3]/50" />
          <div className="h-4 border border-[var(--border-hairline)] bg-[#151515]" />
        </div>
      </div>

      <div className="space-y-1" aria-hidden="true">
        <span className="block h-1 w-10 bg-[#A3A3A3]/50" />
        <div className="flex h-5 items-center justify-between border border-[var(--border-hairline)] bg-[#151515] px-1.5">
          <span className="h-1 w-12 bg-[#F5F5F0]/50" />
          <svg viewBox="0 0 10 10" className="h-2 w-2 text-[#A3A3A3]" fill="none">
            <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      <div
        className="flex h-5 items-center justify-center rounded-[1px] bg-[#168CFF]"
        aria-hidden="true"
      >
        <span className="h-1 w-10 bg-[#080808]" />
      </div>
    </div>
  );
}

function StageInquiryIllustration() {
  return (
    <div
      role="img"
      aria-label="Business notification panel displaying an incoming inquiry indicator and confirmation status"
      className="flex h-[124px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-2.5"
    >
      <div className="flex items-center justify-between" aria-hidden="true">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#168CFF]" />
          <span className="font-mono-tech text-[8px] uppercase tracking-[0.14em] text-[#F5F5F0]">
            INCOMING
          </span>
        </div>
        <span className="font-mono-tech text-[8px] text-[#168CFF]">
          WHEN CONFIGURED
        </span>
      </div>

      <div
        className="space-y-1.5 border border-[#168CFF]/40 bg-[#151515] p-2"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-1/2 bg-[#F5F5F0]/75" />
          <span className="h-1.5 w-4 bg-[#168CFF]/75" />
        </div>
        <div className="h-1 w-4/5 bg-[#A3A3A3]/45" />
        <div className="h-1 w-2/3 bg-[#A3A3A3]/35" />
      </div>

      <div
        className="flex items-center justify-between border border-[var(--border-hairline)] bg-[#121212] px-2 py-1"
        aria-hidden="true"
      >
        <span className="font-mono-tech text-[8px] uppercase tracking-[0.12em] text-[#A3A3A3]">
          STATUS: READY FOR REVIEW
        </span>
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-[#168CFF]" fill="none">
          <path d="M2.5 6.2l2.3 2.3L9.5 3.8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </div>
    </div>
  );
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: "01",
    label: "HOMEPAGE",
    description: "First impression and clear business offering.",
    illustrationTitle: "Homepage interface preview",
    illustration: <StageHomepageIllustration />,
  },
  {
    number: "02",
    label: "SERVICES",
    description: "Visitors discover the right solution.",
    illustrationTitle: "Services selection preview",
    illustration: <StageServicesIllustration />,
  },
  {
    number: "03",
    label: "TRUST",
    description: "Reviews and credibility build confidence.",
    illustrationTitle: "Trust and credibility preview",
    illustration: <StageTrustIllustration />,
  },
  {
    number: "04",
    label: "ESTIMATE FORM",
    description: "Visitors share their project requirements.",
    illustrationTitle: "Estimate form preview",
    illustration: <StageEstimateFormIllustration />,
  },
  {
    number: "05",
    label: "INQUIRY",
    description: "The business receives a new customer inquiry.",
    illustrationTitle: "Business inquiry notification preview",
    illustration: <StageInquiryIllustration />,
  },
];

export function ConversionJourneyDiagram() {
  return (
    <div className="editorial-plate p-5 sm:p-6 md:p-8">
      {/* Header Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
            CONVERSION FLOW DIAGRAM
          </p>
          <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
            Homepage → Services → Trust → Estimate Form → Inquiry
          </p>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          5-STAGE PATHWAY
        </span>
      </div>

      {/* Desktop Continuous Horizontal SVG Pathway + 5 Nodes */}
      <div className="relative">
        {/* Horizontal SVG Track (Desktop lg+) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 32"
          preserveAspectRatio="none"
          className="pointer-events-none hidden h-8 w-full lg:block"
        >
          {/* Base Neutral Line */}
          <line
            x1="100"
            y1="16"
            x2="900"
            y2="16"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.25"
          />

          {/* Subtle Animated Electric-Blue Pulse */}
          <line
            x1="100"
            y1="16"
            x2="900"
            y2="16"
            stroke="#168CFF"
            strokeWidth="2"
            strokeDasharray="110 890"
            strokeLinecap="round"
            className="animate-journey-pulse-x"
          />

          {/* Directional Arrowheads Between the 5 Equal Columns */}
          {[200, 400, 600, 800].map((x) => (
            <path
              key={x}
              d={`M ${x - 5} 11 L ${x + 3} 16 L ${x - 5} 21`}
              fill="none"
              stroke="#168CFF"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Node Anchor Dots */}
          {[100, 300, 500, 700, 900].map((x) => (
            <circle key={x} cx={x} cy="16" r="3.5" fill="#168CFF" />
          ))}
        </svg>

        {/* Mobile / Tablet Vertical Connector Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-4 top-6 w-px bg-[var(--border-hairline)] lg:hidden"
        >
          <svg
            viewBox="0 0 4 400"
            preserveAspectRatio="none"
            className="h-full w-1 -translate-x-[1.5px]"
          >
            <line
              x1="2"
              y1="0"
              x2="2"
              y2="400"
              stroke="#168CFF"
              strokeWidth="2"
              strokeDasharray="65 335"
              className="animate-journey-pulse-y"
            />
          </svg>
        </div>

        {/* 5 Journey Nodes */}
        <ol className="grid grid-cols-1 gap-4 pl-10 sm:gap-5 lg:grid-cols-5 lg:gap-4 lg:pl-0">
          {JOURNEY_STAGES.map((stage, index) => (
            <li key={stage.number} className="relative flex flex-col">
              {/* Mobile Vertical Node Marker + Downward Arrow */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#168CFF] bg-[#080808] lg:hidden"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#168CFF]" />
              </span>

              <div className="group flex h-full flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[#151515] p-3.5 transition-colors duration-200 hover:border-[#168CFF]/75 hover:bg-[var(--bg-surface-hover)]">
                <div className="space-y-3">
                  {/* Stage Index & Label */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#168CFF]">
                      {stage.number} · {stage.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[#168CFF]"
                    />
                  </div>

                  {/* Miniature CSS/SVG Interface Illustration */}
                  {stage.illustration}
                </div>

                {/* Short Description */}
                <p className="mt-3 text-xs leading-[1.55] text-[var(--text-secondary)]">
                  {stage.description}
                </p>
              </div>

              {/* Mobile Downward Arrowhead Between Stages */}
              {index < JOURNEY_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3.5 -left-[29px] text-[#168CFF] lg:hidden"
                >
                  <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="none">
                    <path
                      d="M2 3l3 3 3-3"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
