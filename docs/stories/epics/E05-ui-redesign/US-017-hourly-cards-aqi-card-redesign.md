# US-017 Hourly Cards + AQI Card Redesign

## Status

implemented

## Lane

normal

## Product Contract

Redesign the Hourly Forecast Cards (horizontally scrollable near-term forecast)
and the Optional AQI Card (air quality details, non-blocking). The hourly cards
show time, weather icon, temperature, feels-like, precipitation, humidity,
wind, and UV index. The AQI card shows AQI value, label, PM2.5, PM10, NO2, O3,
and pollutants — rendered only when data is available and never blocking the
dashboard.

Use `impeccable craft` (shape then build) on each section. Generate Stitch
screens, then implement in `HourlyForecastCards.tsx` and `AqiCard.tsx`.

## Relevant Product Docs

- `docs/product/ui-sections.md` (sections 4, 6)
- `docs/product/app-flow.md` (AQI independent loading)
- `DESIGN.md` (colors, typography)

## Acceptance Criteria

- `impeccable shape` completed for Hourly Forecast Cards and AQI Card.
- Stitch screens generated and approved for both sections.
  - `src/components/weather/HourlyForecastCards.tsx` updated:
    - Touch-friendly horizontally scrollable cards preserved.
    - Time and temperature most prominent per card.
    - Secondary metrics (precipitation, humidity, wind, UV) use icons for high scannability and compactness.
  - `src/components/aqi/AqiCard.tsx` updated:
  - Visually secondary, does not push core weather below the fold.
  - AQI value and label prominent, pollutants in compact list.
  - Unavailable state clearly communicated and calm (not alarming).
- All state variants: loading, live, empty/unavailable, error.
- All existing tests pass.
- `npm run typecheck` clean.

## Design Notes

- Components: `HourlyForecastCards`, `AqiCard`
- Colors: `oklch(0.96 0.005 250)` for hourly cards, White for AQI.
- Layout: Horizontal scroll (Hourly), Single card + pollutant grid (AQI).

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | All existing HourlyForecastCards + AqiCard render tests pass |
| Integration | WeatherDashboard + AppShell integration passes; AQI loads independently |
| E2E | Not applicable |
| Platform | Not applicable |
| Release | `npm run typecheck` + `npm test` all pass |

## Harness Delta

- Update `docs/product/ui-sections.md` with visual design notes.

## Evidence

- `npm run typecheck` passed.
- `npm test` passed (260/260).
- Stitch Project: `16306677796199978707`, Screen: `fea59af57c604c84b12ff527924f7b30` (Weather Dashboard Refined).
- Global styles added to `src/app/layout.tsx`.

