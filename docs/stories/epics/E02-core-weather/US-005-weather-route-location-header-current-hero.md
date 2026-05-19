# US-005 Weather Route + Location Header + Current Hero

## Status

implemented

## Lane

normal

## Epic

E02-core-weather (Phase 2: Core weather)

## Product Contract

Implement the `/api/weather` route handler that validates query params, calls the Open-Meteo forecast helper, and returns a normalized `WeatherResponse` or `ApiError`. Build the formatting and icon helpers that convert normalized data into display-ready values. Create the WeatherDashboard render-only container and the CurrentWeatherHero component. The LocationHeader component already exists from US-004 and receives location context + status notices as props.

## Relevant Product Docs

- `docs/product/overview.md` — Executive summary, MVP scope, core flows
- `docs/product/app-flow.md` — File responsibility matrix, import & ownership rules, AppShell orchestration flow
- `docs/product/routes.md` — `/api/weather` route contract, response envelopes, state matrix
- `docs/product/data-models.md` — `CurrentWeather`, `WeatherDashboardPayload`, formatting rules, icon mapping contract, weather condition labels
- `docs/product/ui-sections.md` — Location Header, Current Weather Hero dashboard states, state rules matrix

## Acceptance Criteria

- [ ] `src/app/api/weather/route.ts` validates `lat` (number, -90 to 90), `lon` (number, -180 to 180), and `timezone` (non-empty canonical string). Returns `VALIDATION_ERROR` for missing/invalid params.
- [ ] On valid params, the route calls `src/lib/open-meteo/forecast.ts` helpers and returns normalized `WeatherResponse` with `source: "live"` in meta.
- [ ] On upstream failure, the route returns `UPSTREAM_ERROR` with appropriate message.
- [ ] The route returns live data only; never reads browser cache or returns stale fallback.
- [ ] `src/lib/weather/icons.ts` exports `getIconKey(weatherCode: number | string, isDay?: boolean): string` and `getConditionLabel(weatherCode: number | string, locale: "vi" | "en"): string` using the mapping contract in `docs/product/data-models.md`.
- [ ] `src/lib/weather/icons.ts` uses day/night variants when `isDay` is available and the condition supports them (clear, mostly-clear, partly-cloudy).
- [ ] `src/lib/weather/formatting.ts` exports helpers: `formatTemperature(celsius: number): string` → `"31°C"`, `formatWind(kph: number, degrees: number): string` → `"15 km/h NE"`, `formatPressure(hpa: number): string` → `"1007 hPa"`, `formatPercentage(value: number): string` → `"68%"`, `formatPrecipitation(mm: number): string` with up to 1 decimal, `formatVisibility(meters: number | null): string`, `formatUvIndex(value: number | null): string`, `windDirectionToCompass(deg: number): "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW"`, `formatDate(isoString: string, timezone: string, locale: "vi" | "en"): string`.
- [ ] Never display raw `null`, `undefined`, or placeholder schema terms in formatted output.
- [ ] `src/components/weather/WeatherDashboard.tsx` is a render-only container. Receives `weather: WeatherDashboardPayload`, `isLoading: boolean`, `isStale: boolean`, `hasError: boolean` as props from AppShell. Must NOT fetch, read storage, or call provider helpers.
- [ ] `src/components/weather/CurrentWeatherHero.tsx` renders primary current-weather from normalized props: weather icon, temperature (°C), condition label, feels like (°C), day/night indicator.
- [ ] `CurrentWeatherHero` shows a loading skeleton (icon + temp placeholder) when `isLoading` is true.
- [ ] `CurrentWeatherHero` shows an unavailable message when weather data is missing and not loading.
- [ ] `LocationHeader` (created in US-004) renders the resolved city name, `fetchedAt` refresh info, and a stale notice when `isStale` is true.
- [ ] `LocationHeader` shows a permission-denied notice when geolocation was denied (from US-004).
- [ ] All existing tests pass; no regression in E01 or US-004 code.
- [ ] `npm run typecheck` passes.

## Design Notes

- Commands: `GET /api/weather?lat=&lon=&timezone=` — live data only, no cache reads.
- Queries: `formatTemperature`, `formatWind`, `formatPressure`, `formatPercentage`, `formatPrecipitation`, `formatVisibility`, `formatUvIndex`, `windDirectionToCompass`, `formatDate`, `formatTime` — pure formatting functions, testable without browser.
- API: `/api/weather` route uses `src/lib/open-meteo/forecast.ts` internally. Response follows `WeatherResponse` envelope from `docs/product/routes.md`.
- Domain rules:
  - Display temperature in °C, rounded to whole number.
  - Wind direction converted to compass label (primary), degree value secondary.
  - Compass labels: N, NE, E, SE, S, SW, W, NW (16-point if needed, 8-point minimum).
  - Pressure in hPa, rounded to whole number.
  - Humidity/cloud cover as integer percentage.
  - Precipitation in mm, up to 1 decimal.
  - Visibility in km, up to 1 decimal.
  - UV Index numeric, up to 1 decimal.
  - Date format compact weekday-first: `"Tue, 19 May"` (EN), natural Vietnamese reading order.
  - Time uses resolved location timezone. Vietnamese: 24h. English: pick one pattern, stay consistent.
  - Icon mapping uses day/night variants only when `isDay` is available and condition supports them.
  - Same weather code must produce same normalized condition across all routes and UI sections.
- UI surfaces:
  - `WeatherDashboard` delegates to `LocationHeader`, `CurrentWeatherHero`, `KeyMetricsGrid`, `DailyForecastList` (US-006) and is the single render container for AppShell.
  - `CurrentWeatherHero` shows: large weather icon, temperature, condition label, feels like.
  - `LocationHeader` already exists — verify it accepts and renders `WeatherLocation`, `fetchedAt`, `isStale`, `permissionDenied` flags.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/app/api/weather/route.ts` | CREATE | Route handler. Validates params, calls forecast helper, returns `WeatherResponse` or `ApiError`. |
| `src/lib/weather/icons.ts` | CREATE | Pure mapping functions: `getIconKey`, `getConditionLabel`. |
| `src/lib/weather/formatting.ts` | CREATE | Pure formatting helpers for all display values. |
| `src/components/weather/WeatherDashboard.tsx` | CREATE | Render-only container, composes all weather sections. |
| `src/components/weather/CurrentWeatherHero.tsx` | CREATE | Render-only current weather hero, loading skeleton, unavailable state. |
| `src/components/location/LocationHeader.tsx` | VERIFY | Already exists from US-004; verify props interface includes `fetchedAt` and `isStale`. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/lib/weather/icons.test.ts` | CREATE | Unit tests for icon and label mapping (20+ tests). |
| `src/lib/weather/formatting.test.ts` | CREATE | Unit tests for all formatting helpers (30+ tests). |
| `src/components/weather/CurrentWeatherHero.test.tsx` | CREATE | Render tests for hero skeleton, live data, and unavailable states. |
| `src/components/location/LocationHeader.test.tsx` | CREATE | Render tests for stale notice and permission-denied flag. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Icon mapping tests: all 15 weather code ranges produce correct iconKey + label. Day/night variants correct. Formatting tests: temperature, wind, pressure, percentage, precipitation, visibility, UV index, compass direction, date, time. CurrentWeatherHero render tests: loading, live, unavailable. LocationHeader stale/permission tests. |
| Integration | `/api/weather` returns live `WeatherResponse` with valid Hanoi coordinates. Returns `VALIDATION_ERROR` for missing params. Returns `UPSTREAM_ERROR` for invalid lat/lon. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

- `npm run typecheck` passes: 0 errors
- `npm test` passes: 162 tests across 10 files (US-005 contributes: 29 icons, 27 formatting, 5 CurrentWeatherHero, 5 LocationHeader)
- Files created: `src/app/api/weather/route.ts`, `src/lib/weather/icons.ts`, `src/lib/weather/formatting.ts`, `src/components/weather/WeatherDashboard.tsx`, `src/components/weather/CurrentWeatherHero.tsx`
- Files modified: `src/components/location/LocationHeader.tsx` (added `fetchedAt`, `isStale`, `locale` props), `src/components/layout/AppShell.tsx` (wired weather fetching + dashboard), `vitest.config.ts` (added .tsx support)
