---
name: motion-design
description: >-
  Guides performance-conscious web animation and micro-interactions using CSS,
  IntersectionObserver, GSAP/ScrollTrigger, Motion, and SVG animations. Use when
  adding scroll reveals, transitions, interactive state feedback, or SVG motion.
---

# Motion & Animation Design

Create purposeful, hardware-accelerated motion that reinforces spatial context and tactile responsiveness without hurting Core Web Vitals or accessibility.

## Core Rules
1. **Compositor-Only Properties**:
   - Animate `transform` (`translate3d`, `scale`, `rotate`) and `opacity` — never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
   - Use `will-change` sparingly and remove or avoid it on static elements to prevent excessive GPU layer memory.
2. **Protect LCP & Hydration**:
   - Never hide above-the-fold Hero elements at `opacity: 0` waiting for JS hydration or `IntersectionObserver`. First paint must be immediate (`CLS = 0`).
3. **Scroll & Trigger Discipline**:
   - Use one-shot `IntersectionObserver` reveals (disconnecting after trigger, as in `RevealOnScroll.tsx`) or selective GSAP `ScrollTrigger` timelines for meaningful storytelling moments.
   - Avoid continuous scroll listeners or heavy `requestAnimationFrame` loops when the user is idle.
   - Ensure consistent timing curves (snappy ease-out `150ms–250ms` for micro-interactions; `400ms–700ms` for spatial entrances).
4. **SVG & Technical Diagram Motion**:
   - Use subtle CSS/SVG stroke or node-state transitions in technical architecture diagrams (`SystemArchitectureDiagram.tsx`) to illustrate data flow cleanly.
5. **Mandatory Reduced Motion Support**:
   - Respect `@media (prefers-reduced-motion: reduce)` in CSS and `window.matchMedia('(prefers-reduced-motion: reduce)')` in JS/GSAP/Motion hooks so elements settle immediately in their final visible state without vestibular triggers.
   - Guard pointer-driven motion (`CustomCursor.tsx`, tilt effects) behind `@media (pointer: fine)` and reduced-motion checks.
