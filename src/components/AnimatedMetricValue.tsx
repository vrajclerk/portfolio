"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedMetricValueProps {
  value: string;
  animate?: boolean;
}

/**
 * Renders SSR-safe metric strings immediately on initial paint (zero CLS),
 * then gently animates leading integer values once visible when motion is allowed.
 */
export function AnimatedMetricValue({ value, animate = true }: AnimatedMetricValueProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!animate || hasAnimatedRef.current) return;
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motionDisabled = document.documentElement.getAttribute("data-motion") === "disabled";
    if (prefersReduced || motionDisabled) return;

    const match = value.trim().match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    if (!Number.isFinite(target) || target <= 1 || target > 100000) return;

    const node = elRef.current;
    if (!node) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 650;
        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.max(1, Math.round(eased * target));
          setDisplayValue(`${prefix}${current}${suffix}`);
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayValue(value);
          }
        };

        rafId = window.requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, animate]);

  return <span ref={elRef}>{displayValue}</span>;
}

