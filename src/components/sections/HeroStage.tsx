"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  HeroPointerState,
  HeroScrollState,
} from "@/components/three/HeroSculptureCanvas";

const LazyHeroSculptureCanvas = dynamic(
  () =>
    import("@/components/three/HeroSculptureCanvas").then(
      (mod) => mod.HeroSculptureCanvas
    ),
  { ssr: false }
);

export interface HeroStageProps {
  modelUrl: string | null;
  posterFallback: ReactNode;
}

/**
 * Coordinates lazy-loaded 3D rendering, GSAP ScrollTrigger scrub progress,
 * and smoothed desktop pointer interaction with zero React re-renders during scroll.
 * Falls back cleanly to static `posterFallback` on mobile or `prefers-reduced-motion`.
 */
export function HeroStage({ modelUrl, posterFallback }: HeroStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HeroScrollState>({ progress: 0 });
  const pointerRef = useRef<HeroPointerState>({ x: 0, y: 0 });
  const invalidateRef = useRef<() => void>(() => {});

  const [enable3D, setEnable3D] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const tabletOrDesktopQuery = window.matchMedia("(min-width: 768px)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapabilities = () => {
      const reduced = motionQuery.matches;
      setEnable3D(tabletOrDesktopQuery.matches && !reduced);
      setIsCompactViewport(!desktopQuery.matches);
    };

    updateCapabilities();
    tabletOrDesktopQuery.addEventListener("change", updateCapabilities);
    desktopQuery.addEventListener("change", updateCapabilities);
    motionQuery.addEventListener("change", updateCapabilities);

    return () => {
      tabletOrDesktopQuery.removeEventListener("change", updateCapabilities);
      desktopQuery.removeEventListener("change", updateCapabilities);
      motionQuery.removeEventListener("change", updateCapabilities);
    };
  }, []);

  // Pause WebGL rendering completely when the hero stage is offscreen
  useEffect(() => {
    if (!enable3D) return;
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          invalidateRef.current();
        }
      },
      { rootMargin: "120px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enable3D]);

  // Genuine bidirectional GSAP ScrollTrigger linking #top scroll progress to the 3D scene
  useEffect(() => {
    if (!enable3D) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollRef.current.progress = self.progress;
            invalidateRef.current();
          },
        });

        return () => trigger.kill();
      }
    );

    return () => mm.revert();
  }, [enable3D]);

  // Desktop-only fine-pointer tracking (disabled on touch devices & compact viewports)
  useEffect(() => {
    if (!enable3D || isCompactViewport) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const heroSection = document.getElementById("top") ?? stageRef.current;
    if (!heroSection) return;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = heroSection.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      invalidateRef.current();
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      invalidateRef.current();
    };

    heroSection.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    heroSection.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      heroSection.removeEventListener("pointermove", handlePointerMove);
      heroSection.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [enable3D, isCompactViewport]);

  return (
    <div ref={stageRef} className="relative h-full w-full">
      {enable3D ? (
        <LazyHeroSculptureCanvas
          modelUrl={modelUrl}
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          invalidateRef={invalidateRef}
          isVisible={isVisible}
          isCompactViewport={isCompactViewport}
          fallback={posterFallback}
        />
      ) : (
        posterFallback
      )}
    </div>
  );
}
