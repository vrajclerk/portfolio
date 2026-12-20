import React from "react";
import { AnimatedMetricValue } from "@/components/AnimatedMetricValue";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SpotlightCard } from "@/components/SpotlightCard";

export interface EngineeringMetricItem {
  id?: string | null;
  value: string;
  label: string;
  detail?: string | null;
  isAccent?: boolean | null;
}

interface EngineeringMetricsSectionProps {
  metrics: EngineeringMetricItem[];
  eyebrow?: string | null;
  heading?: string | null;
  description?: string | null;
  animateCounters?: boolean;
}

export function EngineeringMetricsSection({
  metrics,
  eyebrow = "Verified Telemetry",
  heading = "Production Engineering Signals",
  description = "Measurable benchmarks and system properties verified across load tests, enterprise backends, and deployed platforms.",
  animateCounters = true,
}: EngineeringMetricsSectionProps) {
  if (!metrics || metrics.length === 0) return null;

  return (
    <section
      id="metrics"
      className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 [content-visibility:auto] [contain-intrinsic-size:auto_240px]"
    >
      <RevealOnScroll variant="header">
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6 border-b border-border pb-4">
          <div className="header-reveal-beam" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
              {eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
              {heading}
            </h2>
            {description && (
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl">
                {description}
              </p>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/70 px-3 py-1 font-mono text-[11px] text-muted-foreground self-start sm:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Evidence-Backed Metrics</span>
          </span>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {metrics.map((metric, idx) => (
          <RevealOnScroll key={metric.id || metric.label} staggerIndex={idx} variant="spatial-3d">
            <SpotlightCard className="group relative flex flex-col justify-between h-full rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#131720]/90 p-5 shadow-xs transition-colors duration-300 hover:border-accent/60 hover:shadow-lg overflow-hidden">
              <div
                aria-hidden="true"
                className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-15 group-hover:opacity-35 transition-opacity"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  SIGNAL {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    metric.isAccent ? "bg-accent" : "bg-accent-secondary"
                  }`}
                />
              </div>

              <div className="relative z-10">
                <div
                  className={`font-mono text-2xl sm:text-3xl font-extrabold tracking-tight ${
                    metric.isAccent ? "text-accent" : "text-foreground"
                  }`}
                >
                  <AnimatedMetricValue value={metric.value} animate={animateCounters} />
                </div>
                <div className="mt-1.5 text-sm font-bold text-foreground">
                  {metric.label}
                </div>
                {metric.detail && (
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {metric.detail}
                  </p>
                )}
              </div>
            </SpotlightCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

