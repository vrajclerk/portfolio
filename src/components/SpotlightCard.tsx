"use client";

import React, { useRef } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
  enableTilt?: boolean;
  tiltMaxDeg?: number;
}

function canAnimatePointer(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.getAttribute("data-motion") === "disabled") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(pointer: fine)").matches) return false;
  return true;
}

/**
 * Adds a radial accent spotlight (`--mx`, `--my`) and optional subtle 3D perspective tilt
 * using pure compositor transforms and CSS custom properties (zero React state churn).
 */
export function SpotlightCard({
  children,
  className = "",
  as = "div",
  enableTilt = true,
  tiltMaxDeg = 3.5,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !canAnimatePointer()) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (enableTilt && rect.width > 0 && rect.height > 0) {
      const rx = ((y / rect.height) - 0.5) * -(tiltMaxDeg * 2);
      const ry = ((x / rect.width) - 0.5) * (tiltMaxDeg * 2);
      el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -2px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "";
  };

  const TagName = as;

  return (
    <TagName
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-surface transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </TagName>
  );
}
