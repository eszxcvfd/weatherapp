# Weather Dashboard

A browser-based weather dashboard with city search, current conditions,
7-day forecast, hourly breakdown, and air quality index.

Built with Next.js (App Router), React, TypeScript, and plain CSS styles using
OKLCH colors. All data comes from Open-Meteo free APIs and OpenStreetMap
Nominatim.

## Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 + TypeScript
- **Styling**: Inline styles with OKLCH
- **Data**: Open-Meteo (forecast, geocoding, air quality), Nominatim (reverse geocode)
- **i18n**: Vietnamese / English, persisted to localStorage
- **Test**: Vitest + React Testing Library

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm test           # vitest
```

On first load the browser prompts for geolocation. Grant permission to get
weather for your current city, or search any location in the search bar.

## Features

| Epic | Stories | Status |
|------|---------|--------|
| E01 - Scaffold | US-001, US-002, US-003 | Done |
| E02 - Location & Layout | US-004, US-005 | Done |
| E03 - Weather Display | US-006 through US-009 | Done |
| E04 - Air Quality | US-010 through US-012 | Done |
| E05 - UI Redesign | US-013 through US-018 | Planned |

- Current weather (temperature, humidity, wind, pressure, cloud cover)
- Hourly forecast (48h)
- Daily forecast (7 days)
- Air Quality Index (US AQI, PM2.5, PM10, NO₂, O₃)
- City search with debounced input
- Geolocation-based city resolution with Nominatim reverse geocoding
- Vietnamese / English language toggle
- Stale-data fallback from localStorage cache

## Architecture

```
src/
  app/           Next.js App Router pages and API routes
  components/    React components (dashboard, search, location, AQI, i18n)
  lib/           Business logic (Open-Meteo client, location resolution, storage, i18n)
  types/         Shared TypeScript types
```

### Routes

| Route | Description |
|-------|-------------|
| `GET /api/weather?lat=&lon=&timezone=` | Weather forecast |
| `GET /api/search?q=` | City geocoding |
| `GET /api/air-quality?lat=&lon=&timezone=` | Air quality index |

### Data Sources

- Forecast: `api.open-meteo.com/v1/forecast`
- Geocoding: `geocoding-api.open-meteo.com/v1/search`
- Air Quality: `air-quality-api.open-meteo.com/v1/air-quality`
- Reverse Geocode: `nominatim.openstreetmap.org/reverse`

## Harness

This project uses the [Harness v0](https://github.com/hoangnb24/harness-experimental)
agent operating model. See `AGENTS.md` and `docs/HARNESS.md` for the
human-agent collaboration contract.

- `docs/product/` — living product contract
- `docs/stories/` — story packets and backlog
- `docs/TEST_MATRIX.md` — validation proof matrix
- `docs/decisions/` — architecture decision records
- `docs/ARCHITECTURE.md` — architecture and boundary rules
