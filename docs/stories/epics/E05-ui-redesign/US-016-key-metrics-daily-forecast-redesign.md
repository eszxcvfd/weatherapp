# US-016 Key Metrics Grid + Daily Forecast Redesign

## Status

implemented

## Lane

normal

## Product Contract

Redesign the Key Metrics Grid and Daily Forecast sections. The Metrics Grid
displays secondary current weather data (real feel, heat index, humidity,
precipitation, pressure, wind speed/direction/gust, cloud cover) in a compact
2-column mobile grid. The Daily Forecast shows day-level outlooks (date,
weather icon, min/max temperature, precipitation, sunrise/sunset, max wind, UV
max) as vertically stacked cards or rows.

Use `impeccable craft` (shape then build) on each section. Generate Stitch
screens, then implement in `KeyMetricsGrid.tsx` and `DailyForecastList.tsx`.

## Relevant Product Docs

- `docs/product/ui-sections.md` (sections 3, 5)
- `docs/product/app-flow.md` (state boundaries)
- `DESIGN.md` (colors, typography)

## Acceptance Criteria

- `impeccable shape` completed for Key Metrics Grid and Daily Forecast.
- Stitch screens generated and approved for both sections.
- `src/components/weather/KeyMetricsGrid.tsx` updated:
  - 2-column grid preserved on small screens.
  - Metric cards visually distinct, values stand out from labels.
  - Optional metrics gracefully omitted when missing.
- `src/components/weather/DailyForecastList.tsx` updated:
  - Days visually distinct and scannable.
  - Min/max temperature range clearly communicated.
  - Sunrise/sunset subtle but readable.
- All state variants handled: loading skeleton, live data, empty/unavailable,
  error.
- All existing tests pass.
- `npm run typecheck` clean.

## Design Notes

- Components: `KeyMetricsGrid`, `DailyForecastList`
- Colors: `oklch(0.96 0.005 250)` backgrounds, `oklch(0.9 0.01 250)` borders.
- Typography: Upper-case labels, medium-weight values.
- Grid: 2-column uniform metrics grid.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | All existing KeyMetricsGrid + DailyForecastList render tests pass |
| Integration | WeatherDashboard integration with AppShell passes |
| E2E | Not applicable |
| Platform | Not applicable |
| Release | `npm run typecheck` + `npm test` all pass |

## Harness Delta

- Update `docs/product/ui-sections.md` with visual design notes.

## Evidence

- `npm run typecheck` passed.
- `npm test` passed (260/260).
- Stitch Project: `16306677796199978707`, Screen: `d6196569712f47f29156b92cf686f376` (Updated Weather Dashboard).
- Global styles added to `src/app/layout.tsx`.

