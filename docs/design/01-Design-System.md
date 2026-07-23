# BUSINESSAI OS — DESIGN SYSTEM FOUNDATION
**Document ID:** `01-Design-System.md`  
**Classification:** Product Design System & UI Architecture Specification  
**Author:** Lead Product Designer & SaaS Design System Engineer  
**Date:** July 2026  

---

## 1. Design System Vision & Aesthetics

BusinessAI OS utilizes a state-of-the-art **Hyper-Clean Glassmorphism & High-Contrast Design System**. 

The interface evokes high precision, intelligence, and modern speed, drawing aesthetic inspiration from modern developer toolings (Vercel, Linear, Stripe) paired with rich executive analytics.

```mermaid
graph TD
    System["BusinessAI OS Design System"] --> Foundation["1. Visual Foundations (Colors, Type, Grid)"]
    System --> Components["2. Component Architecture (Atoms, Molecules, Organisms)"]
    System --> Patterns["3. Interaction Patterns (Motion, State, Glassmorphism)"]
    System --> Access["4. Universal Accessibility (WCAG 2.1 AA)"]
```

---

## 2. Color Palette & Semantic Tokens

The color architecture is built around an **Obsidian Dark Mode Core** (`#0B0F19`) paired with dynamic neon accents and high-contrast light mode fallbacks.

```
+---------------------------------------------------------------------------------------------------+
| COLOR PALETTE SPECIFICATION                                                                       |
+-------------------+-----------------------+-------------------+-----------------------------------+
| SEMANTIC ROLE     | HEX COLOR CODE        | HSL VALUES        | UI APPLICABILITY                  |
+-------------------+-----------------------+-------------------+-----------------------------------+
| Primary Brand     | `#4F46E5` (Indigo 600)| HSL(243, 75%, 59%)| Primary Buttons, Active Tabs, CTA |
| Primary Hover     | `#4338CA` (Indigo 700)| HSL(244, 57%, 50%)| Button Hover & Focus Rings        |
| Secondary Accent  | `#06B6D4` (Cyan 500)  | HSL(189, 94%, 43%)| Live AI Indicators, Micro-Badges  |
| Background Dark   | `#0B0F19` (Obsidian)  | HSL(222, 47%, 7%) | Master Canvas Background          |
| Surface Glass     | `#1E293B` / 60% Opac  | HSL(217, 33%, 17%)| Floating Cards & Glass Panels     |
| Border Glass      | `#334155` / 40% Opac  | HSL(215, 25%, 27%)| Card Dividers & Input Borders     |
| Success Green     | `#10B981` (Emerald)   | HSL(160, 84%, 39%)| Resolution Verified & ARR Badge   |
| Warning Amber     | `#F59E0B` (Amber)     | HSL(38, 92%, 50%) | Confidence Drop Alert & Escalation|
| Danger Red        | `#EF4444` (Rose 500)  | HSL(0, 84%, 60%)  | Hallucination Warning & Rollbacks|
| Text Primary      | `#F8FAFC` (Slate 50)  | HSL(210, 40%, 98%)| High-Contrast Headings & Body     |
| Text Muted        | `#94A3B8` (Slate 400) | HSL(215, 20%, 65%)| Subtitles, Metadata & Timestamps  |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 3. Typography Hierarchy

The typography scale utilizes **Inter** for clean UI readability, **Outfit** for high-impact executive headings, and **JetBrains Mono** for code sandboxes and JSON payloads.

```
+---------------------------------------------------------------------------------------------------+
| TYPOGRAPHY SCALE SPECIFICATION                                                                    |
+-------------------+-------------------+---------------+---------------+---------------------------+
| STYLE ROLE        | FONT FAMILY       | SIZE (PX / REM)| WEIGHT       | LINE HEIGHT               |
+-------------------+-------------------+---------------+---------------+---------------------------+
| Display Header H1 | Outfit            | 36px / 2.25rem| Bold (700)    | 1.2 (44.0px)              |
| Page Title H2     | Outfit            | 28px / 1.75rem| SemiBold (600)| 1.25 (35.0px)             |
| Section Header H3 | Inter             | 20px / 1.25rem| SemiBold (600)| 1.3 (26.0px)              |
| Subheading H4     | Inter             | 16px / 1.00rem| Medium (500)  | 1.4 (22.4px)              |
| Body Primary      | Inter             | 14px / 0.875rem| Regular (400) | 1.5 (21.0px)              |
| Small Caption     | Inter             | 12px / 0.75rem | Medium (500)  | 1.4 (16.8px)              |
| Code / JSON       | JetBrains Mono    | 13px / 0.812rem| Regular (400) | 1.5 (19.5px)              |
+-------------------+-------------------+---------------+---------------+---------------------------+
```

---

## 4. Spacing Grid, Radius & Elevation Tokens

- **Spacing Grid Base:** 4px baseline grid (`4px`, `8px`, `16px`, `24px`, `32px`, `48px`, `64px`).
- **Border Radii:** `sm` (4px for badges), `md` (8px for inputs/buttons), `lg` (12px for cards), `xl` (16px for glass modals), `full` (9999px for pills/avatars).
- **Glassmorphism Backdrop Filter:** `backdrop-filter: blur(12px) saturate(180%)`.
- **Elevation Shadows:**
  - `shadow-sm`: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
  - `shadow-glass`: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`
  - `shadow-glow-indigo`: `0 0 20px 0 rgba(79, 70, 229, 0.35)`

---

*End of Document 01-Design-System.md*
