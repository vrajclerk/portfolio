"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import type { Project, Tag } from "@/payload-types";

interface ProjectPreviewModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const tags = Array.isArray(project.technologies)
    ? (project.technologies.filter(
        (t): t is Tag => typeof t === "object" && t !== null && "name" in t
      ) as Tag[])
    : [];

  const metrics = Array.isArray(project.metrics) ? project.metrics : [];
  const decisions = Array.isArray(project.decisions) ? project.decisions : [];

  return (
    <div
      className="fixed inset-0 z-[9992] flex items-center justify-center p-4 bg-background/70 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-preview-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
              <span>{project.projectType.replace("-", " ")}</span>
              {project.role && (
                <>
                  <span className="text-border">•</span>
                  <span className="text-muted-foreground font-normal normal-case">{project.role}</span>
                </>
              )}
            </div>
            <h3
              id="project-preview-title"
              className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-foreground"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground hover:border-accent hover:text-foreground transition-colors cursor-pointer"
            aria-label="Close project preview"
          >
            ✕
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        {metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {metrics.slice(0, 3).map((m, idx) => (
              <div
                key={m.id || idx}
                className="rounded-2xl border border-border/80 bg-muted/40 p-3.5"
              >
                <div className="font-mono text-lg font-extrabold text-accent">{m.value}</div>
                <div className="text-xs font-bold text-foreground mt-0.5">{m.label}</div>
                {m.context && (
                  <div className="text-[11px] text-muted-foreground mt-0.5">{m.context}</div>
                )}
              </div>
            ))}
          </div>
        )}

        {decisions.length > 0 && (
          <div className="mt-5 rounded-2xl border border-border/80 bg-muted/25 p-4">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent mb-2">
              Key Architecture Decisions ({decisions.length})
            </div>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {decisions.slice(0, 3).map((d, idx) => (
                <li key={d.id || idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  <div>
                    <span className="font-semibold text-foreground">{d.title}</span>
                    {d.decision && <p className="mt-0.5 text-muted-foreground">{d.decision}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag.id || tag.name}
                className="rounded-lg border border-border/70 bg-muted/50 px-2.5 py-1 font-mono text-[11px] text-foreground"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                <span>Live Demo</span>
                <span>↗</span>
              </a>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-110 transition-all"
          >
            <span>Open Full Case Study</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

