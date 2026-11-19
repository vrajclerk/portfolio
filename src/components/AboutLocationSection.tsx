"use client";

import React, { useState } from "react";

type LocationView = "gujarat" | "ahmedabad" | "surat";
type MobileTab = "ahmedabad" | "surat" | "map";

const MAP_URLS: Record<LocationView, string> = {
  gujarat: "https://maps.google.com/maps?q=Gujarat,+India&t=&z=7&ie=UTF8&iwloc=&output=embed",
  ahmedabad: "https://maps.google.com/maps?q=Ahmedabad,+Gujarat,+India&t=&z=11&ie=UTF8&iwloc=&output=embed",
  surat: "https://maps.google.com/maps?q=Surat,+Gujarat,+India&t=&z=12&ie=UTF8&iwloc=&output=embed",
};

export function AboutLocationSection() {
  const [activeView, setActiveView] = useState<LocationView>("gujarat");
  const [mobileTab, setMobileTab] = useState<MobileTab>("ahmedabad");
  const [mapUnlocked, setMapUnlocked] = useState(false);

  const handleMobileTabChange = (tab: MobileTab) => {
    setMobileTab(tab);
    if (tab === "ahmedabad") {
      setActiveView("ahmedabad");
    } else if (tab === "surat") {
      setActiveView("surat");
    }
  };

  return (
    <section className="mb-14 sm:mb-24 pt-6 sm:pt-8 border-t border-border/80" aria-labelledby="location-heading">
      {/* Section Header */}
      <div className="mb-6 sm:mb-8 pb-4 border-b border-border">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent flex items-center gap-2 mb-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Location &amp; Mobility
        </span>
        <h2 id="location-heading" className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Geographic Base &amp; Engineering Presence
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Operating out of Ahmedabad with foundational roots in Surat, India — collaborating across local, hybrid, and distributed engineering setups.
        </p>
      </div>

      {/* Main Container Card */}
      <div className="rounded-3xl border border-border/80 bg-card p-4 sm:p-6 lg:p-8 shadow-xs backdrop-blur-md">
        
        {/* ===================================================================
         * MOBILE-ONLY ERGONOMIC SEGMENTED CONTROL (< lg)
         * Solves excessive mobile vertical scroll & card clutter
         * =================================================================== */}
        <div className="lg:hidden mb-5">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-muted/70 border border-border/70 text-xs font-mono">
            <button
              type="button"
              onClick={() => handleMobileTabChange("ahmedabad")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-center font-bold transition-all duration-200 cursor-pointer ${
                mobileTab === "ahmedabad"
                  ? "bg-card text-foreground shadow-xs border border-border/60"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>💻</span>
              <span className="truncate">Ahmedabad</span>
            </button>

            <button
              type="button"
              onClick={() => handleMobileTabChange("surat")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-center font-bold transition-all duration-200 cursor-pointer ${
                mobileTab === "surat"
                  ? "bg-card text-foreground shadow-xs border border-border/60"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>🏠</span>
              <span className="truncate">Surat</span>
            </button>

            <button
              type="button"
              onClick={() => handleMobileTabChange("map")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-center font-bold transition-all duration-200 cursor-pointer ${
                mobileTab === "map"
                  ? "bg-card text-foreground shadow-xs border border-border/60"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>🗺️</span>
              <span className="truncate">Map</span>
            </button>
          </div>
        </div>

        {/* ===================================================================
         * RESPONSIVE GRID CONTAINER
         * Desktop: 7/5 Split (Map + Both City Cards)
         * Mobile: Tab-driven view (Active City Card OR Map, saving ~750px of scroll)
         * =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          
          {/* LEFT COLUMN: Google Map (7 Cols on Desktop, Tabbed on Mobile) */}
          <div
            className={`lg:col-span-7 flex flex-col rounded-2xl border border-border/80 bg-muted/40 overflow-hidden shadow-xs ${
              mobileTab === "map" ? "block min-h-[340px] sm:min-h-[420px]" : "hidden lg:flex lg:min-h-[440px]"
            }`}
          >
            {/* Map Header Controls */}
            <div className="flex items-center justify-between flex-wrap gap-2 px-3.5 py-2.5 bg-card border-b border-border text-xs font-mono">
              <span className="font-bold text-foreground text-[11px] sm:text-xs">
                Showing: {activeView === "gujarat" ? "Gujarat (Overview)" : activeView === "ahmedabad" ? "Ahmedabad (Base)" : "Surat (Roots)"}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveView("gujarat")}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                    activeView === "gujarat"
                      ? "bg-accent text-accent-foreground shadow-xs"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground border border-border/60"
                  }`}
                >
                  Gujarat
                </button>

                <button
                  type="button"
                  onClick={() => setActiveView("ahmedabad")}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                    activeView === "ahmedabad"
                      ? "bg-accent text-accent-foreground shadow-xs"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground border border-border/60"
                  }`}
                >
                  Ahmedabad
                </button>

                <button
                  type="button"
                  onClick={() => setActiveView("surat")}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                    activeView === "surat"
                      ? "bg-accent text-accent-foreground shadow-xs"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground border border-border/60"
                  }`}
                >
                  Surat
                </button>
              </div>
            </div>

            {/* Map Canvas with Mobile Scroll-Trap Guard */}
            <div className="relative flex-1 w-full h-full min-h-[280px] sm:min-h-[380px] bg-muted/60 overflow-hidden">
              <iframe
                title="Google Map showing Gujarat, Ahmedabad, and Surat"
                src={MAP_URLS[activeView]}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`w-full h-full min-h-[280px] sm:min-h-[380px] border-0 block dark:[filter:invert(90%)_hue-rotate(180deg)_contrast(95%)] transition-all duration-300 ${
                  !mapUnlocked ? "pointer-events-none lg:pointer-events-auto" : "pointer-events-auto"
                }`}
                allowFullScreen
              />

              {/* Mobile Scroll-Trap Protection Shield: prevents accidental gesture hijacking */}
              {!mapUnlocked && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/20 backdrop-blur-[1px] lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMapUnlocked(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-card/95 px-4 py-2 font-mono text-xs font-bold text-foreground shadow-lg backdrop-blur-md transition-all active:scale-95"
                  >
                    <span>👆 Tap to interact with map</span>
                  </button>
                </div>
              )}

              {/* Focus Tag when Zoomed into City */}
              {activeView !== "gujarat" && (
                <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/95 px-3 py-1 font-mono text-[11px] font-bold text-foreground shadow-md backdrop-blur-md">
                    <span>{activeView === "ahmedabad" ? "💻" : "🏠"}</span>
                    <span>
                      {activeView === "ahmedabad" ? "Ahmedabad: Current Base" : "Surat: Native Roots"}
                    </span>
                  </div>
                </div>
              )}

              {/* Mobile Quick Lock Button if unlocked */}
              {mapUnlocked && (
                <div className="absolute top-3 right-3 z-20 lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMapUnlocked(false)}
                    className="rounded-full border border-border/80 bg-card/95 px-2.5 py-1 font-mono text-[10px] font-bold text-muted-foreground shadow-md"
                  >
                    Lock scroll ✕
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Synchronized City Detail Cards (5 Cols on Desktop) */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-center">
            
            {/* CARD 1: AHMEDABAD (Current Location with Laptop Sign) */}
            <div
              onClick={() => {
                setActiveView("ahmedabad");
                setMobileTab("ahmedabad");
              }}
              className={`rounded-2xl border p-4 sm:p-6 transition-all duration-300 cursor-pointer ${
                mobileTab === "ahmedabad" || mobileTab === "map"
                  ? "block"
                  : "hidden lg:block"
              } ${
                activeView === "ahmedabad" || activeView === "gujarat"
                  ? "border-accent bg-card shadow-md lg:-translate-y-0.5"
                  : "border-border/80 bg-card/60 hover:border-accent/60 hover:bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-card border border-border text-base shadow-xs shrink-0">
                    💻
                  </span>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                    Ahmedabad
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  CURRENT BASE
                </span>
              </div>

              <div className="font-mono text-xs text-muted-foreground mb-2 sm:mb-3">
                Ahmedabad, Gujarat, India
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Where I am currently based, living, and working. Active daily building reliable backend systems, writing production code, and collaborating with engineering teams across hybrid and distributed setups.
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3 sm:mt-4">
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground border border-border/60">
                  💻 Active Base
                </span>
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground border border-border/60">
                  Full-Stack / Backend
                </span>
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground border border-border/60">
                  IST (UTC+5:30)
                </span>
              </div>

              <div className="mt-3.5 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                <a
                  href="https://maps.google.com/?q=Ahmedabad,+Gujarat,+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <span>↗</span>
                </a>

                {/* Mobile Quick Switcher Link */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMobileTabChange("surat");
                  }}
                  className="lg:hidden inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
                >
                  <span>Hometown: Surat</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* CARD 2: SURAT (Hometown with Home Sign) */}
            <div
              onClick={() => {
                setActiveView("surat");
                setMobileTab("surat");
              }}
              className={`rounded-2xl border p-4 sm:p-6 transition-all duration-300 cursor-pointer ${
                mobileTab === "surat" || mobileTab === "map"
                  ? "block"
                  : "hidden lg:block"
              } ${
                activeView === "surat" || activeView === "gujarat"
                  ? "border-emerald-500 bg-card shadow-md lg:-translate-y-0.5"
                  : "border-border/80 bg-card/60 hover:border-emerald-500/60 hover:bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-card border border-border text-base shadow-xs shrink-0">
                    🏠
                  </span>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                    Surat
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/30 dark:bg-amber-500/10 dark:border-amber-500/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-accent dark:text-amber-400 shrink-0">
                  <span>🏠</span>
                  HOMETOWN • ROOTS
                </span>
              </div>

              <div className="font-mono text-xs text-muted-foreground mb-2 sm:mb-3">
                Surat, Gujarat, India
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                My hometown and native city where I was born and raised. Growing up in Surat gave me my foundational roots, personal values, and a practical, grounded work ethic.
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3 sm:mt-4">
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground border border-border/60">
                  🏠 Native Roots
                </span>
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground border border-border/60">
                  Born &amp; Raised
                </span>
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground border border-border/60">
                  Family Heritage
                </span>
              </div>

              <div className="mt-3.5 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                <a
                  href="https://maps.google.com/?q=Surat,+Gujarat,+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <span>↗</span>
                </a>

                {/* Mobile Quick Switcher Link */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMobileTabChange("ahmedabad");
                  }}
                  className="lg:hidden inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
                >
                  <span>Base: Ahmedabad</span>
                  <span>→</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
