"use client";

import React, { useState } from "react";
import type { SkillGroup } from "@/components/SkillCard";
import { SkillCard } from "@/components/SkillCard";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface SkillsInteractiveGridProps {
  skills: SkillGroup[];
  showHeading?: boolean;
}

export function SkillsInteractiveGrid({
  skills,
}: SkillsInteractiveGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showAllMobile, setShowAllMobile] = useState<boolean>(false);
  const [mobileViewMode, setMobileViewMode] = useState<"cards" | "chips">("cards");

  if (!skills || skills.length === 0) return null;

  const categories = skills.map((s) => s.category);
  const activeGroup = skills.find((s) => s.category === activeCategory);
  const activeIdx = skills.findIndex((s) => s.category === activeCategory);

  const displayedMobileSkills =
    activeCategory === "all"
      ? showAllMobile
        ? skills
        : skills.slice(0, 2)
      : activeGroup
      ? [activeGroup]
      : skills.slice(0, 2);

  const handlePrevCategory = () => {
    if (activeIdx > 0) {
      setActiveCategory(skills[activeIdx - 1].category);
    } else {
      setActiveCategory(skills[skills.length - 1].category);
    }
  };

  const handleNextCategory = () => {
    if (activeIdx < skills.length - 1 && activeIdx >= 0) {
      setActiveCategory(skills[activeIdx + 1].category);
    } else {
      setActiveCategory(skills[0].category);
    }
  };

  return (
    <div className="w-full">
      {/* ===================================================================
       * MOBILE VIEW CONTROLLER (< md)
       * Segmented category strip + Density toggle
       * =================================================================== */}
      <div className="md:hidden space-y-3 mb-6">
        {/* Category Horizontal Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none [mask-image:linear-gradient(to_right,black_90%,transparent_100%)]">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setMobileViewMode("cards");
            }}
            className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
              activeCategory === "all" && mobileViewMode === "cards"
                ? "bg-foreground text-background font-bold shadow-xs scale-102"
                : "border border-border/70 bg-card/60 text-muted-foreground hover:border-accent hover:text-foreground hover:bg-card"
            }`}
          >
            All ({skills.length})
          </button>

          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setMobileViewMode("cards");
                }}
                className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-accent text-accent-foreground font-bold shadow-xs scale-102"
                    : "border border-border/70 bg-card/60 text-muted-foreground hover:border-accent hover:text-foreground hover:bg-card"
                }`}
              >
                {cat.split("&")[0].trim()}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileViewMode(mobileViewMode === "chips" ? "cards" : "chips")}
            className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
              mobileViewMode === "chips"
                ? "bg-accent text-accent-foreground font-bold shadow-xs"
                : "border border-border/70 bg-card/60 text-muted-foreground hover:border-accent"
            }`}
          >
            ⚡ Compact Matrix
          </button>
        </div>

        {/* If single category is selected, show Category Stepper Indicator */}
        {activeCategory !== "all" && mobileViewMode === "cards" && (
          <div className="flex items-center justify-between px-1 text-xs font-mono text-muted-foreground">
            <button
              type="button"
              onClick={handlePrevCategory}
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline cursor-pointer"
            >
              ← Prev
            </button>
            <span>
              Category {activeIdx + 1} of {skills.length}
            </span>
            <button
              type="button"
              onClick={handleNextCategory}
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline cursor-pointer"
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* ===================================================================
       * COMPACT CHIPS MATRIX VIEW (Mobile Option)
       * =================================================================== */}
      {mobileViewMode === "chips" && (
        <div className="md:hidden space-y-4 rounded-2xl border border-border/80 bg-card/90 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border/60 pb-2">
            <span className="font-bold text-foreground">Compact Tool Matrix</span>
            <button
              type="button"
              onClick={() => setMobileViewMode("cards")}
              className="text-accent hover:underline text-[11px]"
            >
              Switch to Card View
            </button>
          </div>
          <div className="space-y-4">
            {skills.map((group) => (
              <div key={group.category} className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent">
                  {group.category}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-1 text-xs font-mono font-medium text-foreground border border-border/60"
                    >
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================
       * MOBILE CARDS VIEW (< md)
       * Shows filtered category or top 2 with "Show All" toggle
       * =================================================================== */}
      {mobileViewMode === "cards" && (
        <div className="md:hidden space-y-4">
          {displayedMobileSkills.map((group, idx) => (
            <SkillCard
              key={group.id || group.category || idx}
              group={group}
              index={idx}
            />
          ))}

          {/* Show All / Show Less button when in "All" view */}
          {activeCategory === "all" && skills.length > 2 && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowAllMobile(!showAllMobile)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card/90 py-3 px-4 font-mono text-xs font-bold text-foreground shadow-xs transition-all hover:border-accent hover:text-accent active:scale-[0.99] cursor-pointer"
              >
                <span>
                  {showAllMobile
                    ? "Show Top Categories (Collapse)"
                    : `Show All Categories (${skills.length - 2} more)`}
                </span>
                <span>{showAllMobile ? "↑" : "↓"}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================
       * DESKTOP & TABLET VIEW (md: and above)
       * 100% Unchanged Full 2/3 Column Spatial Grid
       * =================================================================== */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch [perspective:1400px]">
        {skills.map((group, idx) => (
          <RevealOnScroll
            key={group.id || group.category || idx}
            staggerIndex={idx}
            variant="spatial-3d"
            className="h-full"
          >
            <SkillCard
              group={group}
              index={idx}
            />
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}

