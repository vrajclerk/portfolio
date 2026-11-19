"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Project } from "@/payload-types";
import { ProjectCard } from "@/components/ProjectCard";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface HomepageProjectsGridProps {
  projects: Project[];
  totalPublishedCount: number;
}

export function HomepageProjectsGrid({
  projects,
  totalPublishedCount,
}: HomepageProjectsGridProps) {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [mobileCompact, setMobileCompact] = useState(false);

  if (!projects || projects.length === 0) return null;

  const mobileProjects = showAllMobile ? projects : projects.slice(0, 2);

  return (
    <div className="w-full">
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
       * Unchanged 3-column spatial 3D grid
       * =================================================================== */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch [perspective:1400px]">
        {projects.map((project, idx) => (
          <RevealOnScroll
            key={project.id}
            staggerIndex={idx}
            variant="spatial-3d"
            className="h-full"
          >
            <ProjectCard project={project} index={idx} />
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}

