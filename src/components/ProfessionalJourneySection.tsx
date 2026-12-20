"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export interface JourneyEntryItem {
  id?: string | null;
  entryType: "work" | "education" | "project" | "milestone";
  title: string;
  organization: string;
  location?: string | null;
  period?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  current?: boolean | null;
  summary?: string | null;
  highlights?: string | null;
  technologies?: string | null;
  displayOrder?: number | null;
}

interface ProfessionalJourneySectionProps {
  entries: JourneyEntryItem[];
  eyebrow?: string | null;
  heading?: string | null;
  description?: string | null;
  showResumeLink?: boolean;
}

const ENTRY_TYPE_META: Record<
  JourneyEntryItem["entryType"],
  { label: string; badgeClass: string }
> = {
  work: {
    label: "Work Experience",
    badgeClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
  },
  project: {
    label: "System Project",
    badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  milestone: {
    label: "Milestone",
    badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
  education: {
    label: "Education",
    badgeClass: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30",
  },
};

function formatPeriod(entry: JourneyEntryItem): string {
  if (entry.period) return entry.period;
  const start = entry.startDate
    ? new Date(entry.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "";
  const end = entry.current
    ? "Present"
    : entry.endDate
    ? new Date(entry.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "";
  if (start && end) return `${start} – ${end}`;
  return start || end || "";
}

export function ProfessionalJourneySection({
  entries,
  eyebrow = "Engineering Timeline",
  heading = "Experience, Systems & Milestones",
  description = "Progression across production backend roles, distributed systems projects, and foundational computer science milestones.",
  showResumeLink = true,
}: ProfessionalJourneySectionProps) {
  const [filterType, setFilterType] = useState<"all" | JourneyEntryItem["entryType"]>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const firstId = entries[0]?.id || entries[0]?.title;
    return firstId ? { [firstId]: true } : {};
  });

  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (filterType === "all") return sortedEntries;
    return sortedEntries.filter((e) => e.entryType === filterType);
  }, [sortedEntries, filterType]);

  if (!entries || entries.length === 0) return null;

  const toggleExpand = (key: string) => {
    setExpandedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="journey"
      className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 [content-visibility:auto] [contain-intrinsic-size:auto_480px]"
    >
      <RevealOnScroll variant="header">
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6 border-b border-border pb-4">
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
          {showResumeLink && (
            <Link
              href="/resume"
              className="text-xs sm:text-sm font-medium text-accent hover:underline flex items-center gap-1 shrink-0"
            >
              View Full Resume →
            </Link>
          )}
        </div>
      </RevealOnScroll>

      {/* Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-4 scrollbar-none">
        {(
          [
            { key: "all", label: `All (${sortedEntries.length})` },
            { key: "work", label: "Work" },
            { key: "project", label: "Systems" },
            { key: "milestone", label: "Milestones" },
            { key: "education", label: "Education" },
          ] as const
        ).map((tab) => {
          const isActive = filterType === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilterType(tab.key)}
              className={`whitespace-nowrap rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-foreground text-background font-bold shadow-xs"
                  : "border border-border/70 bg-card/60 text-muted-foreground hover:border-accent hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Timeline */}
      <div className="relative border-l-2 border-accent/30 dark:border-accent/40 ml-3 sm:ml-5 space-y-6 pl-6 sm:pl-9 mt-2">
        {filteredEntries.map((entry, idx) => {
          const entryKey = entry.id || entry.title;
          const isExpanded = Boolean(expandedIds[entryKey]);
          const meta = ENTRY_TYPE_META[entry.entryType] || ENTRY_TYPE_META.work;
          const period = formatPeriod(entry);
          const highlights = entry.highlights
            ? entry.highlights
                .split("\n")
                .map((h) => h.replace(/^[•\-*]\s*/, "").trim())
                .filter(Boolean)
            : [];
          const techs = entry.technologies
            ? entry.technologies
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            : [];

          return (
            <RevealOnScroll key={entryKey} staggerIndex={idx} variant="spatial-3d">
              <div className="relative group">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] sm:-left-[45px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-card ring-4 ring-background transition-transform duration-300 group-hover:scale-125 ${
                    entry.current ? "bg-accent" : ""
                  }`}
                />

                <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#131720]/90 p-5 sm:p-6 shadow-xs transition-all duration-200 hover:border-accent/60">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        {entry.current && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            CURRENT
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-foreground pt-1">
                        {entry.title}
                      </h3>
                      <div className="text-xs sm:text-sm font-semibold text-accent">
                        {entry.organization}
                        {entry.location && (
                          <span className="font-normal text-muted-foreground"> • {entry.location}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-start">
                      {period && (
                        <span className="font-mono text-xs text-muted-foreground">{period}</span>
                      )}
                      {(highlights.length > 0 || techs.length > 0) && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(entryKey)}
                          aria-expanded={isExpanded}
                          className="rounded-lg border border-border/80 bg-muted/50 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          {isExpanded ? "Collapse −" : "Details +"}
                        </button>
                      )}
                    </div>
                  </div>

                  {entry.summary && (
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>
                  )}

                  {isExpanded && (highlights.length > 0 || techs.length > 0) && (
                    <div className="mt-4 pt-4 border-t border-border/60 space-y-3 animate-fade-in">
                      {highlights.length > 0 && (
                        <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                          {highlights.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {techs.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {techs.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg border border-border/70 bg-muted/50 px-2.5 py-0.5 font-mono text-[11px] text-foreground"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}

