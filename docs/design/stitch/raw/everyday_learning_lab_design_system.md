---
name: "Everyday Learning Lab — Scientific Learning Workspace"
description: "Bilingual (Vietnamese/English) scientific learning design system pairing deep navy and electric blue brand anchors with semantic subject accents, clean tonal surfaces, and accessible typography."
---

## Overview

Everyday Learning Lab is a bilingual interactive science-learning platform built around the five-stage learning philosophy: **Discover → Learn → Experiment → Apply → Reflect**. The design system establishes a **Scientific Learning Workspace**—combining the clarity of Khan Academy, the encouraging feedback of Duolingo, the interactive rigor of PhET, the information density of Ptable, and the polish of modern SaaS tools.

The interface is designed for students aged 10–18, university learners, self-directed adults, parents, and teachers. It feels scientifically credible, approachable, and structured—never childish, cluttered, or reliant on decorative glassmorphism.

## Colors

The color system anchors the platform in **Deep Navy** (`#142B49`) and **Primary Blue** (`#2563EB`) over crisp neutral surfaces (`#F8FAFC` background, `#FFFFFF` surface) with high-contrast slate typography (`#0F172A` main text, `#64748B` secondary text).

Subject colors—**Chemistry Teal** (`#0D9488`), **Physics Violet** (`#7C3AED`), **Biology Green** (`#16A34A`), and **Mathematics Amber** (`#D97706`)—act strictly as secondary semantic accents for subject tags, progress indicators, and laboratory context, never replacing the core brand palette. Both light and dark themes maintain WCAG 2.2 AA contrast (4.5:1 minimum for text, 3:1 for UI components).

```yaml
colors:
  brand-navy: "#142B49"
  brand-blue: "#2563EB"
  chemistry: "#0D9488"
  chemistry-text: "#0F766E"
  chemistry-container: "#CCFBF1"
  on-chemistry-container: "#115E59"
  physics: "#7C3AED"
  physics-text: "#6D28D9"
  physics-container: "#EDE9FE"
  on-physics-container: "#4C1D95"
  biology: "#16A34A"
  biology-text: "#15803D"
  biology-container: "#DCFCE7"
  on-biology-container: "#14532D"
  mathematics: "#D97706"
  mathematics-text: "#B45309"
  mathematics-container: "#FEF3C7"
  on-mathematics-container: "#78350F"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#142B49"
    on-primary: "#FFFFFF"
    primary-container: "#EBF1FF"
    on-primary-container: "#142B49"
    secondary: "#2563EB"
    on-secondary: "#FFFFFF"
    secondary-container: "#DBEAFE"
    on-secondary-container: "#1E3A8A"
    tertiary: "#0F766E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#CCFBF1"
    on-tertiary-container: "#115E59"
    error: "#B91C1C"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#7F1D1D"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    on-surface: "#0F172A"
    on-surface-variant: "#64748B"
    outline: "#94A3B8"
    outline-variant: "#E2E8F0"
  dark:
    primary: "#B2C8ED"
    on-primary: "#0B1C30"
    primary-container: "#142B49"
    on-primary-container: "#EBF1FF"
    secondary: "#60A5FA"
    on-secondary: "#0F172A"
    secondary-container: "#1E3A8A"
    on-secondary-container: "#DBEAFE"
    tertiary: "#5EEAD4"
    on-tertiary: "#042F2E"
    tertiary-container: "#115E59"
    on-tertiary-container: "#CCFBF1"
    error: "#FCA5A5"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
    background: "#0B1220"
    on-background: "#F1F5F9"
    surface: "#111A2E"
    surface-container-lowest: "#080E1A"
    surface-container-low: "#111A2E"
    surface-container: "#182338"
    surface-container-high: "#22304A"
    on-surface: "#F1F5F9"
    on-surface-variant: "#94A3B8"
    outline: "#64748B"
    outline-variant: "#26354F"
```

## Typography

Typography pairs **Source Sans 3** for clear, approachable Vietnamese-compatible headings with **Inter** for highly legible body copy and UI labels, and **JetBrains Mono** for atomic numbers, chemical formulas, simulation parameters, and tabular metrics. All numeric readouts use `tabular-nums` so values align cleanly across simulation runs and periodic tables.

```yaml
typography:
  display-lg:
    fontFamily: "Source Sans 3"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Source Sans 3"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Source Sans 3"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Source Sans 3"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Source Sans 3"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Source Sans 3"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The workspace uses a **4px/8px spacing rhythm** across a responsive shell:
- **Desktop (`1280px` / `1440px`)**: Collapsible left navigation sidebar (`256px` expanded, `72px` collapsed) grouped into *Discover*, *Learn*, *Scientific Tools*, *Reference*, *Personal*, and *Administration*, paired with a sticky top header (`64px`) and fluid main workspace (`max-w-7xl`).
- **Tablet (`768px`)**: Collapsed rail or slide-over drawer with 2-column content grids.
- **Mobile (`360px` / `390px`)**: Compact top bar (`56px`), single-column stacked content with `16px` horizontal padding, and a fixed bottom navigation bar (`64px` + safe area) for primary learner actions (*Khám phá*, *Học tập*, *Thí nghiệm*, *Thử thách*) plus a drawer for secondary routes. All touch targets meet `44×44px` minimum.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`background` → `surface-container-low` → `surface`) and crisp **1px `outline-variant` borders** rather than heavy drop shadows or frosted glassmorphism. Interactive cards and floating dialogs use subtle, diffused elevation only when hovering or overlaying content.

## Shapes

Corners are friendly yet disciplined: `8px` default for buttons and inputs, `12px` for standard learning cards and simulation panels, `16px` for hero containers and modals, and `9999px` pill badges for subject tags and status chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is purposeful, restrained, and respects `prefers-reduced-motion`. Interactive state transitions complete in `120ms`, panel and drawer transitions in `240ms`, and only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Default Language:** Vietnamese with accurate scientific terminology and full diacritics (*Khám phá*, *Bài học*, *Phòng thí nghiệm hóa học*, *Bảng tuần hoàn*, *Mô phỏng*, *Thử thách thực tế*, *Kết quả thí nghiệm*, *Giải thích khoa học*, *Giới hạn mô hình*, *Nguồn tham khảo*). English is supported seamlessly via the header language switcher.
- **Scientific Integrity:** Distinguish chemical elements (`/chemistry/periodic-table`) from laboratory substances (`/elements`). Never invent unverified scientific values; label illustrative 3D models and rule-based lab outcomes clearly.
- **Action Labels:** Use clear verb phrases (*Khám phá khoa học*, *Bắt đầu thí nghiệm*, *Chạy mô phỏng*, *Lưu kết quả*) rather than generic labels.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
