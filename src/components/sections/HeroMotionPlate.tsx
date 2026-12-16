"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface HeroMotionPlateProps {
  children: ReactNode;
}

/**
 * Restrained, bidirectional scroll depth for the Hero visual plate on desktop.
 * Automatically disabled on mobile/tablet and under `prefers-reduced-motion`.
 */
export function HeroMotionPlate({ children }: HeroMotionPlateProps) {
  const plateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = plateRef.current;
    if (!target) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            target,
            { y: 0, scale: 1 },
            {
              y: -14,
              scale: 1.025,
              ease: "none",
              scrollTrigger: {
                trigger: "#top",
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        }, plateRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={plateRef} className="will-change-transform">
      {children}
    </div>
  );
}
