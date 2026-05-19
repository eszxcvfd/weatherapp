# US-006 Key Metrics Grid + Daily Forecast

## Status

implemented

## Lane

normal

## Epic

E02-core-weather (Phase 2: Core weather)

## Product Contract

Implement two visual sections that complete the WeatherDashboard: (1) Key Metrics Grid showing secondary current-weather metrics in a compact card layout, and (2) Daily Forecast List showing day-level outlook in vertical rows/cards. Both receive normalized props from WeatherDashboard and use existing formatting helpers.

## Relevant Product Docs

- `docs/product/ui-sections.md` — Key Metrics Grid, Daily Forecast: purpose, data, fields, mobile-first layout, state rules matrix
- `docs/product/data-models.md` — `CurrentWeather` fields for metrics (realFeelShadeC, heatIndexC, humidityPct, precipitationMm, pressureHpa, wind, cloudCoverPct), `DailyForecastPoint` fields (date, min/max temp, icon, sunrise/sunset, UV, precipitation, wind), formatting rules, icon mapping contract
- `docs/product/app-flow.md` — File responsibility matrix: `KeyMetricsGrid`, `DailyForecastList` are render-only leaf components, WeatherDashboard composes them

## Acceptance Criteria

- [ ] `src/components/weather/KeyMetricsGrid.tsx` renders current-weather metrics in a responsive 2-column grid card layout from `CurrentWeather` props.
- [ ] Key metrics displayed: RealFeel Shade, Heat Index (when available), Humidity, Precipitation, Pressure, Wind Speed/Direction/Gust, Cloud Cover.
- [ ] `KeyMetricsGrid` shows metric-card skeletons when `isLoading` is true.
- [ ] `KeyMetricsGrid` drops individual metric cards whose data is missing (null), never shows raw null/undefined.
- [ ] `KeyMetricsGrid` shows a section-level unavailable message when `hasError` is true and no data is available.
- [ ] `src/components/weather/DailyForecastList.tsx` renders day-level outlook rows/cards from `DailyForecastPoint[]` props. Chronological order, forward from today.
- [ ] Daily fields displayed: date (compact weekday), weather icon, min/max temperature, precipitation probability/amount, sunrise/sunset, max wind, UV max.
- [ ] `DailyForecastList` shows stacked daily placeholders when `isLoading` is true.
- [ ] `DailyForecastList` shows "daily unavailable" message when no entries and not loading.
- [ ] `DailyForecastList` handles partial empty/missing fields gracefully — omits optional null fields from rendering.
- [ ] Both components use existing formatting helpers (`formatTemperature`, `formatWind`, `formatPrecipitation`, `formatPercentage`, `formatPressure`, `formatUvIndex`, `formatDate`, `formatTime`, `windDirectionToCompass`) and icon helpers (`getIconKey`, `getConditionLabel`) from `src/lib/weather/`. Must NOT duplicate formatting logic.
- [ ] Both components are render-only: receive data as props, no fetching, no storage access, no provider imports.
- [ ] `src/components/weather/WeatherDashboard.tsx` updated to render `KeyMetricsGrid` and `DailyForecastList` alongside existing `CurrentWeatherHero`, passing appropriate props and state flags.
- [ ] All existing tests pass (US-005: 162 tests). `npm run typecheck` passes.

## Design Notes

- Components:
  - `KeyMetricsGrid.tsx` — renders from `CurrentWeather` prop. Responsive 2-column grid, each card = label + value. Cards dropped when data is null. Skeleton state: 4 placeholder cards.
  - `DailyForecastList.tsx` — renders from `DailyForecastPoint[]` prop. Vertical rows, each row = date icon + temp range + detail expandable. Skeleton state: 3 stacked placeholders.
- Queries:
  - Metric values already formatted via `src/lib/weather/formatting.ts`.
  - Icon keys via `src/lib/weather/icons.ts`.
  - No new formatting logic needed.
- Domain rules:
  - `DailyForecastPoint` date format: compact weekday-first (`Tue, 19 May` EN / natural VN order).
  - Daily weather uses neutral/daytime icon variant.
  - Null optional fields omitted from rendering; never render "null" or schema terms.
  - Same weather code produces same icon key across all components.
- UI surfaces:
  - KeyMetricsGrid: `RealFeel Shade {value}`, `Humidity {value}`, `Precipitation {value}`, `Pressure {value}`, `Wind {value}`, `Cloud Cover {value}`. Heat Index shown only when non-null.
  - DailyForecastList: each row shows date, condition icon, min/max temp, precipitation probability, expandable details (sunrise/sunset, wind, UV).
  - Mobile-first: Metrics 2-column; Daily full-width rows.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/weather/KeyMetricsGrid.tsx` | CREATE | Render-only metrics grid with loading skeleton, live data, and unavailable states. |
| `src/components/weather/DailyForecastList.tsx` | CREATE | Render-only daily forecast list with loading placeholders, live entries, and unavailable state. |
| `src/components/weather/WeatherDashboard.tsx` | MODIFY | Import and render KeyMetricsGrid and DailyForecastList. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/weather/KeyMetricsGrid.test.tsx` | CREATE | Render tests: loading skeleton (4 cards), live metrics (all fields), partial null fields, unavailable state. |
| `src/components/weather/DailyForecastList.test.tsx` | CREATE | Render tests: loading placeholders (3 rows), live entries (3+ days), partial null fields, empty array. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | KeyMetricsGrid render tests: skeleton, live data, partial null, unavailable. DailyForecastList render tests: skeleton, live data, partial null, empty. No new formatting logic — reuses existing helpers. |
| Integration | Integration with /api/weather route via WeatherDashboard. Verify daily and current sections render when route returns full payload. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

- [2026-05-19] All 174 tests pass (12 new: 6 KeyMetricsGrid + 6 DailyForecastList). `npm run typecheck` passes. `npm test` 174/174 pass.
- [2026-05-19] KeyMetricsGrid: renders loading skeleton (4 cards), live metrics (all fields), drops null optional cards (heatIndex, realFeelShade), unavailable state, Vietnamese labels.
- [2026-05-19] DailyForecastList: renders loading placeholders (3 rows), unavailable when empty, live entries (3+ days), sunrise/sunset, null field omission, Vietnamese labels.
- [2026-05-19] WeatherDashboard.tsx modified to compose KeyMetricsGrid and DailyForecastList alongside existing CurrentWeatherHero.
