---
name: frontend-design
description: >-
  Guides high-craft frontend implementation using distinctive typography, cohesive
  Tailwind CSS v4 design tokens, responsive composition, and modular Next.js
  components. Use when designing or refactoring pages, sections, and UI components.
---

# Frontend Design & Component Craft

Build cohesive, original, production-grade frontend UI in Next.js 16 + React 19 + Tailwind CSS v4.

## Visual & Layout Craft
- **Original Composition**: Design purposeful page rhythms (asymmetric splits, editorial headers, technical spec grids, structured case-study flows) instead of repeating uniform card rows across every section.
- **Typography System**:
  - Use `--font-sans` for UI clarity and body copy, `--font-serif` (`Fraunces`) selectively for editorial emphasis, and `--font-mono` (`Geist Mono`) for technical metadata, metrics, CLI elements, and architecture labels.
  - Enforce deliberate type scale, line-height, and measure (`max-w-prose` / controlled column widths) for long-form case studies and blog posts.
- **Design Tokens First**:
  - Always consume semantic tokens (`bg-background`, `text-foreground`, `bg-card`, `border-border`, `text-accent`, etc.) mapped in `src/styles/globals.css` rather than hardcoding hex colors in components.
  - Keep frontend styles strictly scoped to `src/app/(frontend)/` so `src/app/(payload)/` admin UI stays isolated.

## Engineering Discipline
- **Server vs. Client Boundaries**: Keep data fetching and static/CMS markup in React Server Components; push `"use client"` down to the smallest interactive leaf components.
- **CMS-Ready Components**: Accept typed props matching `src/types/` and Payload schemas rather than embedding static strings inside reusable UI components.
- **Responsive by Default**: Build mobile-first layouts that gracefully adapt at `xs` (`400px`), `sm`, `md`, `lg`, and `xl` breakpoints without `overflow-x` clipping bugs or cramped touch targets.
- **Anti-Pattern Guardrails**:
  - No generic filler copy, unstyled placeholder boxes, or redundant decorative badges.
  - No duplicated layout/card markup — extract shared primitives or variants cleanly.
