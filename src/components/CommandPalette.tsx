"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export interface CommandPaletteProject {
  title: string;
  slug: string;
  projectType?: string;
}

export interface CommandPalettePost {
  title: string;
  slug: string;
}

interface CommandPaletteProps {
  projects?: CommandPaletteProject[];
  posts?: CommandPalettePost[];
  email?: string;
  resumeUrl?: string;
  showProjects?: boolean;
  showBlog?: boolean;
}

interface CommandItem {
  id: string;
  group: "Navigation" | "Actions" | "Case Studies" | "Articles";
  label: string;
  hint?: string;
  keywords?: string;
  perform: () => void;
}

export function CommandPalette({
  projects = [],
  posts = [],
  email = "vrajclerk04@gmail.com",
  resumeUrl = "/media/VRAJ_Python_Developer.pdf",
  showProjects = true,
  showBlog = true,
}: CommandPaletteProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
            setFeedback(null);
          }
          return next;
        });
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleToggleEvent = () => {
      setIsOpen((prev) => {
        const next = !prev;
        if (next) {
          setQuery("");
          setActiveIndex(0);
          setFeedback(null);
        }
        return next;
      });
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("command-palette-toggle", handleToggleEvent);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("command-palette-toggle", handleToggleEvent);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const items: CommandItem[] = useMemo(() => {
    const closeAndGo = (href: string) => {
      setIsOpen(false);
      router.push(href);
    };

    const navItems: CommandItem[] = [
      { id: "nav-home", group: "Navigation", label: "Home", hint: "/", perform: () => closeAndGo("/") },
      ...(showProjects
        ? [{ id: "nav-projects", group: "Navigation" as const, label: "Projects & Case Studies", hint: "/projects", perform: () => closeAndGo("/projects") }]
        : []),
      { id: "nav-arch", group: "Navigation", label: "Interactive Engineering Architecture", hint: "/#architecture", perform: () => closeAndGo("/#architecture") },
      { id: "nav-skills", group: "Navigation", label: "Technical Skills & Ecosystem", hint: "/#skills", perform: () => closeAndGo("/#skills") },
      { id: "nav-journey", group: "Navigation", label: "Professional Journey", hint: "/#journey", perform: () => closeAndGo("/#journey") },
      { id: "nav-about", group: "Navigation", label: "About & Experience", hint: "/about", perform: () => closeAndGo("/about") },
      ...(showBlog
        ? [{ id: "nav-blog", group: "Navigation" as const, label: "Technical Articles & Blogs", hint: "/blog", perform: () => closeAndGo("/blog") }]
        : []),
      { id: "nav-contact", group: "Navigation", label: "Contact", hint: "/contact", perform: () => closeAndGo("/contact") },
      { id: "nav-resume", group: "Navigation", label: "Resume & CV", hint: "/resume", perform: () => closeAndGo("/resume") },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "Actions",
        label: `Copy Email (${email})`,
        hint: "Clipboard",
        keywords: "email contact mail copy",
        perform: async () => {
          try {
            await navigator.clipboard.writeText(email);
            setFeedback(`Copied ${email} to clipboard`);
            setTimeout(() => setIsOpen(false), 750);
          } catch {
            setFeedback("Clipboard unavailable");
          }
        },
      },
      {
        id: "act-download-resume",
        group: "Actions",
        label: "Download Resume PDF",
        hint: "PDF",
        keywords: "cv resume pdf download",
        perform: () => {
          setIsOpen(false);
          const link = document.createElement("a");
          link.href = resumeUrl;
          link.download = "VRAJ_Python_Developer.pdf";
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      },
      {
        id: "act-toggle-theme",
        group: "Actions",
        label: "Switch Light / Dark Theme",
        hint: "Theme",
        keywords: "dark light mode appearance theme",
        perform: () => {
          const isDark =
            document.documentElement.classList.contains("dark") ||
            document.documentElement.getAttribute("data-theme") === "dark";
          const next = isDark ? "light" : "dark";
          if (next === "dark") {
            document.documentElement.classList.add("dark");
            document.documentElement.setAttribute("data-theme", "dark");
          } else {
            document.documentElement.classList.remove("dark");
            document.documentElement.setAttribute("data-theme", "light");
          }
          try {
            localStorage.setItem("theme", next);
          } catch {
            // Ignore storage errors
          }
          window.dispatchEvent(new CustomEvent("theme-change", { detail: next }));
          setIsOpen(false);
        },
      },
      {
        id: "act-open-terminal",
        group: "Actions",
        label: "Open Interactive Engineering Terminal",
        hint: "~",
        keywords: "cli console terminal shell",
        perform: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("terminal-toggle"));
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Case Studies",
      label: p.title,
      hint: p.projectType || "project",
      keywords: `${p.title} ${p.slug} ${p.projectType || ""}`,
      perform: () => closeAndGo(`/projects/${p.slug}`),
    }));

    const postItems: CommandItem[] = posts.map((p) => ({
      id: `post-${p.slug}`,
      group: "Articles",
      label: p.title,
      hint: "article",
      keywords: `${p.title} ${p.slug}`,
      perform: () => closeAndGo(`/blog/${p.slug}`),
    }));

    return [...navItems, ...actionItems, ...projectItems, ...postItems];
  }, [email, posts, projects, resumeUrl, router, showBlog, showProjects]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const text = `${item.label} ${item.group} ${item.hint || ""} ${item.keywords || ""}`.toLowerCase();
      return text.includes(q);
    });
  }, [items, query]);

  const boundedIndex = filteredItems.length > 0 ? Math.min(activeIndex, filteredItems.length - 1) : 0;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((boundedIndex + 1) % filteredItems.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((boundedIndex - 1 + filteredItems.length) % filteredItems.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredItems[boundedIndex];
      if (target) {
        target.perform();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-start justify-center pt-[12vh] px-4 bg-background/70 backdrop-blur-md animate-fade-in"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <svg
            className="h-4 w-4 text-accent shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to projects, articles, skills, or actions..."
            aria-label="Search commands and pages"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className="bg-emerald-500/10 border-b border-emerald-500/20 px-4 py-2 font-mono text-xs text-emerald-600 dark:text-emerald-400"
          >
            ✓ {feedback}
          </div>
        )}

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filteredItems.length > 0 ? (
            <ul role="listbox" aria-label="Available commands" className="space-y-1">
              {filteredItems.map((item, idx) => {
                const isSelected = idx === boundedIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => item.perform()}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-accent/15 text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-foreground truncate">
                          {item.label}
                        </div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          {item.group}
                        </div>
                      </div>
                      {item.hint && (
                        <span className="shrink-0 rounded-md border border-border/70 bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-10 text-center text-xs font-mono text-muted-foreground">
              No matching commands or pages for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-2 font-mono text-[10px] text-muted-foreground">
          <span>↑↓ navigate • ↵ select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}

