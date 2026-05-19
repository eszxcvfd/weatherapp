# US-002 Open-Meteo Client, Helpers & Mappers

## Status

implemented

## Lane

normal

## Epic

E01-foundation (Phase 1: Product and domain foundation)

## Product Contract

Implement the Open-Meteo provider layer. This includes a low-level HTTP
client for upstream calls, three request builders (geocoding, forecast,
air-quality), and a single normalization mapper that translates raw
Open-Meteo responses into canonical app types. No route handlers or UI
components are in scope for this story.

## Relevant Product Docs

- `docs/product/overview.md`
- `docs/product/routes.md`
- `docs/product/data-models.md`
- `docs/product/app-flow.md` (import rules)

## Acceptance Criteria

- `src/lib/open-meteo/client.ts` provides a shared HTTP fetch wrapper with
  base URL, query params, error handling, and JSON response parsing.
- `src/lib/open-meteo/geocoding.ts` builds and executes geocoding search
  requests against `https://geocoding-api.open-meteo.com/v1/search`.
- `src/lib/open-meteo/forecast.ts` builds and executes forecast requests
  against `https://api.open-meteo.com/v1/forecast` with current, hourly,
  and daily parameter lists.
- `src/lib/open-meteo/air-quality.ts` builds and executes AQI requests
  against `https://air-quality-api.open-meteo.com/v1/air-quality`.
- `src/lib/open-meteo/mappers.ts` is the single normalization point:
  - Maps raw geocoding results → `WeatherLocation[]`.
  - Maps raw forecast payload → `WeatherDashboardPayload` (minus AQI).
  - Maps raw AQI payload → `AirQualitySnapshot | null`.
- `mappers.ts` also maps weather codes → normalized conditions, icon keys,
  and labels per the mapping contract in `docs/product/data-models.md`.
- Imports follow the ownership rules: provider layer must not import
  React components or `src/lib/storage/*`.

## Design Notes

- Open-Meteo endpoints:
  - Geocoding: `GET /v1/search?name={query}&count=10&language=en&format=json`
  - Forecast: `GET /v1/forecast?latitude={lat}&longitude={lon}&current={...}&hourly={...}&daily={...}&timezone={tz}&forecast_days=16`
  - Air Quality: `GET /v1/air-quality?latitude={lat}&longitude={lon}&current={...}&timezone={tz}&domains=cams_europe,cams_global`
- Current fields requested from forecast: `temperature_2m`, `relative_humidity_2m`,
  `apparent_temperature`, `is_day`, `precipitation`, `weather_code`, `cloud_cover`,
  `pressure_msl`, `wind_speed_10m`, `wind_direction_10m`, `wind_gusts_10m`.
- Hourly fields: `temperature_2m`, `apparent_temperature`, `relative_humidity_2m`,
  `precipitation_probability`, `precipitation`, `weather_code`, `cloud_cover`,
  `visibility`, `wind_speed_10m`, `wind_direction_10m`, `uv_index`, `pressure_msl`.
- Daily fields: `weather_code`, `temperature_2m_min`, `temperature_2m_max`,
  `sunrise`, `sunset`, `uv_index_max`, `precipitation_sum`,
  `precipitation_probability_max`, `wind_speed_10m_max`, `wind_gusts_10m_max`,
  `wind_direction_10m_dominant`.
- AQI current fields: `us_aqi`, `pm2_5`, `pm10`, `nitrogen_dioxide`, `ozone`,
  `sulphur_dioxide`, `carbon_monoxide`.
- Weather code mapping contract: 15 code ranges → normalized conditions per
  `docs/product/data-models.md`.
- AQI label mapping: 6 numeric ranges → `Good` thru `Hazardous`.
- No caching in the provider layer — routes handle cache decisions.
- `mappers.ts` is the ONLY file that translates raw Open-Meteo shapes to
  `src/types/weather.ts` shapes.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | `npm run typecheck` passes; mapper unit tests for weather code → icon/label mapping |
| Integration | N/A (no routes in this story) |
| E2E | N/A |
| Platform | N/A |

## Harness Delta

None.

## Evidence

- Unit: `npm run typecheck` (tsc --noEmit) — 0 errors
- Unit: `npm test` (vitest run) — 25/25 mapper tests pass
- Created files:
  - `src/lib/open-meteo/client.ts` — shared HTTP fetch wrapper
  - `src/lib/open-meteo/geocoding.ts` — geocoding search request builder
  - `src/lib/open-meteo/forecast.ts` — forecast request builder
  - `src/lib/open-meteo/air-quality.ts` — AQI request builder
  - `src/lib/open-meteo/mappers.ts` — single normalization point (weather codes, AQI labels, type mappers)
  - `src/lib/open-meteo/mappers.test.ts` — 25 unit tests for mapWeatherCode and mapAQIValue
  - `vitest.config.ts` — vitest config with `@/` path alias
