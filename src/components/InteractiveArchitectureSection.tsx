"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Project } from "@/payload-types";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PipelineRequestSimulator } from "@/components/PipelineRequestSimulator";

export interface ArchitectureLayerItem {
  id?: string | null;
  layerKey: string;
  title: string;
  subtitle?: string | null;
  purpose: string;
  productionUsage?: string | null;
  technologies: string;
  relatedProjectSlugs?: string | null;
}

interface InteractiveArchitectureSectionProps {
  layers: ArchitectureLayerItem[];
  projects: Project[];
  eyebrow?: string | null;
  heading?: string | null;
  description?: string | null;
  enableAnimations?: boolean;
}

function splitCsv(value?: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function InteractiveArchitectureSection({
  layers,
  projects,
  eyebrow = "Interactive Systems Map",
  heading = "How I Architect Production Software",
  description = "Select any layer to inspect how application interfaces, backend services, data engines, cloud infrastructure, and reliability controls connect.",
  enableAnimations = true,
}: InteractiveArchitectureSectionProps) {
  const [selectedKey, setSelectedKey] = useState<string>(layers[0]?.layerKey || "backend");

  if (!layers || layers.length === 0) return null;

  const activeLayer = layers.find((l) => l.layerKey === selectedKey) || layers[0];
  const activeIdx = layers.findIndex((l) => l.layerKey === activeLayer.layerKey);
  const techList = splitCsv(activeLayer.technologies);
  const slugList = splitCsv(activeLayer.relatedProjectSlugs);

  const matchedProjects = projects.filter((p) => slugList.includes(p.slug));

  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 [content-visibility:auto] [contain-intrinsic-size:auto_560px]"
    >
      <RevealOnScroll variant="header">
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8 border-b border-border pb-4">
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
          <span className="font-mono text-[11px] text-muted-foreground shrink-0">
            Layer {String(activeIdx + 1).padStart(2, "0")} / {String(layers.length).padStart(2, "0")}
          </span>
        </div>
      </RevealOnScroll>

      {/* Live Request & Fault Execution Simulator */}
      <div className="mb-8">
        <PipelineRequestSimulator enabled={enableAnimations} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interconnected Vertical Stack Selector */}
        <div
          className="lg:col-span-5 flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none"
          role="tablist"
          aria-label="Engineering architecture layers"
        >
          {layers.map((layer, idx) => {
            const isSelected = layer.layerKey === activeLayer.layerKey;
            const techs = splitCsv(layer.technologies);
            return (
              <div key={layer.id || layer.layerKey} className="relative shrink-0 lg:shrink">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedKey(layer.layerKey)}
                  className={`group relative w-[230px] lg:w-full text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-accent bg-accent/10 dark:bg-accent/15 shadow-md"
                      : "border-border/80 bg-card/80 dark:bg-[#131720]/80 hover:border-accent/50 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                      Layer 0{idx + 1}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {techs.length} tools
                    </span>
                  </div>
                  <div className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                    {layer.title}
                  </div>
                  {layer.subtitle && (
                    <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {layer.subtitle}
                    </div>
                  )}
                </button>

                {/* Vertical data-flow connector line on desktop */}
                {idx < layers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex justify-center h-2.5"
                  >
                    <span className="w-px h-full bg-border group-hover:bg-accent/50" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Active Layer Deep-Dive Panel */}
        <div
          role="tabpanel"
          aria-label={activeLayer.title}
          className="lg:col-span-7 relative flex flex-col justify-between rounded-3xl border border-border/80 dark:border-white/10 bg-card/95 dark:bg-[#131720]/95 p-6 sm:p-8 shadow-sm overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20"
          />

          <div className="relative z-10 space-y-6">
            {/* Layer Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-border/70 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  <span>Layer 0{activeIdx + 1} Specification</span>
                </div>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                  {activeLayer.title}
                </h3>
                {activeLayer.subtitle && (
                  <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-0.5">
                    {activeLayer.subtitle}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedKey(layers[(activeIdx - 1 + layers.length) % layers.length].layerKey)
                  }
                  className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground hover:border-accent hover:text-foreground cursor-pointer"
                  aria-label="Previous architecture layer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedKey(layers[(activeIdx + 1) % layers.length].layerKey)
                  }
                  className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground hover:border-accent hover:text-foreground cursor-pointer"
                  aria-label="Next architecture layer"
                >
                  →
                </button>
              </div>
            </div>

            {/* Purpose & Production Experience */}
            <div className="grid grid-cols-1 gap-4">
              <div className="rounded-2xl border border-border/70 bg-muted/30 p-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent mb-1.5">
                  Architectural Role &amp; Purpose
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {activeLayer.purpose}
                </p>
              </div>

              {activeLayer.productionUsage && (
                <div className="rounded-2xl border border-border/70 bg-muted/30 p-4">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent-secondary mb-1.5">
                    Practical Engineering Experience
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {activeLayer.productionUsage}
                  </p>
                </div>
              )}
            </div>

            {/* Technologies in Layer */}
            {techList.length > 0 && (
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Technologies in This Layer
                </div>
                <div className="flex flex-wrap gap-2">
                  {techList.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-muted/50 px-3 py-1.5 font-mono text-xs font-medium text-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Related Projects */}
          <div className="relative z-10 mt-6 pt-4 border-t border-border/70">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Applied in Case Studies
              </span>
              <Link href="/projects" className="font-mono text-[11px] text-accent hover:underline">
                Browse all projects →
              </Link>
            </div>
            {matchedProjects.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {matchedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group/link inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-accent-foreground transition-all"
                  >
                    <span>{project.title}</span>
                    <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-0.5">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Explore how this layer powers systems across the project case studies.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

