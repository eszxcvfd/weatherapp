# Product Overview

**Status: Draft | Derived from SPEC.md 2026-05-19**

## Executive Summary

Build a basic demo weather web app for general users. Quick weather lookup for
cities worldwide, no login required. Vietnamese/English, mobile-friendly, uses
Open-Meteo as weather provider. Initial city resolved via browser geolocation →
last selected city → Hanoi fallback. Full-stack Next.js (React + TypeScript).

## Target Users

- General users, no login/onboarding.
- Mobile-first readers who need quick weather dashboards.
- Vietnamese and English speakers.

## MVP Scope

- **Web only**, no login.
- City resolution: geolocation → last selected → Hanoi fallback.
- Autocomplete after 3 typed characters, prioritizes city-name matches, ties
  broken by country name alphabetically.
- Languages: Vietnamese + English with manual switcher.
- Dashboard sections: Location Header, Current Weather Hero, Key Metrics Grid,
  Hourly Cards, Daily Forecast, Optional AQI Card.
- Cards and lists only (no advanced charts).
- Weather fields: current (15 fields), hourly (14 fields), daily (13 fields),
  AQI (7+ fields).

## Out of Scope

No native apps, accounts, social features, personalized recommendations, weather
alerts, radar/maps, advanced charts, multi-provider aggregation, or blocking AQI
dependency.

## Core Product Flows

1. **First load**: geolocation prompt → permission flow → fallback chain
   (last city → Hanoi).
2. **City search**: ≥3 chars → autocomplete → disambiguation → selection →
   persistent last-city in localStorage.
3. **Language switching**: browser language detection (vi/en) → manual toggle →
   localStorage.
4. **Forecast failure with cache**: cached data displayed with stale notice when
   live fetch fails; 10-15 minute cache window.

## Architecture

- Next.js App Router, React, TypeScript.
- Single full-stack app: frontend and backend in same application.
- Open-Meteo as the only upstream weather provider.
- Backend routes normalize provider data into app-facing types.
- AQI stays optional, non-blocking, and independently loaded.
- Stale weather fallback is client-side only (`AppShell.tsx`).

## Delivery Phases

| Phase | Focus |
| --- | --- |
| 1: Foundation | Finalize spec, Next.js scaffold, types, mappers, storage keys |
| 2: Core weather | City resolution, forecast + normalization, Location Header, Current Hero, Metrics Grid, Daily Forecast |
| 3: Search + hourly + i18n | Geocoding search, autocomplete, Hourly Cards, language detection + switcher |
| 4: AQI + resilience + polish | Optional AQI, unavailable states, stale cache fallback, test coverage, performance tuning |

## Definition of Done

- Next.js full-stack app runs in browser without login.
- First load resolves city via geolocation, saved city, or Hanoi fallback.
- Geolocation denial shows a small notice.
- Worldwide city search with autocomplete from 3 characters.
- `lastSelectedCity`, language, and last successful weather payload persisted in
  browser storage.
- 10-15 minute short cache strategy.
- Forecast failure with cached weather shows stale notice.
- All dashboard sections render with agreed field sets.
- Vietnamese and English support with manual language switcher.
- Mobile-friendly and desktop-usable.
- AQI never blocks the dashboard; unavailable state shown when missing.
