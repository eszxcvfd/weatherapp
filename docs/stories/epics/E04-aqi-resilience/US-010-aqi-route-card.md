# US-010 AQI Route + AQI Card

## Status

  implemented

## Lane

normal

## Epic

E04-aqi-resilience (Phase 4: AQI + resilience + polish)

## Product Contract

Implement the `/api/air-quality` route handler that validates query params, calls the Open-Meteo AQI helper, and returns normalized `AirQualityResponse` or `ApiError`. Build the `AqiCard` component as a non-blocking card that renders AQI summary and pollutant values. Wire AQI fetch into AppShell after the main dashboard renders.

## Relevant Product Docs

- `docs/product/routes.md` — `/api/air-quality` route contract, state matrix, rules
- `docs/product/data-models.md` — `AirQualitySnapshot`, AQI label scale
- `docs/product/app-flow.md` — File responsibility matrix, AppShell orchestration flow (AQI fetch is independent)
- `docs/product/ui-sections.md` — Optional AQI Card

## Acceptance Criteria

- [ ] `src/app/api/air-quality/route.ts` validates `lat` (number, -90 to 90), `lon` (number, -180 to 180), and `timezone` (non-empty). Returns `VALIDATION_ERROR` for missing/invalid params.
- [ ] On valid params, calls `src/lib/open-meteo/air-quality.ts` → `mapAirQualityResponse` → returns `AirQualityResponse` with payload or null.
- [ ] On upstream failure, returns `UPSTREAM_ERROR` with appropriate message.
- [ ] `src/components/aqi/AqiCard.tsx` renders AQI value + label, PM2.5, PM10, NO2, O3 from `AirQualitySnapshot` props.
- [ ] AqiCard shows delayed-load placeholder while AQI is being fetched (non-blocking).
- [ ] AqiCard shows unavailable message when data is null or has `unavailableReason`.
- [ ] AqiCard is render-only: receives data as props, no fetching.
- [ ] AqiCard shows isolated error state (does not affect main dashboard).
- [ ] `src/components/layout/AppShell.tsx` fetches `/api/air-quality` independently after main weather dashboard renders.
- [ ] All existing tests pass. `npm run typecheck` passes.

## Design Notes

- Commands: `GET /api/air-quality?lat=&lon=&timezone=` — live data only. No stale fallback for AQI in MVP.
- Queries: `fetchAirQuality(lat, lon, timezone)` already exists in `src/lib/open-meteo/air-quality.ts`. `mapAirQualityResponse` already exists in `src/lib/open-meteo/mappers.ts`.
- API: Route uses existing helpers. Validation copies pattern from `/api/weather/route.ts`.
- Domain rules:
  - AQI must NOT block the main dashboard. Fetch starts after weather renders.
  - When upstream AQI is unavailable, prefer `data: null` over hard error.
  - AQI card is visually secondary; avoid pushing core weather below the fold.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/app/api/air-quality/route.ts` | CREATE | Route handler. Validates params, calls AQI helpers, returns `AirQualityResponse` or `ApiError`. |
| `src/components/aqi/AqiCard.tsx` | CREATE | Render-only AQI summary card. Shows value, label, pollutants, unavailable state. |
| `src/components/layout/AppShell.tsx` | MODIFY | Wire independent AQI fetch after weather dashboard renders. |
| `src/components/weather/WeatherDashboard.tsx` | MODIFY | Render AqiCard alongside existing weather sections. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/aqi/AqiCard.test.tsx` | CREATE | Render tests: loading placeholder, live AQI data, unavailable state, error state. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | AqiCard render tests: loading, live data, unavailable, error. Route param validation: missing/invalid params → `VALIDATION_ERROR`. |
| Integration | `/api/air-quality` with valid Hanoi coords returns `AirQualityResponse` or `{ data: null }`. Invalid coords returns `VALIDATION_ERROR` or `UPSTREAM_ERROR`. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

  `npm run typecheck` passes. `npm test` 210/210 pass (6 new AqiCard tests). Route handler created at `src/app/api/air-quality/route.ts`. AqiCard created at `src/components/aqi/AqiCard.tsx`. AppShell wired independent AQI fetch after weather renders.
