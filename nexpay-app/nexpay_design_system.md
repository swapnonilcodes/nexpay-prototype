---
name: "NexPay — Midnight Gold"
description: "A luxurious, high-contrast dark fintech design system for NexPay, pairing Midnight Black surfaces with Metallic and Champagne Gold accents for Indian UPI payments."
---

## Overview

NexPay is a next-generation digital payment application for Indian users that combines the quiet authority of private banking with the immediacy of everyday UPI transactions. Its brand personality is **Secure, Intelligent, Elegant, Effortless** ("Your Money. Your Control.").

The visual language is **Luxury Minimalism in Dark Mode**: deep Midnight Black (`#0B0D10`) and Deep Charcoal (`#15181D`) surfaces create calm focus, while Metallic Gold (`#D4AF37`) and Champagne Gold (`#F2D98D`) are reserved strictly for primary calls to action, active states, and high-value financial highlights. Gold is never overused—restraint is what makes it feel premium.

## Colors

The palette is intentionally dark-first, anchored by `#0B0D10` Midnight Black to avoid harsh pure-black halation while delivering crisp legibility for `#FFFFFF` primary text and `#A5A9B1` secondary metadata.

- **Surfaces:** `surface` (`#0B0D10`) forms the app canvas, stepping outward to `surface-container-low` (`#15181D`) for navigation bars and input wells, and `surface-container` (`#1C2027`) for primary cards.
- **Gold Accents:** `primary` (`#D4AF37`, Metallic Gold) drives primary buttons and active indicators, paired with `on-primary` (`#0B0D10`) for high contrast. `secondary` (`#F2D98D`, Champagne Gold) highlights secondary badges, subtle gradients, and balance accents.
- **Semantic Status:** `success` (`#35C98A`) and `error` (`#F05B64`) are reserved strictly for transaction outcomes, NexPay Shield security alerts, and validation states.

```yaml
colors:
  surface: "#0B0D10"
  on-surface: "#FFFFFF"
  surface-container-low: "#15181D"
  surface-container: "#1C2027"
  surface-container-high: "#252A33"
  on-surface-variant: "#A5A9B1"
  primary: "#D4AF37"
  on-primary: "#0B0D10"
  primary-container: "#241A00"
  on-primary-container: "#F2D98D"
  secondary: "#F2D98D"
  on-secondary: "#0B0D10"
  outline: "#343A46"
  outline-variant: "#232730"
  success: "#35C98A"
  on-success: "#0B0D10"
  success-container: "#0F2E22"
  on-success-container: "#35C98A"
  error: "#F05B64"
  on-error: "#0B0D10"
  error-container: "#331317"
  on-error-container: "#F05B64"
  warning: "#F2C94C"
  on-warning: "#0B0D10"
  warning-container: "#2E250B"
  on-warning-container: "#F2D98D"
```

## Typography

**Inter** serves as both the headline and body typeface for maximum clarity across ₹ currency figures, Indian contact names, and dense transaction lists. **JetBrains Mono** is used for UPI IDs, UTR reference numbers, and masked account digits. All financial amounts and timestamps use `tabular-nums` so numbers align vertically.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile screens target a **9:19.5 Android viewport (`390px` width)** using a single-column fluid grid with `16px` horizontal page margins and a strict `4px`/`8px` spacing scale. Persistent bottom navigation sits at `z-30` with `88px` bottom clearance on scrollable main content so nothing is obscured.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 28px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container`) paired with **thin `1px` borders** (`outline-variant` `#232730`, or subtle gold-tinted borders on hero balance and security cards) and **soft ambient shadows**. Avoid heavy drop shadows, neon blobs, or excessive gold fills.

## Shapes

Cards, buttons, inputs, and rectangular containers use **slightly rounded corners** (`6px`–`10px`) for a crisp, architectural look—`rounded` (`6px`) for buttons, inputs, and keypad keys, `rounded-md` (`8px`) for shortcut tiles and alerts, and `rounded-lg` (`10px`) for cards and list containers. Circular avatars and pill badges keep `rounded-full`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 10px
  xl: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, tactile, and restrained. Interactive presses and tab switches complete within `120ms`, while bottom sheets and confirmation drawers decelerate smoothly over `220ms`. Only animate `transform`, `opacity`, and color—never layout properties.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, direct, and trustworthy. Financial confirmations state exact ₹ amounts and recipient names clearly; security warnings in NexPay Shield are plain-spoken and urgent without panic.
- **Capitalisation:** Sentence case for headings, labels, and alerts; Title Case for navigation tabs and brand features ("NexPay Shield", "Scan & Pay").
- **Button and action labels:** Action-oriented verbs (`Pay ₹1,250`, `Verify & Proceed`, `Report Suspicious Activity`), never generic `Submit` or `OK`.
- **Numbers & Currency:** Always use the Indian Rupee symbol `₹` with Indian numbering commas (`₹1,48,920.50`) and `tabular-nums`. Dates use `12 Dec, 08:42 PM` format.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
