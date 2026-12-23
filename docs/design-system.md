# DESIGN SYSTEM — AUTHORITATIVE CONTRACT
**Project:** NARASIMHA.DEV — THE TIMELINE  
**Version:** 1.0.0  
**Status:** Authoritative Directive

This document defines the strict visual, architectural, motion, and typographic standards for `NARASIMHA.DEV`. All UI components, 3D materials, and layout systems MUST adhere strictly to these tokens.

---

## 1. Color Palette

The environment relies on deep charcoal-forest tones with warm aged bronze and muted sage accents. Do not introduce arbitrary colors (no bright neon blue, purple, or saturated red).

| Token | Hex / Value | Usage Description |
| :--- | :--- | :--- |
| `Primary` | `#B88A52` | Muted aged bronze. Primary CTAs, active timeline nodes, selected nav, subtle highlights. |
| `Secondary` | `#91A99B` | Muted sage. Secondary accents, system status indicators, supporting visual details. |
| `Background` | `#111615` | Deep charcoal-green. Primary UI & WebGL canvas base color. |
| `Surface` | `#18211F` | Dark forest-charcoal. Panels, drawers, project overlays, navigation surfaces. |
| `Surface Elevated` | `#202B28` | High-emphasis panels, modals, floating tooltips. |
| `Text Primary` | `#E9E3D5` | Warm ivory. Headings, hero text, primary narrative statements. |
| `Text Secondary` | `#A9AAA0` | Muted warm gray-green. Body text, descriptions, captions. |
| `Text Tertiary` | `#737A74` | Micro labels, disabled states, low-emphasis metadata. |
| `Border` | `rgba(233, 227, 213, 0.14)` | Standard subtle UI boundaries. |
| `Border Strong` | `rgba(233, 227, 213, 0.28)` | Focused elements, active buttons, highlighted card edges. |
| `Timeline Glow` | `#D7A85D` | Temporal energy / active timeline node glow effects. |
| `Success` | `#7FA37C` | System operational / test pass indicator. |
| `Warning` | `#C39A58` | In-progress / branch warning indicator. |
| `Error` | `#B85C4A` | System failure / decline code indicator. |

---

## 2. Color Distribution Ratio (60-20-10-7-3)

- **60%**: Deep charcoal-green background (`#111615`)
- **20%**: Dark architectural surfaces (`#18211F` / `#202B28`)
- **10%**: Warm ivory typography (`#E9E3D5`)
- **7%**: Muted aged bronze (`#B88A52`)
- **3%**: Temporal gold glow / active indicators (`#D7A85D`)

*Rule:* Aged bronze/gold is a signal color. Never flood screen surfaces with solid gold backgrounds.

---

## 3. Typography

Three distinct font families are used for specific semantic roles:

### Display Font: Cormorant Garamond
- **Usage**: Hero titles, chapter names, major narrative statements, cinematic quotes, climax titles.
- **Weights**: `500` (Medium), `600` (SemiBold).
- **Style**: Editorial, cinematic, elegant, non-aggressive.

### Primary UI/Body Font: Inter
- **Usage**: Body text, navigation links, buttons, descriptions, readable content.
- **Weights**: `400` (Regular), `500` (Medium), `600` (SemiBold).

### Technical Font: JetBrains Mono
- **Usage**: Chapter numbers (`01 / ORIGIN`), dates (`2022–2026`), system coordinates, technical stack tags, commit hashes, status labels.
- **Weights**: `400`, `500`.
- **Letter Spacing**: `0.08em` to `0.14em` (Uppercase).

---

## 4. Type Scale

All display and heading typography uses responsive CSS fluid sizing:

- **Display**: `clamp(4rem, 9vw, 9rem)`
- **Hero Title**: `clamp(3rem, 7vw, 7rem)`
- **Chapter Heading**: `clamp(2.25rem, 5vw, 5rem)`
- **Section Heading**: `clamp(1.75rem, 3vw, 3rem)`
- **Large Body**: `20px` (line-height: `1.6`)
- **Body**: `16px` (line-height: `1.65`)
- **Small**: `14px` (line-height: `1.5`)
- **Micro**: `12px` (line-height: `1.4`)
- **Technical Label**: `11px` (tracking: `0.1em`, uppercase)

---

## 5. Spacing System (4px Base Unit)

Use only the following tokens for margin, padding, gaps, and structural positioning:

| Token | Value | Token | Value |
| :--- | :--- | :--- | :--- |
| `--space-1` | `4px` | `--space-8` | `40px` |
| `--space-2` | `8px` | `--space-9` | `48px` |
| `--space-3` | `12px` | `--space-10` | `64px` |
| `--space-4` | `16px` | `--space-11` | `80px` |
| `--space-5` | `20px` | `--space-12` | `96px` |
| `--space-6` | `24px` | `--space-13` | `128px` |
| `--space-7` | `32px` | `--space-14` | `160px` |

---

## 6. Containers & Grid Layout

- **Desktop Max Content Width**: `1440px`
- **Preferred Reading Width**: `720px`
- **Wide Card Grid Container**: `1200px` – `1320px`
- **Horizontal Padding**: `20px` (Mobile), `32px` (Tablet), `48px–80px` (Desktop)
- **Grid Columns**: 12 columns (Desktop), 8 columns (Tablet), 4 columns (Mobile).

---

## 7. Border Radius & Surface Elevation

Architecture and panels must feel monumental and physical rather than bubbly SaaS cards.

- **Small**: `4px` (Buttons, badges, inputs)
- **Medium**: `6px` (Cards, panels, project drawers)
- **Large**: `10px` (Modals, overlays)
- **Full**: `9999px` (Pill indicators)
- **Architectural Panels**: `0px` to `6px` maximum.

---

## 8. Motion System

Motion is narrative. Never animate elements simply because WebGL or CSS allows it.

- **Micro UI Interactions**: `100ms–180ms` (`ease-out`) for button hovers, focus rings, tooltip triggers.
- **UI Panel Transitions**: `250ms–500ms` (`power2.out` / `cubic-bezier(0.16, 1, 0.3, 1)`) for drawers, navigation overlays, card reveals.
- **Cinematic & Camera Transitions**: `800ms–2000ms+` (`power3.inOut` / custom GSAP curves) for 3D camera travels between chapters and timeline branching.

---

## 9. Material & Architectural Language

Inspired by retro-futuristic institutional architecture (TVA, temporal bureaucracy, Loom halls):
- Materials: Brushed bronze, dark green concrete, aged metal, smoked glass, dark wood, linen paper.
- Lighting: Warm practical lamps, vertical recessed wall lights, temporal golden glow, low ambient contrast.
- Visual Grain & Vignette: Subtle noise texture over canvas (2–3% opacity), soft vignette falloff to direct focus.
