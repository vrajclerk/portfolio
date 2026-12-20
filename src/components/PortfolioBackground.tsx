"use client";

import React, { useEffect, useRef } from "react";

export type BackgroundStyle =
  | "aurora"
  | "isometric"
  | "contours"
  | "circuit"
  | "nodes"
  | "dotmatrix"
  | "minimal";

interface PortfolioBackgroundProps {
  styleMode?: BackgroundStyle | null;
  intensity?: "subtle" | "balanced" | "expressive" | null;
  enabled?: boolean;
}

interface TopologyNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
}

function isMotionDisabled(enabled: boolean): boolean {
  if (!enabled) return true;
  if (typeof window === "undefined") return true;
  if (document.documentElement.getAttribute("data-motion") === "disabled") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Site-wide interactive background engine controlled via Payload CMS HomepageSettings.
 * Supports 6 architectural visual modes:
 * - aurora (Concept 3): Atmospheric Edge & Glass Horizon
 * - isometric (Concept 6): Axonometric Glass Slabs
 * - contours (Concept 7): Latency Topographic Contours
 * - circuit (Concept 4): Data-Flow Circuit Bus
 * - nodes (Concept 2): Connected Topology Mesh (Canvas)
 * - dotmatrix (Concept 9): Precision Dot-Matrix Pinboard (Canvas)
 */
export function PortfolioBackground({
  styleMode = "aurora",
  intensity = "balanced",
  enabled = true,
}: PortfolioBackgroundProps) {
  const mode: BackgroundStyle = styleMode || "aurora";
  const level = intensity || "balanced";
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Throttled GPU scroll-progress updater (CSS custom property only, 0 React re-renders)
  useEffect(() => {
    if (mode !== "aurora" && mode !== "isometric" && mode !== "contours") return;

    const root = document.documentElement;
    let rafId = 0;
    let scheduled = false;

    const updateProgress = () => {
      scheduled = false;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      root.style.setProperty("--bg-scroll-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (isMotionDisabled(enabled)) return;
      if (!scheduled) {
        scheduled = true;
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode, enabled]);

  // Lightweight 2D Canvas loop for Concept 2 (nodes) and Concept 9 (dotmatrix)
  useEffect(() => {
    if (mode !== "nodes" && mode !== "dotmatrix") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scaleMult = level === "subtle" ? 0.65 : level === "expressive" ? 1.38 : 1;
    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.4;
    let rafId = 0;
    let nodes: TopologyNode[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (mode === "nodes") {
        const count = w < 720 ? 11 : 22;
        nodes = Array.from({ length: count }, (_, idx) => ({
          x: ((idx * 173) % 997) / 997 * w,
          y: ((idx * 313) % 991) / 991 * h,
          vx: ((idx % 2 === 0 ? 1 : -1) * (0.18 + (idx % 5) * 0.04)),
          vy: ((idx % 3 === 0 ? 1 : -1) * (0.15 + (idx % 4) * 0.04)),
          r: idx % 4 === 0 ? 3.2 : 2,
          accent: idx % 5 === 0,
        }));
      }
    };

    const drawNodes = (staticFrame: boolean) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const edgeRgb = isLight ? "29, 78, 216" : "148, 163, 184";
      const pulseRgb = isLight ? "2, 132, 199" : "56, 189, 248";
      const accentRgb = isLight ? "29, 78, 216" : "255, 107, 0";

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!staticFrame) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 220) {
            const alpha = (1 - dist / 220) * (isLight ? 0.16 : 0.22) * scaleMult;
            ctx.strokeStyle = `rgba(${edgeRgb}, ${Math.min(0.6, alpha).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (!staticFrame) {
          const pd = Math.hypot(n.x - pointerX, n.y - pointerY);
          if (pd < 240) {
            const pAlpha = (1 - pd / 240) * 0.32 * scaleMult;
            ctx.strokeStyle = `rgba(${pulseRgb}, ${Math.min(0.7, pAlpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointerX, pointerY);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.accent
          ? `rgba(${accentRgb}, ${Math.min(0.9, 0.72 * scaleMult).toFixed(2)})`
          : `rgba(${pulseRgb}, ${Math.min(0.8, 0.45 * scaleMult).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawDotMatrix = (staticFrame: boolean) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const spacing = w < 640 ? 32 : 28;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const baseRgb = isLight ? "71, 85, 105" : "155, 163, 175";
      const accentRgb = isLight ? "29, 78, 216" : "255, 107, 0";
      const now = staticFrame ? 0 : performance.now() * 0.0018;

      ctx.clearRect(0, 0, w, h);

      for (let x = spacing / 2; x < w; x += spacing) {
        for (let y = spacing / 2; y < h; y += spacing) {
          const dist = staticFrame ? 999 : Math.hypot(x - pointerX, y - pointerY);
          const wave = staticFrame ? 0 : Math.sin(x * 0.015 - now) * Math.cos(y * 0.015 + now * 0.7);
          const proximity = Math.max(0, 1 - dist / 210);

          const radius = (1.1 + proximity * 1.85 + Math.max(0, wave) * 0.42) * (scaleMult > 1 ? 1.12 : 1);
          if (proximity > 0.08) {
            const alpha = (0.18 + proximity * 0.62) * scaleMult;
            ctx.fillStyle = `rgba(${accentRgb}, ${Math.min(0.92, alpha).toFixed(2)})`;
          } else {
            const alpha = (isLight ? 0.14 : 0.12) + Math.max(0, wave) * 0.08 * scaleMult;
            ctx.fillStyle = `rgba(${baseRgb}, ${Math.min(0.65, alpha).toFixed(2)})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawStatic = () => {
      if (mode === "nodes") drawNodes(true);
      else drawDotMatrix(true);
    };

    const startLoop = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (isMotionDisabled(enabled) || document.hidden) {
        drawStatic();
        return;
      }

      const tick = () => {
        if (isMotionDisabled(enabled) || document.hidden) {
          rafId = 0;
          return;
        }
        if (mode === "nodes") drawNodes(false);
        else drawDotMatrix(false);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onResize = () => {
      resize();
      if (isMotionDisabled(enabled)) drawStatic();
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !isMotionDisabled(enabled)) startLoop();
    };

    const themeObserver = new MutationObserver(() => {
      if (isMotionDisabled(enabled)) drawStatic();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-motion"],
    });

    resize();
    startLoop();

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      themeObserver.disconnect();
    };
  }, [mode, level, enabled]);

  if (mode === "minimal") return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none isolate"
      data-bg-active={mode}
      aria-hidden="true"
    >
      {/* CONCEPT 3: Atmospheric Edge & Glass Horizon */}
      {mode === "aurora" && (
        <div className="absolute inset-0">
          <div className="bg-aurora-orb bg-aurora-primary" />
          <div className="bg-aurora-orb bg-aurora-secondary" />
          <div className="bg-aurora-orb bg-aurora-horizon" />
          <div className="bg-aurora-beam" />
        </div>
      )}

      {/* CONCEPT 6: Axonometric Glass Slabs */}
      {mode === "isometric" && (
        <div className="bg-iso-scene">
          <div className="bg-iso-ambient" />
          <div className="bg-iso-plane bg-iso-p1" data-tag="LAYER 01 // API INGRESS PLANE" />
          <div className="bg-iso-plane bg-iso-p2" data-tag="LAYER 02 // COMPUTE & QUEUE" />
          <div className="bg-iso-plane bg-iso-p3" data-tag="LAYER 03 // STORAGE & SEARCH" />
        </div>
      )}

      {/* CONCEPT 7: Latency Topographic Contours */}
      {mode === "contours" && (
        <svg
          className="bg-contour-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse className="bg-contour-line" cx="1160" cy="180" rx="520" ry="260" transform="rotate(-14 1160 180)" />
          <ellipse className="bg-contour-line is-accent" cx="1160" cy="180" rx="410" ry="200" transform="rotate(-14 1160 180)" />
          <ellipse className="bg-contour-line" cx="1160" cy="180" rx="300" ry="145" transform="rotate(-14 1160 180)" />
          <ellipse className="bg-contour-line is-cyan" cx="1160" cy="180" rx="190" ry="90" transform="rotate(-14 1160 180)" />
          <ellipse className="bg-contour-line" cx="1160" cy="180" rx="95" ry="44" transform="rotate(-14 1160 180)" />

          <ellipse className="bg-contour-line" cx="240" cy="740" rx="540" ry="250" transform="rotate(18 240 740)" />
          <ellipse className="bg-contour-line is-cyan" cx="240" cy="740" rx="420" ry="190" transform="rotate(18 240 740)" />
          <ellipse className="bg-contour-line" cx="240" cy="740" rx="300" ry="130" transform="rotate(18 240 740)" />
          <ellipse className="bg-contour-line is-accent" cx="240" cy="740" rx="185" ry="78" transform="rotate(18 240 740)" />

          <text x="980" y="64" fill="var(--muted-foreground)" opacity="0.45" fontFamily="var(--font-geist-mono)" fontSize="11">
            LATENCY CONTOUR // p50 → p99.9
          </text>
          <text x="48" y="852" fill="var(--muted-foreground)" opacity="0.45" fontFamily="var(--font-geist-mono)" fontSize="11">
            THROUGHPUT BASIN // 800+ RPS
          </text>
        </svg>
      )}

      {/* CONCEPT 4: Data-Flow Circuit Bus */}
      {mode === "circuit" && (
        <svg
          className="h-full w-full block"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <path className="bg-bus-trace" d="M 72 0 L 72 240 L 128 296 L 128 580 L 72 636 L 72 900" />
          <path className="bg-bus-packet" d="M 72 0 L 72 240 L 128 296 L 128 580 L 72 636 L 72 900" />

          <path className="bg-bus-trace" d="M 1368 0 L 1368 210 L 1312 266 L 1312 620 L 1368 676 L 1368 900" />
          <path className="bg-bus-packet is-cyan" d="M 1368 0 L 1368 210 L 1312 266 L 1312 620 L 1368 676 L 1368 900" />

          <path className="bg-bus-trace" d="M 0 155 L 220 155 L 270 205 L 1170 205 L 1220 155 L 1440 155" />
          <path className="bg-bus-packet is-cyan" d="M 0 155 L 220 155 L 270 205 L 1170 205 L 1220 155 L 1440 155" />

          <path className="bg-bus-trace" d="M 0 740 L 240 740 L 285 695 L 1155 695 L 1200 740 L 1440 740" />
          <path className="bg-bus-packet" d="M 0 740 L 240 740 L 285 695 L 1155 695 L 1200 740 L 1440 740" />

          <text x="26" y="46" fill="var(--muted-foreground)" opacity="0.4" fontFamily="var(--font-geist-mono)" fontSize="11">
            SYS.BUS // L-01
          </text>
          <text x="1310" y="46" fill="var(--muted-foreground)" opacity="0.4" fontFamily="var(--font-geist-mono)" fontSize="11">
            IO.BUS // R-02
          </text>
        </svg>
      )}

      {/* CONCEPT 2 & CONCEPT 9: Canvas Simulation (Nodes or Dot-Matrix) */}
      {(mode === "nodes" || mode === "dotmatrix") && (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}

      {/* Tactile Fine Film Grain (eliminates dark flat banding cleanly) */}
      <div className="bg-stage-grain" />
    </div>
  );
}
