# US-008 Hourly Forecast Cards

## Status

completed

## Lane

normal

## Epic

E03-search-hourly-i18n (Phase 3: Search + hourly + i18n)

## Product Contract

Implement `HourlyForecastCards` as a render-only leaf component that receives `HourlyForecastPoint[]` and state flags from WeatherDashboard. Render horizontally scrollable cards showing near-term forecast: time, weather icon, temperature, feels like, precipitation probability/amount, humidity, wind, UV index. Use existing formatting and icon helpers. Handle loading, success, stale, empty, and error states per the UI sections contract.

## Relevant Product Docs

- `docs/product/ui-sections.md` — Hourly Forecast Cards: purpose, data, fields, mobile-first layout, state rules matrix
- `docs/product/data-models.md` — `HourlyForecastPoint` fields (time, temperatureC, feelsLikeC, humidityPct, precipitationProbabilityPct, precipitationMm, weatherCode, iconKey, cloudCoverPct, windSpeedKph, windDirectionDeg, uvIndex), formatting rules, icon mapping contract
- `docs/product/app-flow.md` — File responsibility matrix: `HourlyForecastCards` is a render-only leaf component, WeatherDashboard composes it
- `docs/product/routes.md` — `/api/weather` response includes `hourly: HourlyForecastPoint[]`

## Acceptance Criteria

- [ ] `src/components/weather/HourlyForecastCards.tsx` renders hourly forecast cards from `HourlyForecastPoint[]` props in chronological order.
- [ ] Cards displayed: Time, Weather Icon, Temperature (°C), Feels Like (°C), Precipitation probability & amount, Humidity, Wind Speed, UV Index.
- [ ] Cards are horizontally scrollable on mobile (touch-friendly) using overflow-x scroll or equivalent pattern.
- [ ] `HourlyForecastCards` shows a horizontal row of card skeletons when `isLoading` is true.
- [ ] `HourlyForecastCards` shows "hourly unavailable" message when array is empty and not loading.
- [ ] `HourlyForecastCards` omits individual null fields (visibilityM, uvIndex, pressureHpa) from rendering — never displays raw null/undefined.
- [ ] `HourlyForecastCards` uses existing formatting helpers (`formatTemperature`, `formatWind`, `formatPrecipitation`, `formatPercentage`, `formatUvIndex`, `formatTime`) and icon helpers (`getIconKey`, `getConditionLabel`) from `src/lib/weather/`. Must NOT duplicate formatting logic.
- [ ] `HourlyForecastCards` is render-only: receives data as props, no fetching, no storage access, no provider imports.
- [ ] `src/components/weather/WeatherDashboard.tsx` updated to render `HourlyForecastCards` alongside existing sections (`LocationHeader`, `CurrentWeatherHero`, `KeyMetricsGrid`, `DailyForecastList`), passing `hourly` data and state flags.
- [ ] All existing tests pass (US-006 baseline: 174 tests). `npm run typecheck` passes.

## Design Notes

- Commands: none — component receives hourly data from WeatherDashboard, which receives it from the `/api/weather` route response.
- Queries: 
  - `formatTime(isoString, timezone, locale)` — for card time labels.
  - `formatTemperature(celsius: number)` — for temp and feels like.
  - `formatWind(kph: number, degrees: number)` — for wind speed + compass direction.
  - `formatPrecipitation(mm: number)` — for precipitation amount.
  - `formatPercentage(value: number)` — for humidity and precip probability.
  - `formatUvIndex(value: number | null)` — for UV index.
  - `getIconKey(weatherCode, isDay)` — for weather icon.
  - All already exist in `src/lib/weather/`.
- Domain rules:
  - Cards render chronologically (earliest first).
  - Time displayed in resolved location timezone using `formatTime`.
  - Same weather code must produce same icon key across all components (icon mapping contract).
  - Null optional fields omitted; never render "null", "undefined", or schema terms.
  - No deduplication or aggregation needed — raw array from WeatherDashboard contains the data.
  - Wind direction converted to compass label via `formatWind`.
  - Precipitation: show probability (integer %) first, amount (mm) second.
- UI surfaces:
  - Horizontal scrollable container: left/right swipe on mobile, scrollbar or arrows on desktop.
  - Each card: time (top), weather icon, temperature (prominent), feels like, precipitation (probability + amount), humidity, wind speed, UV index.
  - Skeleton state: 4-6 card placeholders in a horizontal row.
  - Empty state: centered "hourly unavailable" message using i18n key `weather.hourly.unavailable`.
  - Stale state: cards render normally (parent stale notice covers this).
  - Error state: follows main weather error (cards not shown, WeatherDashboard handles).
- State management:
  - `WeatherDashboard` passes `hourly: HourlyForecastPoint[]`, `isLoading: boolean`, `isStale: boolean`, `hasError: boolean`.
  - `HourlyForecastCards` does not manage its own async state.
- Layout:
  - Mobile-first: horizontal scrollable row, cards ~140-160px wide, touch-scroll enabled.
  - Desktop: wider cards with optional scroll buttons, still horizontal layout.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/weather/HourlyForecastCards.tsx` | CREATE | Render-only horizontally scrollable hourly cards with loading skeleton, live data, and unavailable state. |
| `src/components/weather/WeatherDashboard.tsx` | MODIFY | Import and render HourlyForecastCards, passing hourly data + state flags. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/weather/HourlyForecastCards.test.tsx` | CREATE | Render tests: loading skeleton (4-6 placeholders), live entries (6+ hourly points), partial null fields, empty array (unavailable), Vietnamese labels. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | HourlyForecastCards render tests: loading skeleton (4-6 placeholder cards), live data (6+ hourly entries), empty array → unavailable message, partial null fields (visibility, UV, pressure omitted). No new formatting logic — reuses existing helpers. |
| Integration | Integration with `/api/weather` route via WeatherDashboard. Verify hourly section renders when route returns full `WeatherDashboardPayload` with `hourly` array. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

- Created: `src/components/weather/HourlyForecastCards.tsx` — render-only horizontally scrollable hourly cards with loading skeleton (5 placeholders), empty/unavailable state, live data rendering (time, icon, temp, feels like, precipitation, humidity, wind, UV index), null fields omitted (UV)
- Created: `src/components/weather/HourlyForecastCards.test.tsx` — 10 test cases covering all states and bilingual labels
- Modified: `src/components/weather/WeatherDashboard.tsx` — imports and renders HourlyForecastCards with hourly data + state flags
- Validation: `npm run typecheck` passes, `npm test` 198/198 tests pass (10 new)
