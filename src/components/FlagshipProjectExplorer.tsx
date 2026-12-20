"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { Media, Project, Tag } from "@/payload-types";
import { SpotlightCard } from "@/components/SpotlightCard";

interface FlagshipProjectExplorerProps {
  projects: Project[];
  onQuickPreview?: (project: Project) => void;
}

const TYPE_BADGE: Record<string, string> = {
  professional: "Professional",
  personal: "Personal R&D",
  "open-source": "Open Source",
  experiment: "Experiment",
};

/**
 * Interactive Flagship Project Explorer.
 * Lets visitors switch cleanly between flagship engineering projects and inspect
 * verified metrics, key Architectural Decision Records (ADRs), and tech stack inline.
 */
export function FlagshipProjectExplorer({
  projects,
  onQuickPreview,
}: FlagshipProjectExplorerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!projects || projects.length === 0) return null;

  const safeIndex = Math.min(selectedIndex, projects.length - 1);
  const project = projects[safeIndex];

  const typeLabel = TYPE_BADGE[project.projectType] || "Engineering";
  const tags = Array.isArray(project.technologies)
    ? (project.technologies.filter(
        (t): t is Tag => typeof t === "object" && t !== null && "name" in t
      ) as Tag[])
    : [];

  const metrics = Array.isArray(project.metrics) ? project.metrics : [];
  const decisions = Array.isArray(project.decisions) ? project.decisions : [];
  const primaryAdr = decisions[0];

  const coverMedia =
    project.coverImage &&
    typeof project.coverImage === "object" &&
    "url" in project.coverImage &&
    project.coverImage.url
      ? (project.coverImage as Media)
      : null;

  const isCoverUsable = Boolean(
    coverMedia?.url && !coverMedia.url.toLowerCase().endsWith(".pdf")
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      {/* Left: Project Selector List */}
      <div
        className="lg:col-span-4 flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none"
        role="tablist"
        aria-label="Flagship projects explorer"
      >
        {projects.map((item, idx) => {
          const isSelected = idx === safeIndex;
          const itemType = TYPE_BADGE[item.projectType] || "Project";
          return (
            <button
              key={item.id || item.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(idx)}
              className={`group relative shrink-0 lg:shrink w-[240px] lg:w-full text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer overflow-hidden ${
                isSelected
                  ? "border-accent bg-accent/10 dark:bg-accent/12 shadow-lg shadow-accent/10"
                  : "border-border/80 dark:border-white/10 bg-card/85 dark:bg-[#131720]/85 hover:border-accent/50 lg:hover:translate-x-1"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="flagship-explorer-active-bar"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  aria-hidden="true"
                  className="hidden lg:block absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-accent"
                />
              )}

              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                  {String(idx + 1).padStart(2, "0")} • {itemType}
                </span>
                {item.role && (
                  <span className="font-mono text-[10px] text-muted-foreground truncate max-w-[120px]">
                    {item.role}
                  </span>
                )}
              </div>

              <div
                className={`text-sm font-bold leading-snug line-clamp-2 transition-colors ${
                  isSelected ? "text-foreground" : "text-foreground/90 group-hover:text-accent"
                }`}
              >
                {item.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Interactive Showcase Stage */}
      <SpotlightCard
        as="article"
        enableTilt={false}
        className="lg:col-span-8 rounded-3xl border border-border/80 dark:border-white/10 bg-card/95 dark:bg-[#131720]/95 p-5 sm:p-8 shadow-xl backdrop-blur-xl flex flex-col justify-between overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-15"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={project.id || project.slug}
            role="tabpanel"
            aria-label={project.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col justify-between h-full gap-5"
          >
            <div>
              {/* Stage Top Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{typeLabel}</span>
                  </span>
                  {project.role && (
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.role}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-muted/50 px-3 py-1 font-mono text-xs text-foreground hover:border-accent hover:text-accent transition-colors"
                    >
                      <span>Repo</span>
                      <span>↗</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-muted/50 px-3 py-1 font-mono text-xs text-foreground hover:border-accent hover:text-accent transition-colors"
                    >
                      <span>Live</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Cover Media (if usable non-PDF image) */}
              {isCoverUsable && coverMedia?.url && (
                <div className="relative mb-4 aspect-[21/9] w-full overflow-hidden rounded-2xl border border-border/70 bg-muted">
                  <Image
                    src={coverMedia.url}
                    alt={coverMedia.alt || project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-center"
                  />
                </div>
              )}

              {/* Title + Summary */}
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {project.summary}
              </p>

              {/* Verified Project Metrics Chips */}
              {metrics.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {metrics.slice(0, 4).map((m, idx) => (
                    <div
                      key={m.id || idx}
                      className="inline-flex items-center gap-2 rounded-xl border border-accent/35 bg-accent/10 px-3 py-1.5"
                    >
                      <span className="font-mono text-xs font-extrabold text-accent">
                        {m.value}
                      </span>
                      <span className="text-xs font-medium text-foreground">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Architectural Decision (ADR) Highlight */}
              {primaryAdr ? (
                <div className="mt-5 rounded-2xl border border-border/80 bg-muted/40 dark:bg-muted/25 p-4">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent mb-1">
                    Key Architectural Decision
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-foreground">
                    {primaryAdr.title}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {primaryAdr.decision}
                  </p>
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-border/80 bg-muted/40 dark:bg-muted/25 p-4 font-mono text-xs text-muted-foreground">
                  Includes problem framing, architecture notes, and implementation tradeoffs in the full case study.
                </div>
              )}

              {/* Tech Stack Chips */}
              {tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((tag, idx) => (
                    <span
                      key={tag.id || tag.name || idx}
                      className="inline-flex items-center gap-1 rounded-lg border border-border/70 bg-muted/50 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/90"
                    >
                      <span className="h-1 w-1 rounded-full bg-accent/70" />
                      <span>{tag.name}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Stage Footer CTA Row */}
            <div className="pt-4 border-t border-border/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground shadow-sm transition-all hover:brightness-110"
                >
                  <span>Read Full Case Study</span>
                  <span aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1">
                    →
                  </span>
                </Link>

                {onQuickPreview && (
                  <button
                    type="button"
                    onClick={() => onQuickPreview(project)}
                    className="rounded-full border border-border/80 bg-muted/40 px-4 py-2 font-mono text-xs font-semibold text-muted-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    Quick Specs ↗
                  </button>
                )}
              </div>

              <span className="font-mono text-[11px] text-muted-foreground">
                Project {safeIndex + 1} of {projects.length}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </div>
  );
}
