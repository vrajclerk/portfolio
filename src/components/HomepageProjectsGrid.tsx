"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Project } from "@/payload-types";
import { ProjectCard } from "@/components/ProjectCard";
import { FlagshipProjectExplorer } from "@/components/FlagshipProjectExplorer";
import { ProjectPreviewModal } from "@/components/ProjectPreviewModal";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface HomepageProjectsGridProps {
  projects: Project[];
  totalPublishedCount: number;
}

export function HomepageProjectsGrid({
  projects,
  totalPublishedCount,
}: HomepageProjectsGridProps) {
  const [desktopView, setDesktopView] = useState<"explorer" | "grid">("explorer");
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [mobileCompact, setMobileCompact] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  if (!projects || projects.length === 0) return null;

  const mobileProjects = showAllMobile ? projects : projects.slice(0, 2);
  const [leadProject, ...restProjects] = projects;

  return (
    <div className="w-full">
      {/* ===================================================================
       * DESKTOP VIEW MODE SWITCHER (Explorer vs Spotlight Grid)
       * =================================================================== */}
      <div className="hidden md:flex items-center justify-between gap-4 mb-5">
        <span className="font-mono text-[11px] text-muted-foreground">
          {desktopView === "explorer"
            ? `Interactive Stage • ${projects.length} featured engineering systems`
            : `Spotlight Grid • Hover cards for pointer lighting & 3D tilt`}
        </span>

        <div
          className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-muted/50 p-1"
          role="group"
          aria-label="Project showcase layout mode"
        >
          <button
            type="button"
            onClick={() => setDesktopView("explorer")}
            aria-pressed={desktopView === "explorer"}
            className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-bold transition-all cursor-pointer ${
              desktopView === "explorer"
                ? "bg-card text-foreground shadow-xs border border-accent/40"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Interactive Explorer
          </button>
          <button
            type="button"
            onClick={() => setDesktopView("grid")}
            aria-pressed={desktopView === "grid"}
            className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-bold transition-all cursor-pointer ${
              desktopView === "grid"
                ? "bg-card text-foreground shadow-xs border border-accent/40"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Spotlight Grid
          </button>
        </div>
      </div>

      {/* ===================================================================
       * MOBILE-ONLY DENSITY TOGGLE (< md)
       * =================================================================== */}
      <div className="md:hidden flex items-center justify-between gap-2 mb-4 px-1 text-xs font-mono text-muted-foreground">
        <span>
          Showing {mobileProjects.length} of {projects.length} featured
        </span>
        <button
          type="button"
          onClick={() => setMobileCompact(!mobileCompact)}
          className="text-accent font-semibold hover:underline cursor-pointer"
        >
          {mobileCompact ? "Standard View" : "⚡ Compact View"}
        </button>
      </div>

      {/* ===================================================================
       * MOBILE VIEW (< md)
       * =================================================================== */}
      <div className="md:hidden space-y-4">
        {mobileProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            compact={mobileCompact}
            onQuickPreview={setPreviewProject}
          />
        ))}

        {/* Mobile Expand / View All Actions */}
        <div className="pt-2 flex flex-col gap-2.5">
          {!showAllMobile && projects.length > 2 && (
            <button
              type="button"
              onClick={() => setShowAllMobile(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card/90 py-3 px-4 font-mono text-xs font-bold text-foreground shadow-xs transition-all hover:border-accent hover:text-accent active:scale-[0.99] cursor-pointer"
            >
              <span>Show Remaining Featured ({projects.length - 2} more)</span>
              <span>↓</span>
            </button>
          )}

          <Link
            href="/projects"
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-accent/30 bg-accent/5 dark:bg-accent/10 py-3 px-4 font-mono text-xs font-bold text-accent transition-all hover:bg-accent hover:text-accent-foreground active:scale-[0.99]"
          >
            <span>Explore All {totalPublishedCount} Case Studies</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* ===================================================================
       * DESKTOP & TABLET VIEW (md: and above)
       * Flagship Interactive Explorer OR Editorial Flagship + Spotlight Grid
       * =================================================================== */}
      <div className="hidden md:block">
        {desktopView === "explorer" ? (
          <FlagshipProjectExplorer
            projects={projects}
            onQuickPreview={setPreviewProject}
          />
        ) : (
          <div className="flex flex-col gap-6">
            {leadProject && (
              <RevealOnScroll staggerIndex={0} variant="spatial-3d">
                <ProjectCard
                  project={leadProject}
                  index={0}
                  flagship
                  onQuickPreview={setPreviewProject}
                />
              </RevealOnScroll>
            )}

            {restProjects.length > 0 && (
              <div
                className={`grid gap-6 items-stretch ${
                  restProjects.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {restProjects.map((project, idx) => (
                  <RevealOnScroll
                    key={project.id}
                    staggerIndex={idx + 1}
                    variant="spatial-3d"
                    className="h-full"
                  >
                    <ProjectCard
                      project={project}
                      index={idx + 1}
                      onQuickPreview={setPreviewProject}
                    />
                  </RevealOnScroll>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}
