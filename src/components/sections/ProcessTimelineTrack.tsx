"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProcessStage } from "@/data/process";
import { ProcessStageIllustration } from "@/components/sections/ProcessStageIllustration";

const STAGE_FLOW_LABELS = [
  "STRATEGY",
  "DESIGN",
  "DEVELOPMENT",
  "LAUNCH",
  "GROWTH",
] as const;

export interface ProcessTimelineTrackProps {
  stages: ProcessStage[];
}

/**
 * Scroll-driven 5-stage horizontal timeline (desktop) and vertical timeline (mobile).
 * Progressively draws the #168CFF track and activates stage indicators sequentially,
 * reversing cleanly on upward scroll and remaining static/visible under reduced motion.
 */
export function ProcessTimelineTrack({ stages }: ProcessTimelineTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalBarRef = useRef<HTMLSpanElement>(null);
  const verticalBarRef = useRef<HTMLSpanElement>(null);

  // Number of sequentially activated stages (1..5); defaults to 5 if reduced motion or before JS
  const [activeStageCount, setActiveStageCount] = useState<number>(stages.length);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const bar = horizontalBarRef.current;
        if (!bar) return;

        setActiveStageCount(1);

        const ctx = gsap.context(() => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top 75%",
                end: "center 45%",
                scrub: 0.45,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const p = self.progress;
                  const count =
                    p >= 0.86
                      ? 5
                      : p >= 0.65
                        ? 4
                        : p >= 0.44
                          ? 3
                          : p >= 0.22
                            ? 2
                            : 1;
                  setActiveStageCount((prev) => (prev === count ? prev : count));
                },
              },
            }
          );
        }, containerRef);

        return () => ctx.revert();
      }
    );

    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const vBar = verticalBarRef.current;
        if (!vBar) return;

        setActiveStageCount(1);

        const ctx = gsap.context(() => {
          gsap.fromTo(
            vBar,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top 78%",
                end: "bottom 65%",
                scrub: 0.4,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const p = self.progress;
                  const count =
                    p >= 0.85
                      ? 5
                      : p >= 0.64
                        ? 4
                        : p >= 0.42
                          ? 3
                          : p >= 0.2
                            ? 2
                            : 1;
                  setActiveStageCount((prev) => (prev === count ? prev : count));
                },
              },
            }
          );
        }, containerRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop Flow Legend */}
      <div className="mb-6 hidden items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] lg:flex">
        <span>STRATEGY → DESIGN → DEVELOPMENT → LAUNCH → GROWTH</span>
        <span className="text-[var(--accent)]">5-STAGE LIFECYCLE</span>
      </div>

      {/* Desktop Continuous Horizontal Connecting Line */}
      <div className="relative hidden lg:block">
        <div
          aria-hidden="true"
          className="relative mx-[10%] mb-6 h-px bg-[var(--border-hairline)]"
        >
          <span
            ref={horizontalBarRef}
            className="absolute inset-y-0 left-0 h-[2px] w-full -translate-y-[0.5px] origin-left bg-[var(--accent)]"
          />
        </div>
      </div>

      {/* Mobile Vertical Spine Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-3 top-4 w-px bg-[var(--border-hairline)] lg:hidden"
      >
        <span
          ref={verticalBarRef}
          className="absolute inset-x-0 top-0 h-full w-[2px] -translate-x-[0.5px] origin-top bg-[var(--accent)]"
        />
      </div>

      {/* 5 Stages: Horizontal Grid (Desktop) / Vertical Stack (Mobile) */}
      <ol className="grid grid-cols-1 gap-6 pl-9 lg:grid-cols-5 lg:gap-4 lg:pl-0">
        {stages.map((stage, index) => {
          const isActivated = index < activeStageCount;
          const flowLabel = STAGE_FLOW_LABELS[index] ?? stage.phaseLabel;

          return (
            <li key={stage.stage} className="relative flex flex-col">
              {/* Desktop Numbered Timeline Marker */}
              <div
                aria-hidden="true"
                className="relative z-10 mb-4 hidden justify-center lg:flex"
              >
                <span
                  className={`-mt-[38px] flex h-7 w-7 items-center justify-center rounded-full border font-mono-tech text-[10px] transition-colors duration-300 ${
                    isActivated
                      ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[#080808]"
                      : "border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-muted)]"
                  }`}
                >
                  0{index + 1}
                </span>
              </div>

              {/* Mobile Vertical Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[35px] top-5 flex h-6 w-6 items-center justify-center rounded-full border font-mono-tech text-[9px] ring-4 ring-[var(--bg-primary)] transition-colors duration-300 lg:hidden ${
                  isActivated
                    ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[#080808]"
                    : "border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-muted)]"
                }`}
              >
                0{index + 1}
              </span>

              <article
                className={`editorial-plate flex h-full flex-col justify-between p-4 transition-all duration-300 ${
                  isActivated
                    ? "border-[var(--accent)]/55 opacity-100 translate-y-0"
                    : "border-[var(--border-hairline)] opacity-75 translate-y-1.5"
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[var(--accent)]">{flowLabel}</span>
                    <span className="text-[var(--text-muted)]">
                      {stage.stage}
                    </span>
                  </div>

                  {/* Custom Geometric SVG/CSS Stage Illustration */}
                  <ProcessStageIllustration index={index} />

                  <h3 className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)]">
                    {stage.title}
                  </h3>

                  <p className="text-xs leading-[1.6] text-[var(--text-secondary)]">
                    {stage.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-[11px] leading-[1.5] text-[var(--text-muted)]">
                  <span className="mr-1 font-mono-tech uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                    Expect:
                  </span>
                  {stage.clientExpectation}
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
