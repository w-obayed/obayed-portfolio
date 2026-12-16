export function ProcessStageIllustration({ index }: { index: number }) {
  if (index === 0) {
    // Stage 01 — Strategy: planning board, connected research nodes, structure blueprint
    return (
      <div
        role="img"
        aria-label="Strategy planning board with connected research nodes and website structure blueprint"
        className="flex h-[116px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-3"
      >
        <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A3A3A3]">
          <span>STRATEGY</span>
          <span className="text-[#168CFF]">BLUEPRINT</span>
        </div>
        <svg viewBox="0 0 180 56" className="h-14 w-full" fill="none" aria-hidden="true">
          <path
            d="M28 28 H76 M76 28 L108 14 M76 28 L108 42 M108 14 H152 M108 42 H152"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <circle cx="28" cy="28" r="5" fill="#151515" stroke="#168CFF" strokeWidth="1.5" />
          <circle cx="76" cy="28" r="4" fill="#168CFF" />
          <rect x="108" y="8" width="44" height="12" rx="1" fill="#151515" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <rect x="108" y="36" width="44" height="12" rx="1" fill="#151515" stroke="#168CFF" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (index === 1) {
    // Stage 02 — Design: wireframe, layout grid, floating interface panels
    return (
      <div
        role="img"
        aria-label="Design wireframe with layout grid and floating interface panels"
        className="flex h-[116px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-3"
      >
        <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A3A3A3]">
          <span>DESIGN</span>
          <span className="text-[#168CFF]">WIREFRAME</span>
        </div>
        <div className="relative grid h-14 grid-cols-12 gap-1.5" aria-hidden="true">
          <div className="col-span-7 flex flex-col justify-between border border-[var(--border-hairline)] bg-[#151515] p-1.5">
            <div className="h-1.5 w-3/4 bg-[#F5F5F0]/65" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 border border-[var(--border-hairline)] bg-[#080808]" />
              <div className="h-5 border border-[var(--border-hairline)] bg-[#080808]" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between border border-[#168CFF]/60 bg-[#168CFF]/10 p-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#168CFF]" />
            <div className="space-y-1">
              <div className="h-1 w-full bg-[#F5F5F0]/50" />
              <div className="h-1 w-2/3 bg-[#A3A3A3]/45" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 2) {
    // Stage 03 — Development: code editor representation, component blocks
    return (
      <div
        role="img"
        aria-label="Code editor representation with website component blocks"
        className="flex h-[116px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-3"
      >
        <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A3A3A3]">
          <span>DEVELOPMENT</span>
          <span className="text-[#168CFF]">&lt;BUILD /&gt;</span>
        </div>
        <div className="grid h-14 grid-cols-12 gap-1.5" aria-hidden="true">
          <div className="col-span-7 space-y-1.5 border border-[var(--border-hairline)] bg-[#151515] p-2">
            <div className="flex gap-1">
              <span className="h-1 w-4 bg-[#168CFF]" />
              <span className="h-1 w-8 bg-white/35" />
            </div>
            <div className="flex gap-1 pl-2">
              <span className="h-1 w-6 bg-white/25" />
              <span className="h-1 w-5 bg-[#168CFF]/70" />
            </div>
            <div className="flex gap-1">
              <span className="h-1 w-9 bg-white/20" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between">
            <div className="h-6 border border-[var(--border-hairline)] bg-[#151515]" />
            <div className="h-6 border border-[#168CFF]/50 bg-[#151515]" />
          </div>
        </div>
      </div>
    );
  }

  if (index === 3) {
    // Stage 04 — Launch: browser window, deployment indicator, domain/hosting nodes
    return (
      <div
        role="img"
        aria-label="Browser window with deployment indicator and connected domain and hosting nodes"
        className="flex h-[116px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-3"
      >
        <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A3A3A3]">
          <span>LAUNCH</span>
          <span className="inline-flex items-center gap-1 text-[#168CFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#168CFF]" />
            DEPLOY
          </span>
        </div>
        <div className="space-y-1.5" aria-hidden="true">
          <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[#151515] px-2 py-1.5">
            <div className="flex gap-1">
              <span className="h-1 w-1 rounded-full bg-white/35" />
              <span className="h-1 w-1 rounded-full bg-white/35" />
              <span className="h-1 w-1 rounded-full bg-white/35" />
            </div>
            <span className="h-1 w-12 bg-[#F5F5F0]/50" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex h-5 items-center justify-center border border-[var(--border-hairline)] bg-[#151515] font-mono-tech text-[8px] text-[#A3A3A3]">
              DNS
            </div>
            <div className="flex h-5 items-center justify-center border border-[#168CFF]/55 bg-[#168CFF]/10 font-mono-tech text-[8px] text-[#F5F5F0]">
              HOSTING
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Stage 05 — Growth: analytics interface, content update indicators, upward growth line
  return (
    <div
      role="img"
      aria-label="Analytics interface with content update indicators and upward trend line"
      className="flex h-[116px] w-full flex-col justify-between border border-[var(--border-hairline)] bg-[#080808] p-3"
    >
      <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A3A3A3]">
        <span>GROWTH</span>
        <span className="text-[#168CFF]">EVOLVE</span>
      </div>
      <svg viewBox="0 0 180 54" className="h-14 w-full" fill="none" aria-hidden="true">
        <line x1="8" y1="46" x2="172" y2="46" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <path
          d="M12 40 L48 34 L82 36 L122 20 L166 10"
          stroke="#168CFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="34" r="2.5" fill="#151515" stroke="#168CFF" strokeWidth="1.2" />
        <circle cx="122" cy="20" r="2.5" fill="#151515" stroke="#168CFF" strokeWidth="1.2" />
        <circle cx="166" cy="10" r="3" fill="#168CFF" />
      </svg>
    </div>
  );
}
