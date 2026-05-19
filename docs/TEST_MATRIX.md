# Test Matrix

This file maps product behavior to proof.

US-001 through US-004 are implemented with typecheck and unit test evidence.
US-005 through US-012 are planned with story packets and validation expectations.
Do not mark a row implemented until tests or validation evidence exist.

## Status Values

| Status | Meaning |
| --- | --- |
| planned | Accepted as intended behavior, not implemented |
| in_progress | Actively being built |
| implemented | Implemented and proof exists |
| changed | Contract changed after earlier implementation |
| retired | No longer part of the product contract |

## Matrix

| Story | Contract | Unit | Integration | E2E | Platform | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| US-001 | Project scaffold + domain types | tsc --noEmit | no | no | dev server | implemented | `npm run typecheck` passes, `npx next` 0 errors |
| US-002 | Open-Meteo client + mappers | mappers + helpers | provider normalization | no | no | implemented | `npm run typecheck` passes, `npm test` 25/25 mapper tests pass |
| US-003 | Storage helpers + i18n skeleton | storage + i18n unit | no | no | no | implemented | `npm run typecheck` passes, `npm test` 41/41 US-003 tests pass |
| US-004 | City resolution flow | resolution logic | geolocation fallback | no | no | implemented | `npm run typecheck` passes, `npm test` 16/16 US-004 tests pass |
| US-005 | Weather route + Location Header + Current Hero | formatting + icons | /api/weather live response | no | no | implemented | `npm run typecheck` passes, `npm test` 162/162 US-005 tests pass |
| US-006 | Key Metrics Grid + Daily Forecast | KeyMetricsGrid + DailyForecastList render | WeatherDashboard integration | no | no | implemented | `npm run typecheck` passes, `npm test` 174/174 tests pass (12 new: 6 KeyMetricsGrid + 6 DailyForecastList) |
| US-007 | Search route + autocomplete UI | 6 CitySearchBox + 8 SearchResultsList render tests, route param validation | /api/search live response | no | no | implemented | `npm run typecheck` passes, `npm test` 188/188 tests pass (14 new: CitySearchBox + SearchResultsList + route) |
| US-008 | Hourly Forecast Cards | 10 HourlyForecastCards render tests (loading skeleton, empty state, live entries, feels like, humidity/wind, precipitation, UV, null-omission, Vietnamese labels) | WeatherDashboard hourly integration | no | no | implemented | `npm run typecheck` passes, `npm test` 198/198 tests pass (10 new: HourlyForecastCards) |
| US-009 | Language detection + switcher | 6 LanguageSwitcher render tests (buttons, aria-pressed, click toggles callback, bold active state, role group) | AppShell wired: toggle persists via writeLanguage, updates locale state, re-renders | no | no | implemented | `npm run typecheck` passes, `npm test` 204/204 tests pass (6 new: LanguageSwitcher) |
  | US-010 | AQI route + AQI card | 6 AqiCard render tests (loading, live data, unavailable, unavailableReason, error, Vietnamese) | /api/air-quality route validation + response contract | no | no | implemented | `npm run typecheck` passes, `npm test` 210/210 tests pass (6 new: AqiCard) |
| US-011 | Stale cache fallback + error states | 9 stale-policy tests (fresh, expired, boundary, shouldUseCache combos) + 3 CurrentWeatherHero stale tests | AppShell fallback: write on success, cache read + shouldUseCache on failure | no | no | implemented | `npm run typecheck` passes, `npm test` 219/219 tests pass |
| US-012 | Test coverage + performance | all unit suites (13 open-meteo lib tests) | 3 API route integration tests (20 total) + 8 component render tests | E2E flows (not automated — Playwright not installed) | platform smoke | implemented | `npm run typecheck` clean, `npm test` 260/260 pass (41 new, 26 files), `test:coverage` script added |
| US-013 | Impeccable context setup | not applicable | not applicable | not applicable | not applicable | implemented | `PRODUCT.md` (2.3k) and `DESIGN.md` (3.6k) created, context verified |
| US-014 | Design system in Stitch | not applicable | not applicable | not applicable | Stitch project ID: 16306677796199978707 | implemented | Stitch project ID: 16306677796199978707, 1 screen generated |
| US-015 | Location Header + Current Hero redesign | component render tests pass | WeatherDashboard integration passes | not applicable | not applicable | implemented | `npm run typecheck` + `npm test` all pass |
| US-016 | Key Metrics Grid + Daily Forecast redesign | component render tests pass | WeatherDashboard integration passes | not applicable | not applicable | implemented | `npm run typecheck` + `npm test` all pass |
| US-017 | Hourly Cards + AQI Card redesign | component render tests pass | WeatherDashboard + AQI integration pass | not applicable | not applicable | implemented | `npm run typecheck` + `npm test` all pass | `npm run typecheck` + `npm test` all pass |
| US-018 | Navigation + global UI + polish | all existing tests pass | full integration + search + language switch | manual browser verification | responsive: 320px, 768px, 1440px | implemented | `npm run typecheck` + `npm test` all pass, WCAG AA |

## Evidence Rules

- Unit proof covers pure domain and application rules.
- Integration proof covers backend enforcement, data integrity, provider
  behavior, jobs, or service contracts.
- E2E proof covers user-visible browser flows.
- Platform proof covers only shell, deployment, mobile, desktop, or runtime
  behavior that cannot be proven in lower layers.
- A story can be implemented without every proof column if the story packet
  explains why.
