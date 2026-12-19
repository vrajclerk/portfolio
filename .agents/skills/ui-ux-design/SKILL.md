---
name: ui-ux-design
description: >-
  Guides UI/UX architecture, spatial hierarchy, surface elevation, and interactive
  system aesthetics for the portfolio. Use when planning page layouts, visual
  systems, card grids, interactive drawers, or reviewing UX polish.
---

# UI/UX & Spatial Engineering Design

Design interfaces with crisp engineering precision, intentional spatial hierarchy, and tactile surface contrast — adapting spatial depth principles without sacrificing clarity or technical credibility.

## Core Principles
1. **Engineering-First Identity**: Visual choices should evoke precision developer tooling, architectural blueprints, and systems telemetry rather than generic SaaS templates or gratuitous neon 3D.
2. **Surface & Depth Hierarchy**:
   - Establish clear separation between canvas (`--background`), elevated plates (`--card`, `--plate-bg`), muted recesses (`--muted`), and crisp hairline borders (`--border`).
   - Use subtle Z-axis layering, shadows, and glassmorphism (`backdrop-filter`) **sparingly** — reserve translucency for floating navigation docks, overlays, and HUD drawers, keeping primary reading surfaces opaque and high-contrast.
3. **Dual-Theme Discipline**:
   - Respect both Light (`Nordic Ice & Deep Cobalt`) and Dark (`Matte Carbon & Blaze Orange`) tokens defined in `src/styles/globals.css`.
   - Ensure badges, code blocks, architecture diagrams, and interactive controls feel native in both themes without flash-of-wrong-theme on load.
4. **Grid & Baseline Discipline**:
   - Align sibling cards in multi-column grids to uniform baselines and heights (`flex` / `grid` stretch).
   - Maintain generous breathing room and clear section rhythm so dense technical case studies remain effortless to scan.
5. **Interactive Affordances**:
   - Every clickable element (filters, copy buttons, terminal drawer triggers, theme toggle, case-study links) must communicate state cleanly across default, hover, focus-visible, active, and disabled states.

## Review Checklist
- Does every visual element serve comprehension, navigation, or technical storytelling?
- Are light and dark mode contrast ratios crisp for body text, muted metadata, and accent badges?
- Do mobile (`~390px`), tablet (`~768px`), and desktop (`~1280px+`) layouts preserve hierarchy without horizontal overflow?
