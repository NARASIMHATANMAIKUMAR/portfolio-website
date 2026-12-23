# SYSTEM ARCHITECTURE — NARASIMHA.DEV: THE TIMELINE
**Version:** 1.0.0  
**Status:** Production Standard

---

## 1. Executive Summary

`NARASIMHA.DEV — THE TIMELINE` is built as a scroll-driven, continuous 11-act cinematic engineering publication. It seamlessly integrates a real-time 3D WebGL viewport powered by React Three Fiber (R3F) and Three.js with a responsive, accessible React presentation layer.

The central architectural goal is to maintain a continuous narrative journey across 11 temporal acts without triggering circular React re-renders or frame stutter during high-frequency camera interpolation.

---

## 2. Narrative Progression & Layered Architecture

```
 ┌────────────────────────────────────────────────────────┐
 │                      User Layer                        │
 └───────────────────────────┬────────────────────────────┘
                             │ (Scroll / Key / Touch)
 ┌───────────────────────────▼────────────────────────────┐
 │              State Synchronization Layer               │
 │    - activeSection: Section ('origin' | 'elevator' ...)│
 │    - navMode: NavigationMode ('cinematic' | 'direct')  │
 │    - scrollProgress: number (0.0 to 1.0)               │
 └─────────────┬──────────────────────────────┬───────────┘
               │                              │
 ┌─────────────▼──────────────┐ ┌─────────────▼───────────┐
 │       3D Scene Layer       │ │     2D Content Layer    │
 │  - R3F Canvas & Camera     │ │  - 11 Narrative Acts    │
 │  - Central Core Sculpt     │ │  - Chapter Indicators   │
 │  - Camera Lerp Controller  │ │  - Project Modal Drawers│
 └────────────────────────────┘ └─────────────────────────┘
```

### The 11 Narrative Acts Matrix
1. **Act 1: ORIGIN** — Personal workspace, quiet grounded atmosphere, real portrait photograph.
2. **Act 2: THE FIRST BRANCH** — Transition into retro-futuristic TVA-inspired architectural corridor.
3. **Act 3: THE ELEVATOR** — Signature timeline elevator featuring verified year stops (`2022`, `2023`, `2024`, `2025`, `2026`, `NOW`).
4. **Act 4: THE BRANCHES** — Physical project environmental chambers framing verified project case studies.
5. **Act 5: THE CHAOS** — Engineering workspace detailing real debugging logs, race condition fixes, and discarded paradigms.
6. **Act 6: THE KNOWLEDGE SYSTEM** — Physical knowledge wall linking skills to project evidence via strict level tags (`HANDS-ON`, `WORKING KNOWLEDGE`, `LEARNING`, `EXPLORED`).
7. **Act 7: THE ARCHIVE** — Introspective library study containing personal engineering philosophy and resume download.
8. **Act 8: CONVERGENCE** — Architectural breakdown showing the interconnected nature of projects, skills, and academic milestones.
9. **Act 9: THE TREE** — Interconnected Yggdrasil timeline tree generated dynamically from active portfolio datasets.
10. **Act 10: THE THRONE** — Climax scene representing Narasimha at the center of the system built throughout the journey.
11. **Act 11: THE NEXT TIMELINE** — Return to human scale morning reality: "THE TIMELINE IS STILL GROWING. LET'S BUILD THE NEXT BRANCH."

---

## 3. High-Frequency Camera Synchronization Pattern

To achieve sub-60fps fluid camera motion:
1. `activeSection` state is observed by an `IntersectionObserver` attached to section DOM nodes.
2. The `CameraController.tsx` component consumes `activeSection` without dispatching React re-renders to the DOM.
3. In `useFrame`, Three.js `Vector3.lerp()` smoothly moves the camera toward preset positional targets while applying subtle mouse parallax.

---

## 4. Navigation Dual-Mode Paradigm

- **Mode 1 (Cinematic Experience)**: Visitor scrolls through the 11 continuous Acts with full 3D viewport spatial camera travel, evolving timeline loom line, and chapter indicators.
- **Mode 2 (Direct Recruiter Access)**: Allows recruiters to jump instantly to any project, skill, or resume download in sub-100ms without being forced through linear scroll animations.
