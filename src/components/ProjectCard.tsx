import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SpotlightCard } from "@/components/SpotlightCard";
import type { Media, Project, Tag } from "@/payload-types";

interface ProjectCardProps {
  project: Project;
  index?: number;
  compact?: boolean;
  flagship?: boolean;
  onQuickPreview?: (project: Project) => void;
}

const TYPE_CONFIG = {
  professional: {
    label: "Professional",
    badgeBg: "bg-blue-500/10 text-blue-800 dark:text-blue-300 border-blue-500/30",
    dotColor: "bg-blue-500",
    pingColor: "bg-blue-400",
    auraBg: "group-hover:bg-blue-500/10 dark:group-hover:bg-blue-500/15",
  },
  personal: {
    label: "Personal R&D",
    badgeBg: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/30",
    dotColor: "bg-emerald-500",
    pingColor: "bg-emerald-400",
    auraBg: "group-hover:bg-emerald-500/10 dark:group-hover:bg-emerald-500/15",
  },
  "open-source": {
    label: "Open Source",
    badgeBg: "bg-purple-500/10 text-purple-800 dark:text-purple-300 border-purple-500/30",
    dotColor: "bg-purple-500",
    pingColor: "bg-purple-400",
    auraBg: "group-hover:bg-purple-500/10 dark:group-hover:bg-purple-500/15",
  },
  experiment: {
    label: "Experiment",
    badgeBg: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30",
    dotColor: "bg-amber-500",
    pingColor: "bg-amber-400",
    auraBg: "group-hover:bg-amber-500/10 dark:group-hover:bg-amber-500/15",
  },
};

export function ProjectCard({
  project,
  index,
  compact = false,
  flagship = false,
  onQuickPreview,
}: ProjectCardProps) {
  const typeKey = (project.projectType in TYPE_CONFIG
    ? project.projectType
    : "personal") as keyof typeof TYPE_CONFIG;
  const typeInfo = TYPE_CONFIG[typeKey];

  const tags = Array.isArray(project.technologies)
    ? (project.technologies.filter(
        (t): t is Tag => typeof t === "object" && t !== null && "name" in t
      ) as Tag[])
    : [];

  const metrics = Array.isArray(project.metrics) ? project.metrics : [];
  const decisionsCount = Array.isArray(project.decisions) ? project.decisions.length : 0;

  const coverMedia =
    project.coverImage &&
    typeof project.coverImage === "object" &&
    "url" in project.coverImage &&
    project.coverImage.url
      ? (project.coverImage as Media)
      : null;

  const isCoverImageUsable = Boolean(
    coverMedia?.url && !coverMedia.url.toLowerCase().endsWith(".pdf")
  );

  const displayIndex = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  // Compact Mode: High-density row designed for efficient mobile browsing
  if (compact) {
    return (
      <article className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#131720]/90 p-4 sm:p-5 shadow-xs backdrop-blur-md transition-all duration-200 hover:border-accent hover:shadow-md">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-mono font-bold tracking-tight ${typeInfo.badgeBg}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${typeInfo.dotColor}`} />
              <span>{typeInfo.label}</span>
            </span>
            {project.role && (
              <span className="text-[11px] font-mono text-muted-foreground truncate">
                {project.role}
              </span>
            )}
          </div>
          <h3 className="text-base font-bold text-foreground tracking-tight transition-colors group-hover:text-accent">
            <Link href={`/projects/${project.slug}`} className="focus:outline-hidden">
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
            {project.summary}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
          <div className="flex items-center gap-1.5 flex-wrap">
            {tags.slice(0, 3).map((tag, tIdx) => (
              <span
                key={tag.id || tag.name || tIdx}
                className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
              >
                {tag.name}
              </span>
            ))}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all shrink-0"
            aria-label={`View ${project.title}`}
          >
            →
          </Link>
        </div>
      </article>
    );
  }

  // Flagship Editorial Mode (Full-width lead spotlight card on desktop)
  if (flagship && !compact) {
    return (
      <SpotlightCard
        as="article"
        tiltMaxDeg={2}
        className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 rounded-3xl border border-border/80 dark:border-white/10 bg-card/95 dark:bg-[#131720]/95 p-6 sm:p-8 shadow-sm backdrop-blur-xl transition-all duration-300 ease-out hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/60 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-28 -right-28 h-64 w-64 rounded-full blur-3xl transition-opacity duration-500 ${typeInfo.auraBg} opacity-0 group-hover:opacity-100`}
        />
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-40"
        />

        {/* Left Content Column */}
        <div className="relative z-10 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-mono font-bold tracking-tight shadow-xs ${typeInfo.badgeBg}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${typeInfo.dotColor}`} />
                  <span>{typeInfo.label}</span>
                </span>
                <span className="rounded-full bg-accent/10 border border-accent/25 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                  Flagship Case Study
                </span>
                {project.role && (
                  <span className="text-xs font-mono text-muted-foreground">
                    {project.role}
                  </span>
                )}
              </div>
              {displayIndex && (
                <span className="font-mono text-xs font-bold text-muted-foreground/60 group-hover:text-accent">
                  {displayIndex}
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight transition-colors group-hover:text-accent">
              <Link href={`/projects/${project.slug}`} className="focus:outline-hidden">
                {project.title}
              </Link>
            </h3>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground line-clamp-3">
              {project.summary}
            </p>

            {tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {tags.slice(0, 6).map((tag, tIdx) => (
                  <span
                    key={tag.id || tag.name || tIdx}
                    className="inline-flex items-center gap-1 rounded-lg bg-muted/70 dark:bg-muted/40 px-2.5 py-1 text-[11px] font-mono font-medium text-foreground/90 border border-border/60 dark:border-white/5"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent/70" />
                    <span>{tag.name}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-border/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <Link
                href={`/projects/${project.slug}`}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-bold text-accent-foreground shadow-sm transition-all hover:brightness-110"
              >
                <span>Read Architecture Case Study</span>
                <span aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1">→</span>
              </Link>
              {onQuickPreview && (
                <button
                  type="button"
                  onClick={() => onQuickPreview(project)}
                  className="text-xs font-mono font-semibold text-muted-foreground hover:text-accent transition-colors cursor-pointer"
                >
                  Quick Specs ↗
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/40 px-3 py-1.5 text-xs font-mono text-foreground hover:border-accent hover:text-accent transition-colors"
                  aria-label={`GitHub repository for ${project.title}`}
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/40 px-3 py-1.5 text-xs font-mono text-foreground hover:border-accent hover:text-accent transition-colors"
                  aria-label={`Live preview of ${project.title}`}
                >
                  <span>Live</span>
                  <span>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Telemetry / Cover Blueprint Column */}
        <div className="relative z-10 lg:col-span-5 flex flex-col justify-between rounded-2xl border border-border/80 dark:border-white/10 bg-muted/40 dark:bg-[#0E1013]/80 p-4 sm:p-5">
          {isCoverImageUsable && coverMedia?.url ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/60 mb-4">
              <Image
                src={coverMedia.url}
                alt={coverMedia.alt || project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-border/70 bg-card/80 dark:bg-[#161A22]/80 p-4 mb-4">
              <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-2">
                <span className="uppercase tracking-wider font-bold text-accent">System Snapshot</span>
                <span>{decisionsCount > 0 ? `${decisionsCount} ADRs logged` : "Production Spec"}</span>
              </div>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-semibold text-foreground">{typeInfo.label}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <span className="text-muted-foreground">Primary Stack</span>
                  <span className="font-semibold text-foreground truncate max-w-[180px]">
                    {tags.slice(0, 3).map((t) => t.name).join(" • ") || "Systems"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Slug</span>
                  <span className="text-accent truncate max-w-[180px]">/{project.slug}</span>
                </div>
              </div>
            </div>
          )}

          {metrics.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 mt-auto">
              {metrics.slice(0, 4).map((m, mIdx) => (
                <div
                  key={m.id || mIdx}
                  className="rounded-xl border border-border/70 bg-card/90 dark:bg-[#161A22]/90 p-3"
                >
                  <div className="font-mono text-sm sm:text-base font-extrabold text-accent">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-semibold text-foreground leading-tight mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border/70 bg-card/70 p-3 font-mono text-xs text-muted-foreground mt-auto">
              Includes problem constraints, architectural tradeoffs, and verified outcomes.
            </div>
          )}
        </div>
      </SpotlightCard>
    );
  }

  // Standard Card Mode
  return (
    <SpotlightCard
      as="article"
      tiltMaxDeg={3}
      className="group relative flex flex-col justify-between h-full w-full rounded-3xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#131720]/90 p-5 sm:p-7 shadow-xs backdrop-blur-xl transition-all duration-300 ease-out hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/60 dark:hover:border-accent/40 overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full blur-3xl transition-all duration-500 ${typeInfo.auraBg} opacity-0 group-hover:opacity-100`}
      />

      {/* Subtle Technical Grid Texture */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-40"
      />

      {/* Top Beam Shimmer Line on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/0 to-transparent transition-all duration-500 group-hover:via-accent"
      />

      {/* Top Content Body */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Header Telemetry Bar */}
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            {/* Status Beacon & Project Type Pill */}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-mono font-bold tracking-tight shadow-xs ${typeInfo.badgeBg}`}
            >
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${typeInfo.pingColor}`} />
                <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${typeInfo.dotColor}`} />
              </span>
              <span>{typeInfo.label}</span>
            </span>

            {/* Role Chip */}
            {project.role && (
              <span className="text-[11px] font-mono text-muted-foreground truncate max-w-[140px] sm:max-w-[180px]">
                {project.role}
              </span>
            )}
          </div>

          {/* Editorial Index or Blueprint Marker */}
          {displayIndex && (
            <span className="font-mono text-xs font-bold text-muted-foreground/50 transition-colors group-hover:text-accent shrink-0">
              {displayIndex}
            </span>
          )}
        </div>

        {/* Optional Cover Image Thumbnail */}
        {isCoverImageUsable && coverMedia?.url && (
          <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/70 bg-muted">
            <Image
              src={coverMedia.url}
              alt={coverMedia.alt || project.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}

        {/* Title with Interactive Micro-Arrow */}
        <h3 className="text-lg sm:text-xl lg:text-[22px] font-extrabold tracking-tight text-foreground leading-snug transition-colors duration-200 group-hover:text-accent">
          <Link
            href={`/projects/${project.slug}`}
            className="focus:outline-hidden flex items-start justify-between gap-2"
          >
            <span>{project.title}</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-muted-foreground/60 transition-transform duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 text-base mt-0.5"
            >
              ↗
            </span>
          </Link>
        </h3>

        {/* Summary Description */}
        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.summary}
        </p>

        {/* Verified Project Metrics Strip (if present) */}
        {metrics.length > 0 && (
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            {metrics.slice(0, 2).map((m, mIdx) => (
              <div
                key={m.id || mIdx}
                className="rounded-xl border border-border/70 bg-muted/40 px-2.5 py-2"
              >
                <div className="font-mono text-xs font-extrabold text-accent truncate">{m.value}</div>
                <div className="text-[10px] font-medium text-muted-foreground truncate">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Technology Chips */}
        {tags.length > 0 && (
          <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
            {tags.slice(0, 4).map((tag, tIdx) => (
              <span
                key={tag.id || tag.name || tIdx}
                className="inline-flex items-center gap-1 rounded-lg bg-muted/70 dark:bg-muted/40 px-2 py-0.5 text-[11px] font-mono font-medium text-foreground/90 border border-border/60 dark:border-white/5 transition-all duration-200 hover:border-accent hover:text-accent hover:bg-card"
              >
                <span className="h-1 w-1 rounded-full bg-accent/60" />
                <span>{tag.name}</span>
              </span>
            ))}
            {tags.length > 4 && (
              <span className="inline-flex items-center rounded-lg bg-muted/40 px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                +{tags.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action Footer Shelf */}
      <div className="relative z-10 mt-5 pt-3.5 border-t border-border/60 dark:border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {/* Primary Case Study Link Button */}
          <Link
            href={`/projects/${project.slug}`}
            className="group/btn inline-flex items-center gap-1.5 py-1 text-xs font-bold uppercase tracking-wider text-accent transition-all duration-200 hover:text-accent/80"
          >
            <span>Case Study</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/btn:translate-x-1.5"
            >
              →
            </span>
          </Link>

          {onQuickPreview && (
            <button
              type="button"
              onClick={() => onQuickPreview(project)}
              className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-muted-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              Specs
            </button>
          )}
        </div>

        {/* Secondary External Links (GitHub & Live Demo) */}
        <div className="flex items-center gap-1.5">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border/80 dark:border-white/10 bg-muted/40 text-muted-foreground transition-all duration-200 hover:scale-110 hover:border-accent hover:text-accent hover:bg-card"
              aria-label={`GitHub repository for ${project.title}`}
              title="View Source Code"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border/80 dark:border-white/10 bg-muted/40 text-muted-foreground transition-all duration-200 hover:scale-110 hover:border-accent hover:text-accent hover:bg-card"
              aria-label={`Live preview of ${project.title}`}
              title="Open Live Service / Demo"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}
