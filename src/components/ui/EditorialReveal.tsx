"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type EditorialRevealVariant = "fade-up" | "plate" | "ledger";

export interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  variant?: EditorialRevealVariant;
  stable?: boolean;
  className?: string;
}

const VARIANT_STATES: Record<
  EditorialRevealVariant,
  {
    initial: { opacity: number; y?: number; scale?: number };
    visible: { opacity: number; y?: number; scale?: number };
    duration: number;
  }
> = {
  "fade-up": {
    initial: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 },
    duration: 0.44,
  },
  plate: {
    initial: { opacity: 0, y: 10, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
    duration: 0.5,
  },
  ledger: {
    initial: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
    duration: 0.38,
  },
};

/**
 * Restrained component-level reveal using transforms and opacity only.
 * Reverses cleanly when scrolling upward unless `stable` is enabled for interactive forms.
 * Disabled completely under `prefers-reduced-motion`.
 */
export function EditorialReveal({
  children,
  delay = 0,
  variant = "fade-up",
  stable = false,
  className = "",
}: EditorialRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const config = VARIANT_STATES[variant];

  return (
    <motion.div
      initial={stable ? { opacity: 0, y: 6 } : config.initial}
      whileInView={stable ? { opacity: 1, y: 0 } : config.visible}
      viewport={{ once: stable, amount: "some" }}
      transition={{
        duration: config.duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
