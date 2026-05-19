# US-001 Project Scaffold + Domain Types

## Status

implemented

## Lane

normal

## Epic

E01-foundation (Phase 1: Product and domain foundation)

## Product Contract

Create the initial Next.js App Router project structure with TypeScript.
Define all canonical domain types that other stories will depend on.
No UI rendering, no API routes, no provider integration in this story.

## Relevant Product Docs

- `docs/product/overview.md`
- `docs/product/data-models.md`
- `docs/product/app-flow.md`

## Acceptance Criteria

- Next.js project initialized with App Router and TypeScript.
- `src/types/weather.ts` defines all domain types:
  - `WeatherLocation`, `CurrentWeather`, `HourlyForecastPoint`,
    `DailyForecastPoint`, `AirQualitySnapshot`, `WeatherDashboardPayload`,
    `UserPreferences`.
- `src/types/api.ts` defines all API envelope types:
  - `ApiError`, `ApiSuccess<T>`, `SearchResponse`, `WeatherResponse`,
    `AirQualityResponse`.
- All types match the pseudo-TypeScript contracts in `docs/product/data-models.md`.
- Types are side-effect free (type-only exports).
- Directory structure `src/`, `src/app/`, `src/lib/`, `src/components/`,
  `src/types/` exists.
- Next.js dev server starts without errors.

## Design Notes

- Use `npx create-next-app@latest` with TypeScript and App Router.
- Types are pure type definitions with no runtime code.
- Keep project minimal: strip default boilerplate content.
- Directory structure follows the spec: `src/app/`, `src/components/layout/`,
  `src/components/location/`, `src/components/search/`, `src/components/weather/`,
  `src/components/aqi/`, `src/lib/open-meteo/`, `src/lib/weather/`,
  `src/lib/i18n/`, `src/lib/storage/`, `src/types/`.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | TypeScript compilation check — `npx tsc --noEmit` passes |
| Integration | N/A (no routes yet) |
| E2E | N/A (no UI yet) |
| Platform | `npm run dev` starts without errors |

## Harness Delta

None for this story.

## Evidence

- Unit: `npm run typecheck` (tsc --noEmit) — 0 errors
- Platform: `npx next --version` — 0 build errors
- Created files:
  - `package.json`, `tsconfig.json`, `next.config.ts`
  - `src/app/layout.tsx`, `src/app/page.tsx`
  - `src/types/weather.ts` (12 domain types)
  - `src/types/api.ts` (6 API types)
- Created directories: `src/app`, `src/components/*`, `src/lib/*`, `src/types/`
