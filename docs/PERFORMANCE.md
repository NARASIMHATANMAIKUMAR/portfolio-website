# PERFORMANCE ENGINE & MOBILE OPTIMIZATION
**Project:** NARASIMHA.DEV — THE TIMELINE  
**Version:** 1.0.0

---

## 1. Performance Target & Metrics

- **Desktop Frame Rate**: Continuous 60 FPS during camera lerp interpolation.
- **Initial Interactive Latency**: `< 600ms` progressive loading.
- **DOM Re-render Overhead**: Zero React state re-renders during 60 FPS mouse parallax and smooth scroll events.
- **Bundle Optimization**: Tree-shaken Lucide icons, modular section lazy imports, and adaptive DPR capping.

---

## 2. Adaptive Quality & Device Capping

The system dynamically measures device capability and applies responsive scene scaling:

| Quality Tier | Screen Width | DPR Cap | Shadow Map | Geometry Complexity |
| :--- | :--- | :--- | :--- | :--- |
| **High** (Desktop) | `> 1024px` | `Math.min(window.devicePixelRatio, 2.0)` | Soft PCF Shadows | High-poly procedural slabs & torus rings |
| **Medium** (Tablet) | `768px – 1024px` | `1.5` | Basic Directional | Reduced ring segments |
| **Low** (Mobile) | `< 768px` | `1.0` | Disabled | 2D Polished Fallback Viewport |

---

## 3. WebGL Resource Disposal & Memory Management

To prevent WebGL memory leaks during multi-minute browsing sessions:
- Geometries and materials are reused across scene updates rather than re-instantiated inside `useFrame`.
- Canvas unmounting automatically invokes `.dispose()` on WebGL textures, geometries, and shader programs.

---

## 4. Reduced Motion Support (`prefers-reduced-motion`)

When `prefers-reduced-motion: reduce` is detected via CSS media queries:
- Camera vector lerping is replaced with instantaneous position cuts.
- Continuous rotational breathing of 3D geometries is disabled.
- Parallax mouse offset is zeroed out.
