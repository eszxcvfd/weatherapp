# US-015 Location Header + Current Hero Redesign

## Status

implemented

## Lane

normal

## Product Contract

Redesign the two topmost dashboard sections: Location Header and Current Weather
Hero. These are the first things users see. The Location Header shows city name,
region, country, last-updated time, and status notices (geolocation denied,
fallback, stale). The Current Hero shows the primary weather condition:
temperature, icon, condition label, feels-like, and day/night indicator.

Use `impeccable craft` (shape then build) on each section. Generate Stitch
screens for visual confirmation, then implement the new design in
`LocationHeader.tsx` and `CurrentWeatherHero.tsx`.

All existing behavior, props contracts, and state variants (loading, live,
stale, error, empty) must be preserved. Only visual presentation changes.

## Relevant Product Docs

- `docs/product/ui-sections.md` (sections 1-2)
- `docs/product/app-flow.md` (AppShell orchestration, state boundaries)
- `DESIGN.md` (colors, typography)

## Acceptance Criteria

- `impeccable shape` completed for Location Header and Current Hero.
- Stitch screens generated and approved for both sections.
- `src/components/location/LocationHeader.tsx` updated:
  - City name prominent, secondary context compact.
  - Status notices visually distinct but not alarming.
  - Mobile-first: single-column compact layout.
- `src/components/weather/CurrentWeatherHero.tsx` updated:
  - Temperature is the most prominent element.
  - Weather icon and condition label readable at a glance.
  - Day/night indicator subtle but present.
- All 6 state variants handled: loading skeleton, live data, stale cache,
  empty/unavailable, error, geolocation-denied notice.
- All existing tests pass (component render tests updated if visual assertions
  change).
- `npm run typecheck` clean.

## Design Notes

- Components: `LocationHeader`, `CurrentWeatherHero`
- Commands: none
- Queries: none
- API: no changes
- Tables: none
- Domain rules: no changes
- UI surfaces: Location Header, Current Weather Hero

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | All existing LocationHeader + CurrentWeatherHero render tests pass |
| Integration | WeatherDashboard integration with AppShell passes |
| E2E | Not applicable |
| Platform | Not applicable |
| Release | `npm run typecheck` + `npm test` all pass |

## Harness Delta

- Update `docs/product/ui-sections.md` with visual design notes from
  `impeccable shape` output.

## Evidence

- `npm run typecheck` clean.
- `npm test` 260/260 pass (including updated LocationHeader tests).
- Visual redesign applied to `LocationHeader.tsx` and `CurrentWeatherHero.tsx` using OKLCH colors and tonal layering.
- Responsive layout (Hero Row) implemented in `WeatherDashboard.tsx` and `layout.tsx`.
