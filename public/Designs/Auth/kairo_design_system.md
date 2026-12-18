---
name: "Kairo Task Management Design System"
description: "A calm, data-focused 2026 SaaS design system built on crisp neutrals, an 8px spatial grid, thin hairline borders, and a single indigo accent."
---

## Overview

Kairo is a modern, desktop-first task management system designed for engineering and product teams who value clarity over visual noise. The interface feels calm, structured, and intentional: generous breathing room, crisp tabular data, restrained micro-elevation, and a single indigo accent (`#4F46E5`) that guides attention to primary actions without competing with status or priority indicators.

- **Brand Personality:** Calm, precise, dependable, and unhurried.
- **Target Audience:** Product, engineering, and operations teams managing daily team and personal workloads.
- **Design Style:** Minimalist 2026 SaaS — flat-first surfaces separated by 1px hairline borders, subtle ambient shadows only on floating overlays (drawers, modals, popovers), and soft-tinted semantic pills.

## Colors

The color system pairs cool neutral surfaces (`#F7F8FA` canvas, `#FFFFFF` elevated cards/tables) with high-contrast slate typography (`#111827` primary, `#6B7280` secondary) and `#E5E7EB` hairline borders. Indigo (`#4F46E5`) is the sole brand accent. Priority and status hues are strictly semantic and rendered as soft-tinted pills with paired text labels.

- **Primary Accent:** Indigo `#4F46E5` for primary actions, active navigation indicators, and focus rings.
- **Priority Semantics:** High `#DC2626`, Medium `#D97706`, Low `#2563EB`, each paired with a soft-tinted background pill.
- **Status Semantics:** To Do (neutral slate), In Progress (indigo), Done (`#16A34A`), and Overdue (red `#DC2626`).
- **Dark Mode:** Deep neutral slate (`#0B0F17` canvas, `#111827` surface, `#1F2937` borders) — never pure `#000000` — preserving calm contrast and soft-tinted semantic pills.

```yaml
colors:
  priority-high: "#DC2626"
  priority-medium: "#D97706"
  priority-low: "#2563EB"
  status-done: "#16A34A"
  light:
    background: "#F7F8FA"
    on-background: "#111827"
    surface: "#FFFFFF"
    on-surface: "#111827"
    surface-subtle: "#F3F4F6"
    on-surface-subtle: "#374151"
    on-surface-muted: "#6B7280"
    border: "#E5E7EB"
    primary: "#4F46E5"
    on-primary: "#FFFFFF"
    primary-hover: "#4338CA"
    primary-container: "#EEF2FF"
    on-primary-container: "#3730A3"
    danger: "#DC2626"
    on-danger: "#FFFFFF"
    danger-container: "#FEF2F2"
    on-danger-container: "#B91C1C"
    warning-container: "#FFFBEB"
    on-warning-container: "#B45309"
    info-container: "#EFF6FF"
    on-info-container: "#1D4ED8"
    success-container: "#F0FDF4"
    on-success-container: "#15803D"
    neutral-container: "#F3F4F6"
    on-neutral-container: "#4B5563"
  dark:
    background: "#0B0F17"
    on-background: "#F9FAFB"
    surface: "#111827"
    on-surface: "#F9FAFB"
    surface-subtle: "#1F2937"
    on-surface-subtle: "#E5E7EB"
    on-surface-muted: "#9CA3AF"
    border: "#1F2937"
    primary: "#4F46E5"
    on-primary: "#FFFFFF"
    primary-hover: "#6366F1"
    primary-container: "#1E1B4B"
    on-primary-container: "#C7D2FE"
    danger: "#DC2626"
    on-danger: "#FFFFFF"
    danger-container: "#450A0A"
    on-danger-container: "#FCA5A5"
    warning-container: "#451A03"
    on-warning-container: "#FCD34D"
    info-container: "#172554"
    on-info-container: "#93C5FD"
    success-container: "#052E16"
    on-success-container: "#86EFAC"
    neutral-container: "#1F2937"
    on-neutral-container: "#D1D5DB"
```

## Typography

**Inter** is used across all headings, UI controls, and body copy for its crisp x-height, clean geometric proportions, and native tabular figure support (`tabular-nums` on task numbers, dates, and counts). **Source Code Pro** is used sparingly for monospace task identifiers (`TSK-104`) and keyboard shortcut hints.

```yaml
typography:
  display-md:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **Desktop-First App Shell** with a fixed `240px` left sidebar (`16px` horizontal padding) and a fluid main content area (`24px`–`32px` outer padding, max-width `1360px`). All spacing adheres strictly to an **8px grid** (with a `4px` micro-step for compact badge/icon gaps). Tables use comfortable row heights (`52px`–`56px` minimum) with sticky headers (`z-10`) and crisp `1px` bottom borders.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
```

## Elevation & Depth

Kairo relies on **tonal surface separation and 1px hairline borders** (`#E5E7EB` in light mode, `#1F2937` in dark mode) rather than heavy drop shadows.
- **Base & Surface:** `#F7F8FA` canvas frames `#FFFFFF` table cards and sidebars with a 1px border and zero or ultra-subtle (`0 1px 2px rgba(17,24,39,0.03)`) shadow.
- **Floating Overlays:** Right-side drawers, confirmation modals, and date/time popovers use crisp 1px borders paired with soft, diffused ambient shadows (`0 10px 25px -5px rgba(17,24,39,0.08), 0 4px 10px -6px rgba(17,24,39,0.04)`).
- **Avoid:** Heavy gradients, glossy button highlights, thick borders (`>1px`), and harsh high-opacity shadows.

## Shapes

Corner radii are restrained and consistent within the **8px–12px** range for primary containers and controls, stepping down to `6px` for nested table actions or `9999px` for status/priority pills and avatars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, fast, and purposeful. Hover states and row expansions respond immediately (`120ms ease-out`), while drawers and modals decelerate smoothly into view (`200ms cubic-bezier(0.2, 0, 0, 1)`). Nothing bounces or loops.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, calm, and operational — no marketing fluff or exclamation marks.
- **Capitalisation:** Sentence case for table descriptions, modal body copy, and empty states; Title Case for navigation items, column headers, and primary action buttons (`+ Add Task`, `Set Reminder`, `Delete Task`).
- **Button Labels:** Action-oriented verbs (`Save Task`, `Delete Task`, `Set Reminder`, `Clear Filters`).
- **Dates & Numbers:** Short, unambiguous dates (`Dec 18, 2026` or `Dec 18 · 2:00 PM`) with `tabular-nums` alignment.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
