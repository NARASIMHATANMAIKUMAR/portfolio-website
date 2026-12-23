# ARCHITECTURAL DECISIONS & TRADE-OFFS
**Project:** NARASIMHA.DEV — THE TIMELINE  
**Version:** 1.0.0

---

## 1. Decision: Declarative React Three Fiber (R3F) over Imperative Three.js

- **Context**: The portfolio requires high-frequency 3D scene updates synchronized with React DOM state changes across 11 distinct narrative acts.
- **Rationale**: React Three Fiber provides a declarative component tree for WebGL objects, making material and geometry management modular while maintaining React component lifecycle parity.
- **Alternative Considered**: Imperative vanilla Three.js script attached to a single canvas ref.
- **Trade-off**: R3F introduces a minimal runtime abstraction overhead (~35KB gzipped), but drastically reduces state synchronization bugs and memory leaks.

---

## 2. Decision: 3D Atmosphere vs. Accessible 2D Content Separation

- **Context**: Project case studies and technical evidence contain long-form text, code snippets, and architecture diagrams.
- **Rationale**: Rendering long body text directly inside 3D Canvas shaders or Drei HTML spatial objects degrades readability, accessibility (screen reader DOM trees), and crisp text rasterization.
- **Decision**: The 3D viewport functions strictly as an atmospheric environment surrounding the UI. All textual evidence, case study modals, and forms are rendered in accessible 2D HTML/CSS layers.

---

## 3. Decision: Dual Navigation Modes (Cinematic vs. Direct Recruiter)

- **Context**: Different website visitors have vastly different time constraints.
- **Rationale**: Curious visitors want an immersive, scroll-driven visual journey through the timeline, whereas recruiters and hiring managers need to access resume PDFs, project repositories, and contact info within 15 seconds.
- **Solution**: Implemented a global mode toggle allowing instant switching between Cinematic Scroll Mode and Direct Navigation Mode.

---

## 4. Decision: Strict Non-Fabrication of Engineering Evidence

- **Context**: Many portfolio websites use synthetic metrics (e.g., "1000% speedup", "99.99% uptime") or generated artificial screenshots.
- **Rationale**: Technical authenticity is paramount. All project descriptions, code samples, debugging logs in Act 5, and case study metrics reflect actual open-source GitHub repositories (`VALTIX`, `NitroStack`, `FutureMe`, `ML Capstone`, `Custom Search Engine`).
