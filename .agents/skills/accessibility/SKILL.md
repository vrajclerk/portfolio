---
name: accessibility
description: >-
  Ensures WCAG 2.1 AA accessibility across keyboard navigation, semantic HTML,
  color contrast, focus management, ARIA patterns, and reduced motion. Use when
  building or auditing interactive components, forms, drawers, and page layouts.
---

# Accessibility Engineering

Ensure every interactive feature, navigation flow, and visual surface works seamlessly for keyboard, screen-reader, and motion-sensitive users.

## Checklist
1. **Semantic Structure & Landmarks**:
   - Use native landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), one `<h1>` per page, and logical heading hierarchy (`h1` -> `h2` -> `h3`) without skipping levels for styling.
   - Include a working skip-to-content link as the first focusable element.
2. **Keyboard Navigation & Focus Management**:
   - Every interactive control (`TerminalDrawer`, filters, theme toggle, copy buttons, mobile nav) must be reachable via `Tab`/`Shift+Tab` and operable with `Enter`/`Space` (and `Escape` to close drawers/modals).
   - Provide high-visibility `:focus-visible` indicators that contrast clearly against both light (`#F8FAFC`) and dark (`#0E1013`) backgrounds.
   - Manage focus cleanly when opening/closing drawers or menus (move focus into drawer, restore focus to trigger on close).
3. **Color Contrast & Non-Color Cues**:
   - Maintain WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text and UI boundaries/icons) in both light and dark modes.
   - Never rely on color alone to convey active filters, form validation errors, or system status.
4. **ARIA & Screen Reader Clarity**:
   - Prefer native `<button>` and `<a href>` over clickable `<div>`/`<span>`.
   - Provide `aria-label` or `sr-only` text for icon-only buttons, `aria-expanded` / `aria-controls` for toggles/drawers, and `aria-live="polite"` for copy-to-clipboard confirmations and filter result updates.
5. **Pointer & Motion Accessibility**:
   - Never suppress native text selection or native cursor over inputs/textareas/links when using custom pointer effects.
   - Ensure all content remains 100% visible and usable when `prefers-reduced-motion: reduce` is enabled.
