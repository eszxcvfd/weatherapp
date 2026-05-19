---
name: Weather App
description: A high-clarity, mobile-first weather dashboard for general users.
stitchProjectId: "16306677796199978707"
colors:
  primary: "oklch(0.6 0.15 250)"
  neutrals:
    background: "oklch(0.98 0.005 250)"
    text: "oklch(0.2 0.01 250)"
    border: "oklch(0.9 0.01 250)"
---

# Design System: Weather App

## 1. Overview

**Creative North Star: "A Clear Sky"**

This system is built on the philosophy of clarity and utility. It rejects the "SaaS slop" of decorative gradients and complex charts in favor of a clean, typographic-first approach where data is the hero. The design is mobile-first, utilizing horizontal scrolling for hourly cards and vertical stacking for daily forecasts to maximize screen real estate on small devices.

**Key Characteristics:**
- **Restrained Color Strategy**: High-contrast neutrals with a single functional accent color.
- **Typographic Hierarchy**: Large, clear weather metrics with secondary labels.
- **Informative Resilience**: Visual indicators for stale data and loading states.
- **Component Consistency**: Flat surfaces with subtle borders to define boundaries.

## 2. Colors

The palette is designed to evoke the feeling of a bright, clear day, using tinted neutrals to avoid the clinical feel of pure black and white.

### Primary
- **Clear Sky Blue** (oklch(0.6 0.15 250)): Used for primary actions, focus states, and key weather condition highlights.

### Neutral
- **Paper White** (oklch(0.98 0.005 250)): Primary application background.
- **Deep Slate** (oklch(0.2 0.01 250)): Main body text and headlines.
- **Cool Gray** (oklch(0.9 0.01 250)): Borders, dividers, and disabled states.

### Named Rules
**The 10% Accent Rule.** The primary blue accent is used on ≤10% of any given screen. Its rarity ensures it draws the eye to critical information or actions.

## 3. Typography

**Body Font:** Inter, system sans-serif
**Mono Font:** JetBrains Mono, system monospace (for coordinates/status)

**Character:** Clean, functional, and highly readable across different screen sizes and languages (vi/en).

### Hierarchy
- **Display** (700, 3rem, 1.1): Current temperature on the hero section.
- **Headline** (600, 1.5rem, 1.2): Section headings (Hourly, Daily, AQI).
- **Body** (400, 1rem, 1.5): Standard data points and descriptions. Max length 65ch.
- **Label** (500, 0.875rem, 1.2, uppercase): Supporting metric labels (Humidity, Wind, etc.).

## 4. Elevation

The system uses **Tonal Layering** rather than shadows to convey depth. Surfaces are flat by default, with depth expressed through background color shifts or subtle borders.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. No decorative shadows are used; elevation is only implied through layout hierarchy.

## 5. Components

### Buttons / Toggles
- **Shape**: Subtle rounding (4px)
- **Primary**: Sky Blue background with Paper White text.
- **Secondary**: Cool Gray border with Deep Slate text.

### Cards / Containers
- **Corner Style**: Rounded (8px)
- **Background**: White or light gray tints.
- **Border**: 1px Cool Gray.
- **Internal Padding**: 16px (mobile) / 24px (desktop).

### Inputs / Search
- **Style**: 1px Cool Gray stroke, Paper White background.
- **Focus**: 2px Sky Blue border.

## 6. Do's and Don'ts

### Do:
- **Do** use OKLCH for all color definitions.
- **Do** prioritize the current temperature as the largest element on the screen.
- **Do** show a clear notice when data is stale.

### Don't:
- **Don't** use pure #000 or #fff.
- **Don't** use gradients behind text.
- **Don't** use "side-stripe borders" on cards.
- **Don't** use hero-metric templates with decorative stats.
