"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
  enabled?: boolean;
}

function isMotionAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.getAttribute("data-motion") === "disabled") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(pointer: fine)").matches) return false;
  return true;
}

/**
 * Spring-based magnetic wrapper that subtly pulls primary CTAs toward fine pointers.
 * Runs exclusively via MotionValues (no React re-renders on pointer move).
 */
export function Magnetic({
  children,
  className = "inline-block",
  strength = 0.22,
  maxOffset = 10,
  enabled = true,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current || !isMotionAllowed()) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = Math.max(-maxOffset, Math.min(maxOffset, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-maxOffset, Math.min(maxOffset, (e.clientY - (rect.top + rect.height / 2)) * strength));
    rawX.set(dx);
    rawY.set(dy);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}
