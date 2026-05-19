# Product

## Register

product

## Users

General users who need a quick, reliable weather lookup for cities worldwide. These are often mobile-first readers who value speed and clarity over deep analytical tools. The audience is international, with primary support for Vietnamese and English speakers. No login or onboarding is required, emphasizing immediate utility.

## Product Purpose

The weather app exists to provide high-clarity weather data (current, hourly, daily) and optional AQI information with zero friction. It prioritizes city resolution via geolocation and provides a robust fallback chain (last selected city → Hanoi). The goal is to be the "quickest path to weather" for the target regions.

## Brand Personality

- **Practical**: Focuses on utility and data accuracy.
- **Clear**: Information is organized logically and is easy to scan.
- **Trustworthy**: Reliable fallback mechanisms (stale cache notices) ensure users always have some information.
- **Helpful**: Contextual notices (geolocation status, update times) guide the user.

## Anti-references

- **The SaaS Cliché**: Avoid the "hero-metric" template with oversized numbers and useless decorative gradients.
- **Complexity Slop**: No advanced charts, radar maps, or social sharing features that clutter the mobile view.
- **Notification Noise**: No intrusive alerts or "personalized recommendations."
- **Login Walls**: No forced accounts or onboarding flows.

## Design Principles

- **Data First**: Design must always serve the weather data. Visual elements should never obscure or distract from the core metrics.
- **High Scanability**: Use hierarchy (scale and weight contrast) to make the current temperature and conditions the immediate focus.
- **Resilient Utility**: Always show something useful. If a live fetch fails, provide cached data with a clear explanation.
- **Mobile-Native Rhythm**: Space elements for touch and vertical/horizontal scrolling as appropriate for the device, avoiding monotony.

## Accessibility & Inclusion

- **WCAG 2.1 Level AA**: Aim for high contrast and clear focus states.
- **Multilingual First**: Respect Vietnamese and English character sets and line heights.
- **Aria-Aware**: Use appropriate roles and labels for weather icons and loading states to ensure screen reader compatibility.
