"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChevronDown, ChevronRight, RotateCcw } from "lucide-react";

type NodeLevel = 1 | 2 | 3 | 4;

interface SitemapNodeMeta {
  id: string;
  level: NodeLevel;
  label: string;
  subItems?: string[];
  pageType: string;
  exampleTitle: string;
  parentPage: string;
  purpose: string;
  relationship: string;
}

const ROOT_NODE: SitemapNodeMeta = {
  id: "home",
  level: 1,
  label: "HOME",
  subItems: ["About", "Contact", "Request an Estimate"],
  pageType: "Level 01 · Main Website Root",
  exampleTitle: "Home — Core Brand, Services & Estimate Pathway",
  parentPage: "Top-level domain (/)",
  purpose:
    "Establishes immediate credibility, introduces core trade capabilities, and routes visitors to dedicated service pages, coverage areas, or the estimate form.",
  relationship:
    "Links directly to About, Contact, Request an Estimate, and all primary Level 02 service categories.",
};

const SERVICE_NODES: SitemapNodeMeta[] = [
  {
    id: "hvac-services",
    level: 2,
    label: "HVAC Services",
    pageType: "Level 02 · Service Hub Page",
    exampleTitle: "HVAC Services — Residential & Commercial Heating and Cooling",
    parentPage: "Home (/)",
    purpose:
      "Organizes heating, cooling, and system maintenance offerings in one structured overview.",
    relationship:
      "Connects downward to specialized HVAC service pages, served counties, and estimate requests.",
  },
  {
    id: "ac-repair",
    level: 2,
    label: "Air Conditioning Repair",
    pageType: "Level 02 · Individual Service Page",
    exampleTitle: "Air Conditioning Repair — Diagnostics, Service Scope & FAQs",
    parentPage: "Home (/) → HVAC Services",
    purpose:
      "Explains AC repair scope, common issues addressed, and what homeowners can expect before requesting an estimate.",
    relationship:
      "Links to relevant served locations and pairs with service-area pages where genuinely offered.",
  },
  {
    id: "heating-installation",
    level: 2,
    label: "Heating Installation",
    pageType: "Level 02 · Individual Service Page",
    exampleTitle: "Heating Installation — System Replacement & Sizing Guidance",
    parentPage: "Home (/) → HVAC Services",
    purpose:
      "Details furnace, boiler, or heat-pump installation workflows for homeowners planning an upgrade.",
    relationship:
      "Connects to regional coverage pages and routes project inquiries directly to the estimate workflow.",
  },
  {
    id: "plumbing-services",
    level: 2,
    label: "Plumbing Services",
    pageType: "Level 02 · Service Hub Page",
    exampleTitle: "Plumbing Services — Repairs, Piping & Diagnostics",
    parentPage: "Home (/)",
    purpose:
      "Presents core residential and commercial plumbing capabilities clearly without crowding unrelated trades.",
    relationship:
      "Links to dedicated plumbing sub-services, real service areas, and the estimate request flow.",
  },
  {
    id: "drain-cleaning",
    level: 2,
    label: "Drain Cleaning",
    pageType: "Level 02 · Individual Service Page",
    exampleTitle: "Drain Cleaning — Inspection, Clearing & Prevention",
    parentPage: "Home (/) → Plumbing Services",
    purpose:
      "Helps homeowners understand drain clearing methods, preparation steps, and when to schedule an evaluation.",
    relationship:
      "Connects naturally to local coverage pages such as Queens and Brooklyn where the service is active.",
  },
  {
    id: "emergency-plumbing",
    level: 2,
    label: "Emergency Plumbing",
    pageType: "Level 02 · Individual Service Page",
    exampleTitle: "Emergency Plumbing — Urgent Leak & Pipe Response",
    parentPage: "Home (/) → Plumbing Services",
    purpose:
      "Provides clear urgent-issue guidance and immediate contact pathways for time-sensitive plumbing problems.",
    relationship:
      "Links to active urban/county coverage pages and prioritized inquiry intake.",
  },
];

const LOCATION_NODES: SitemapNodeMeta[] = [
  {
    id: "nassau-county",
    level: 3,
    label: "Nassau County",
    pageType: "Level 03 · Location Page",
    exampleTitle: "Nassau County Service Area — Local Coverage & Services",
    parentPage: "Home (/) → Service Areas",
    purpose:
      "Provides genuinely relevant local coverage details, supported towns, and available services for Nassau County.",
    relationship:
      "Bridges regional visitors to specific service-area combinations and the estimate form.",
  },
  {
    id: "suffolk-county",
    level: 3,
    label: "Suffolk County",
    pageType: "Level 03 · Location Page",
    exampleTitle: "Suffolk County Service Area — Local Coverage & Services",
    parentPage: "Home (/) → Service Areas",
    purpose:
      "Outlines real service availability, regional housing considerations, and core offerings in Suffolk County.",
    relationship:
      "Connects local homeowners to relevant heating and HVAC installation pages.",
  },
  {
    id: "queens",
    level: 3,
    label: "Queens",
    pageType: "Level 03 · Location Page",
    exampleTitle: "Queens Service Area — Neighborhood Coverage & Services",
    parentPage: "Home (/) → Service Areas",
    purpose:
      "Presents practical service information tailored to residential and multi-family properties in Queens.",
    relationship:
      "Links to active service-area combinations like Drain Cleaning in Queens.",
  },
  {
    id: "brooklyn",
    level: 3,
    label: "Brooklyn",
    pageType: "Level 03 · Location Page",
    exampleTitle: "Brooklyn Service Area — Local Plumbing & Trade Support",
    parentPage: "Home (/) → Service Areas",
    purpose:
      "Describes real service coverage and property-specific considerations for Brooklyn homeowners.",
    relationship:
      "Links to relevant service pages and Emergency Plumbing in Brooklyn.",
  },
];

const COMBINATION_NODES: SitemapNodeMeta[] = [
  {
    id: "ac-repair-nassau",
    level: 4,
    label: "AC Repair in Nassau County",
    pageType: "Level 04 · Service-Area Combination",
    exampleTitle: "Air Conditioning Repair in Nassau County",
    parentPage: "Air Conditioning Repair + Nassau County",
    purpose:
      "Serves homeowners searching for a specific trade in a specific county with unique local scope and FAQs.",
    relationship:
      "Cross-links back to HVAC Services, Nassau County, and routes directly to Request an Estimate.",
  },
  {
    id: "heating-installation-suffolk",
    level: 4,
    label: "Heating Installation in Suffolk County",
    pageType: "Level 04 · Service-Area Combination",
    exampleTitle: "Heating Installation in Suffolk County",
    parentPage: "Heating Installation + Suffolk County",
    purpose:
      "Explains heating installation options for Suffolk County homes with distinct, non-duplicated content.",
    relationship:
      "Connects Heating Installation and Suffolk County pages to the estimate inquiry form.",
  },
  {
    id: "drain-cleaning-queens",
    level: 4,
    label: "Drain Cleaning in Queens",
    pageType: "Level 04 · Service-Area Combination",
    exampleTitle: "Drain Cleaning in Queens",
    parentPage: "Drain Cleaning + Queens",
    purpose:
      "Addresses common drain issues in Queens properties with practical service scope and clear next steps.",
    relationship:
      "Connects Drain Cleaning and Queens location pages to estimate intake.",
  },
  {
    id: "emergency-plumbing-brooklyn",
    level: 4,
    label: "Emergency Plumbing in Brooklyn",
    pageType: "Level 04 · Service-Area Combination",
    exampleTitle: "Emergency Plumbing in Brooklyn",
    parentPage: "Emergency Plumbing + Brooklyn",
    purpose:
      "Provides urgent plumbing guidance and direct contact pathways specifically for Brooklyn residents.",
    relationship:
      "Links back to Emergency Plumbing, Brooklyn coverage, and direct contact actions.",
  },
];

const SERVICE_TO_LOCATIONS: Record<string, string[]> = {
  "hvac-services": ["nassau-county", "suffolk-county"],
  "ac-repair": ["nassau-county", "queens"],
  "heating-installation": ["suffolk-county", "nassau-county"],
  "plumbing-services": ["queens", "brooklyn", "nassau-county"],
  "drain-cleaning": ["queens", "brooklyn"],
  "emergency-plumbing": ["brooklyn", "queens"],
};

const LOCATION_TO_COMBINATIONS: Record<string, string[]> = {
  "nassau-county": ["ac-repair-nassau"],
  "suffolk-county": ["heating-installation-suffolk"],
  queens: ["drain-cleaning-queens"],
  brooklyn: ["emergency-plumbing-brooklyn"],
};

const ALL_NODES_MAP: Record<string, SitemapNodeMeta> = [
  ROOT_NODE,
  ...SERVICE_NODES,
  ...LOCATION_NODES,
  ...COMBINATION_NODES,
].reduce<Record<string, SitemapNodeMeta>>((acc, node) => {
  acc[node.id] = node;
  return acc;
}, {});

interface ConnectorPath {
  id: string;
  d: string;
  active: boolean;
}

export function InteractiveLocalSeoSitemap() {
  const [homeExpanded, setHomeExpanded] = useState(true);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(
    "hvac-services"
  );
  const [activeLocationId, setActiveLocationId] = useState<string | null>(
    "nassau-county"
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>("hvac-services");

  const treeCanvasRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [connectors, setConnectors] = useState<ConnectorPath[]>([]);

  const visibleServices = useMemo(
    () => (homeExpanded ? SERVICE_NODES : []),
    [homeExpanded]
  );

  const visibleLocations = useMemo(() => {
    if (!homeExpanded || !activeServiceId) return [];
    const allowedIds = SERVICE_TO_LOCATIONS[activeServiceId] ?? [];
    return LOCATION_NODES.filter((loc) => allowedIds.includes(loc.id));
  }, [homeExpanded, activeServiceId]);

  const visibleCombinations = useMemo(() => {
    if (!homeExpanded || !activeServiceId || !activeLocationId) return [];
    const allowedIds = LOCATION_TO_COMBINATIONS[activeLocationId] ?? [];
    return COMBINATION_NODES.filter((combo) => allowedIds.includes(combo.id));
  }, [homeExpanded, activeServiceId, activeLocationId]);

  const selectedNode = ALL_NODES_MAP[selectedNodeId] ?? ROOT_NODE;

  const setNodeRef = useCallback(
    (id: string) => (el: HTMLButtonElement | null) => {
      nodeRefs.current[id] = el;
    },
    []
  );

  const computeConnectors = useCallback(() => {
    const container = treeCanvasRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    if (containerRect.width === 0) return;

    const paths: ConnectorPath[] = [];

    const addCurve = (fromId: string, toId: string, active: boolean) => {
      const fromEl = nodeRefs.current[fromId];
      const toEl = nodeRefs.current[toId];
      if (!fromEl || !toEl) return;

      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const x1 = fRect.right - containerRect.left;
      const y1 = fRect.top + fRect.height / 2 - containerRect.top;
      const x2 = tRect.left - containerRect.left;
      const y2 = tRect.top + tRect.height / 2 - containerRect.top;
      const dx = (x2 - x1) * 0.5;

      paths.push({
        id: `${fromId}->${toId}`,
        d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
        active,
      });
    };

    for (const srv of visibleServices) {
      addCurve(
        "home",
        srv.id,
        srv.id === activeServiceId || selectedNodeId === srv.id
      );
    }

    if (activeServiceId) {
      for (const loc of visibleLocations) {
        addCurve(
          activeServiceId,
          loc.id,
          loc.id === activeLocationId || selectedNodeId === loc.id
        );
      }
    }

    if (activeLocationId) {
      for (const combo of visibleCombinations) {
        addCurve(
          activeLocationId,
          combo.id,
          selectedNodeId === combo.id || selectedNodeId === activeLocationId
        );
      }
    }

    setConnectors(paths);
  }, [
    visibleServices,
    visibleLocations,
    visibleCombinations,
    activeServiceId,
    activeLocationId,
    selectedNodeId,
  ]);

  useLayoutEffect(() => {
    computeConnectors();
  }, [computeConnectors]);

  useEffect(() => {
    const container = treeCanvasRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => {
      computeConnectors();
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [computeConnectors]);

  const handleRootClick = () => {
    setSelectedNodeId("home");
    setHomeExpanded((prev) => {
      if (prev) {
        setActiveServiceId(null);
        setActiveLocationId(null);
        return false;
      }
      return true;
    });
  };

  const handleServiceClick = (serviceId: string) => {
    setHomeExpanded(true);
    setSelectedNodeId(serviceId);

    if (activeServiceId === serviceId) {
      setActiveServiceId(null);
      setActiveLocationId(null);
    } else {
      setActiveServiceId(serviceId);
      const nextLocations = SERVICE_TO_LOCATIONS[serviceId] ?? [];
      setActiveLocationId(nextLocations[0] ?? null);
    }
  };

  const handleLocationClick = (locationId: string) => {
    setSelectedNodeId(locationId);
    setActiveLocationId((prev) => (prev === locationId ? null : locationId));
  };

  const handleCombinationClick = (comboId: string) => {
    setSelectedNodeId(comboId);
  };

  const handleReset = () => {
    setHomeExpanded(true);
    setActiveServiceId("hvac-services");
    setActiveLocationId("nassau-county");
    setSelectedNodeId("hvac-services");
  };

  const handleCollapseAll = () => {
    setHomeExpanded(false);
    setActiveServiceId(null);
    setActiveLocationId(null);
    setSelectedNodeId("home");
  };

  return (
    <div className="editorial-plate p-5 sm:p-6 md:p-8">
      {/* Header & Controls */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#168CFF]">
            INTERACTIVE SITEMAP ARCHITECTURE
          </p>
          <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
            Main Website → Service Pages → Location Pages → Service-Area
            Combinations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:border-[#168CFF] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset View</span>
          </button>
          <button
            type="button"
            onClick={handleCollapseAll}
            className="inline-flex min-h-[38px] cursor-pointer items-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* DESKTOP HORIZONTAL TREE (lg+) */}
      <div className="hidden overflow-x-auto pb-2 lg:block">
        <div
          ref={treeCanvasRef}
          className="relative min-w-[920px] rounded-sm border border-[var(--border-hairline)] bg-[#080808] p-6"
        >
          {/* Dynamic SVG Connector Layer */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {connectors.map((c) => (
              <path
                key={c.id}
                d={c.d}
                fill="none"
                stroke={c.active ? "#168CFF" : "rgba(255,255,255,0.16)"}
                strokeWidth={c.active ? 1.75 : 1.15}
                className="transition-all duration-300"
              />
            ))}
          </svg>

          {/* 4-Column Hierarchy */}
          <div className="relative z-10 grid grid-cols-4 items-start gap-10">
            {/* Column 01 — Main Website */}
            <div className="space-y-3">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                01 · MAIN WEBSITE
              </p>
              <button
                ref={setNodeRef("home")}
                type="button"
                aria-expanded={homeExpanded}
                onClick={handleRootClick}
                className={`w-full cursor-pointer rounded-sm border p-3.5 text-left transition-colors duration-150 ${
                  selectedNodeId === "home"
                    ? "border-[#168CFF] bg-[#168CFF]/10"
                    : "border-[var(--border-strong)] bg-[#151515] hover:border-[#168CFF]/70 hover:bg-[#1C1C1C]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold tracking-tight text-[#F5F5F0]">
                    {ROOT_NODE.label}
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#168CFF] transition-transform duration-200 ${
                      homeExpanded ? "rotate-90" : ""
                    }`}
                  />
                </div>
                <ul className="mt-2.5 space-y-1 border-t border-[var(--border-hairline)] pt-2 font-mono-tech text-[10px] text-[#A3A3A3]">
                  {ROOT_NODE.subItems?.map((sub) => (
                    <li key={sub}>• {sub}</li>
                  ))}
                </ul>
              </button>
            </div>

            {/* Column 02 — Service Pages */}
            <div className="space-y-3">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                02 · SERVICE PAGES
              </p>
              {visibleServices.length > 0 ? (
                <div className="space-y-2">
                  {visibleServices.map((srv) => {
                    const isExpanded = activeServiceId === srv.id;
                    const isSelected = selectedNodeId === srv.id;
                    return (
                      <button
                        key={srv.id}
                        ref={setNodeRef(srv.id)}
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => handleServiceClick(srv.id)}
                        className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-sm border px-3 py-2 text-left text-xs transition-colors duration-150 ${
                          isSelected || isExpanded
                            ? "border-[#168CFF] bg-[#168CFF]/10 text-[#F5F5F0]"
                            : "border-[var(--border-hairline)] bg-[#151515] text-[#A3A3A3] hover:border-[var(--border-strong)] hover:bg-[#1C1C1C] hover:text-[#F5F5F0]"
                        }`}
                      >
                        <span className="font-medium">{srv.label}</span>
                        <ChevronRight
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                            isExpanded
                              ? "text-[#168CFF]"
                              : "text-[var(--text-muted)]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="border border-dashed border-[var(--border-hairline)] p-3 font-mono-tech text-[10px] text-[var(--text-muted)]">
                  Click HOME to expand service pages.
                </p>
              )}
            </div>

            {/* Column 03 — Location Pages */}
            <div className="space-y-3">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                03 · LOCATION PAGES
              </p>
              {visibleLocations.length > 0 ? (
                <div className="space-y-2">
                  {visibleLocations.map((loc) => {
                    const isExpanded = activeLocationId === loc.id;
                    const isSelected = selectedNodeId === loc.id;
                    return (
                      <button
                        key={loc.id}
                        ref={setNodeRef(loc.id)}
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => handleLocationClick(loc.id)}
                        className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-sm border px-3 py-2 text-left text-xs transition-colors duration-150 ${
                          isSelected || isExpanded
                            ? "border-[#168CFF] bg-[#168CFF]/10 text-[#F5F5F0]"
                            : "border-[var(--border-hairline)] bg-[#151515] text-[#A3A3A3] hover:border-[var(--border-strong)] hover:bg-[#1C1C1C] hover:text-[#F5F5F0]"
                        }`}
                      >
                        <span className="font-medium">{loc.label}</span>
                        <ChevronRight
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isExpanded
                              ? "text-[#168CFF]"
                              : "text-[var(--text-muted)]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="border border-dashed border-[var(--border-hairline)] p-3 font-mono-tech text-[10px] text-[var(--text-muted)]">
                  Select a service page to reveal served locations.
                </p>
              )}
            </div>

            {/* Column 04 — Service-Area Combinations */}
            <div className="space-y-3">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                04 · COMBINATIONS
              </p>
              {visibleCombinations.length > 0 ? (
                <div className="space-y-2">
                  {visibleCombinations.map((combo) => {
                    const isSelected = selectedNodeId === combo.id;
                    return (
                      <button
                        key={combo.id}
                        ref={setNodeRef(combo.id)}
                        type="button"
                        onClick={() => handleCombinationClick(combo.id)}
                        className={`min-h-[42px] w-full cursor-pointer rounded-sm border px-3 py-2.5 text-left text-xs leading-snug transition-colors duration-150 ${
                          isSelected
                            ? "border-[#168CFF] bg-[#168CFF]/15 text-[#F5F5F0]"
                            : "border-[var(--border-hairline)] bg-[#151515] text-[#A3A3A3] hover:border-[#168CFF]/70 hover:bg-[#1C1C1C] hover:text-[#F5F5F0]"
                        }`}
                      >
                        {combo.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="border border-dashed border-[var(--border-hairline)] p-3 font-mono-tech text-[10px] text-[var(--text-muted)]">
                  Select a location to view example service-area pages.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET VERTICAL EXPANDABLE TREE (< lg) */}
      <div className="space-y-3 lg:hidden">
        <button
          type="button"
          aria-expanded={homeExpanded}
          onClick={handleRootClick}
          className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-sm border p-3.5 text-left transition-colors ${
            selectedNodeId === "home"
              ? "border-[#168CFF] bg-[#168CFF]/10"
              : "border-[var(--border-strong)] bg-[#080808]"
          }`}
        >
          <div>
            <span className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#168CFF]">
              LEVEL 01 · MAIN WEBSITE
            </span>
            <span className="mt-0.5 block font-display text-sm font-bold text-[#F5F5F0]">
              HOME (About · Contact · Request an Estimate)
            </span>
          </div>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 text-[#168CFF] transition-transform duration-200 ${
              homeExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {homeExpanded && (
          <div className="ml-3 space-y-2.5 border-l border-[var(--border-hairline)] pl-4">
            {SERVICE_NODES.map((srv) => {
              const isSrvExpanded = activeServiceId === srv.id;
              const locIds = SERVICE_TO_LOCATIONS[srv.id] ?? [];
              const childLocations = LOCATION_NODES.filter((l) =>
                locIds.includes(l.id)
              );

              return (
                <div key={srv.id} className="space-y-2">
                  <button
                    type="button"
                    aria-expanded={isSrvExpanded}
                    onClick={() => handleServiceClick(srv.id)}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-sm border px-3.5 py-2.5 text-left text-sm transition-colors ${
                      selectedNodeId === srv.id || isSrvExpanded
                        ? "border-[#168CFF] bg-[#168CFF]/10 text-[#F5F5F0]"
                        : "border-[var(--border-hairline)] bg-[#080808] text-[#A3A3A3]"
                    }`}
                  >
                    <span>{srv.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSrvExpanded
                          ? "rotate-180 text-[#168CFF]"
                          : "text-[var(--text-muted)]"
                      }`}
                    />
                  </button>

                  {isSrvExpanded && (
                    <div className="ml-3 space-y-2 border-l border-[var(--border-hairline)] pl-4">
                      {childLocations.map((loc) => {
                        const isLocExpanded = activeLocationId === loc.id;
                        const comboIds = LOCATION_TO_COMBINATIONS[loc.id] ?? [];
                        const childCombos = COMBINATION_NODES.filter((c) =>
                          comboIds.includes(c.id)
                        );

                        return (
                          <div key={loc.id} className="space-y-2">
                            <button
                              type="button"
                              aria-expanded={isLocExpanded}
                              onClick={() => handleLocationClick(loc.id)}
                              className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-sm border px-3 py-2 text-left text-xs transition-colors ${
                                selectedNodeId === loc.id || isLocExpanded
                                  ? "border-[#168CFF] bg-[#168CFF]/10 text-[#F5F5F0]"
                                  : "border-[var(--border-hairline)] bg-[#080808] text-[#A3A3A3]"
                              }`}
                            >
                              <span>{loc.label}</span>
                              <ChevronDown
                                aria-hidden="true"
                                className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                                  isLocExpanded ? "rotate-180 text-[#168CFF]" : ""
                                }`}
                              />
                            </button>

                            {isLocExpanded && childCombos.length > 0 && (
                              <div className="ml-3 space-y-1.5 border-l border-[#168CFF]/40 pl-3.5">
                                {childCombos.map((combo) => (
                                  <button
                                    key={combo.id}
                                    type="button"
                                    onClick={() =>
                                      handleCombinationClick(combo.id)
                                    }
                                    className={`flex min-h-[42px] w-full cursor-pointer items-center rounded-sm border px-3 py-2 text-left text-xs transition-colors ${
                                      selectedNodeId === combo.id
                                        ? "border-[#168CFF] bg-[#168CFF]/15 text-[#F5F5F0]"
                                        : "border-[var(--border-hairline)] bg-[#080808] text-[#A3A3A3]"
                                    }`}
                                  >
                                    {combo.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected Node Information Panel */}
      <div
        aria-live="polite"
        className="mt-6 border border-[var(--border-hairline)] bg-[#080808] p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#168CFF]">
            SELECTED NODE INSPECTOR
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {selectedNode.pageType}
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              EXAMPLE PAGE TITLE
            </dt>
            <dd className="mt-1 font-medium text-[#F5F5F0]">
              {selectedNode.exampleTitle}
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              PARENT PAGE
            </dt>
            <dd className="mt-1 text-[#A3A3A3]">{selectedNode.parentPage}</dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              PAGE PURPOSE
            </dt>
            <dd className="mt-1 leading-relaxed text-[#A3A3A3]">
              {selectedNode.purpose}
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              WEBSITE RELATIONSHIP
            </dt>
            <dd className="mt-1 leading-relaxed text-[#A3A3A3]">
              {selectedNode.relationship}
            </dd>
          </div>
        </dl>
      </div>

      {/* Editorial SEO Quality Note */}
      <div className="mt-5 border-l-2 border-[#168CFF] bg-[#080808] px-4 py-3 text-xs leading-[1.6] text-[#A3A3A3]">
        <p>
          Every service and location page should provide genuine value. We
          create useful, locally relevant pages—not duplicated city-name
          variations or doorway pages.
        </p>
        <p className="mt-1 font-mono-tech text-[10px] text-[var(--text-muted)]">
          Illustrative example only — pages are built exclusively for services
          and areas your business actually serves.
        </p>
      </div>
    </div>
  );
}
