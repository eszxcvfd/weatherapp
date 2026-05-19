# US-011 Stale Cache Fallback + Error States

## Status

implemented

## Lane

normal

## Epic

E04-aqi-resilience (Phase 4: AQI + resilience + polish)

## Product Contract

Implement stale cache fallback logic in AppShell: when the `/api/weather` route fails, read `localStorage` for a previously cached weather payload, check its age against the cache window (15 minutes), and render cached data with a stale notice. Create the stale-policy pure logic module with deterministic cache-age rules. Polish all error/unavailable states across every dashboard section.

## Relevant Product Docs

- `docs/product/app-flow.md` — Forecast Failure & Stale Fallback flow, file responsibility matrix
- `docs/product/data-models.md` — Browser Storage contract, cache window rules
- `docs/product/ui-sections.md` — State Rules Matrix for all sections

## Acceptance Criteria

- [ ] `src/lib/weather/stale-policy.ts` — MOVE `isCacheStale` and `CACHE_WINDOW_MS` from `src/lib/storage/weather-cache.ts` (per product contract: `app-flow.md:73`). Then ADD:
    - `shouldUseCache(error: boolean, cachedPayload: WeatherDashboardPayload | null): boolean` — pure rule: use cache when error is true and payload exists and is not stale.
- [ ] `src/components/layout/AppShell.tsx` implements stale fallback:
    - On `/api/weather` failure, check localStorage via `readCachedWeather()`.
    - Use `shouldUseCache(hasError, cachedPayload)` to decide.
    - If valid, render WeatherDashboard with cached data + `isStale: true`.
    - If cache missing or expired, show weather error state.
    - On successful fetch, call `writeCachedWeather(body.data)` to persist payload.
- [ ] `LocationHeader` shows stale notice when `isStale` is true (already implemented, verify i18n key `weather.staleNotice` renders correctly with `{time}` param).
- [ ] `CurrentWeatherHero` accepts `isStale` prop and shows stale indicator when receiving stale data (i18n key `weather.staleNotice` reused).
- [ ] `KeyMetricsGrid` shows `hasError` unavailable when error and no data (already implemented: `KeyMetricsGrid.tsx:35-41`).
- [ ] `HourlyForecastCards`, `DailyForecastList` show normal data when stale — parent stale notice/LocationHeader covers this per `ui-sections.md` state rules matrix. No component-level stale handling needed.
- [ ] All dashboard components handle `hasError` gracefully: WeatherDashboard wraps all with `hasError && !weather` gate (`WeatherDashboard.tsx:33`). KeyMetricsGrid, AqiCard handle section-level errors individually. HourlyForecastCards, DailyForecastList rely on parent error gate per state rules matrix.
- [ ] `isCacheStale` is testable without browser mocks (pure function, no DOM dependency).
- [ ] All existing tests pass. `npm run typecheck` passes.

## Design Notes

- Commands: `readCachedWeather()`, `writeCachedWeather()` already exist in `src/lib/storage/weather-cache.ts`. But `writeCachedWeather()` is NOT called in AppShell yet — needs wiring on successful weather fetch.
- Queries: `isCacheStale()` and `CACHE_WINDOW_MS` already exist in `src/lib/storage/weather-cache.ts:4,30-33` — MOVE them to `src/lib/weather/stale-policy.ts` to match product contract (`app-flow.md:73`). `shouldUseCache()` is new.
- Domain rules:
    - Stale fallback is a client-side concern only. Route handlers never read cache.
    - Cache window: 15 minutes.
    - AQI has NO stale fallback in MVP.
    - Stale notice shown in LocationHeader and signaled via `isStale` flag to all consumers.
    - `LocationHeader.tsx:35-42` already renders stale notice with `weather.staleNotice` i18n when `isStale && fetchedAt`.
    - `WeatherDashboard.tsx:57-58` already passes `isStale` + `fetchedAt` to LocationHeader.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/lib/weather/stale-policy.ts` | CREATE | Pure stale-policy logic. Move `isCacheStale`, `CACHE_WINDOW_MS` from `src/lib/storage/weather-cache.ts`. Add `shouldUseCache`. |
| `src/lib/storage/weather-cache.ts` | MODIFY | Remove `isCacheStale` and `CACHE_WINDOW_MS` (moved to stale-policy.ts). Keep `readCachedWeather`, `writeCachedWeather`, `clearCachedWeather`. |
| `src/components/layout/AppShell.tsx` | MODIFY | Wire stale fallback on weather fetch failure: call `shouldUseCache`, render cached data with `isStale`. Wire `writeCachedWeather()` on successful fetch. |
| `src/components/weather/CurrentWeatherHero.tsx` | MODIFY | Add `isStale` prop, show stale indicator when true. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/lib/weather/stale-policy.test.ts` | CREATE | Unit tests: fresh cache returns false, expired cache returns true, shouldUseCache logic with combinations of error/cache states. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | stale-policy tests: fresh cache, expired cache, edge cases (null dates, boundary windows). shouldUseCache: error+valid cache → true, no error → false, no cache → false, expired cache → false. |
| Integration | AppShell fallback flow: route fails → cache read → stale check → render cached data with stale notice. Route succeeds → write cache → render live data. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

- `src/lib/weather/stale-policy.ts` created with `isCacheStale`, `CACHE_WINDOW_MS`, `shouldUseCache`
- `src/lib/storage/weather-cache.ts` cleaned of stale logic, keeps only read/write/clear
- `src/lib/storage/weather-cache.test.ts` updated — stale tests moved to stale-policy
- `src/lib/weather/stale-policy.test.ts` — 9 unit tests: 5 isCacheStale (fresh, expired, invalid, boundary, past-boundary) + 4 shouldUseCache (error+valid, no error, null cache, expired cache)
- `src/components/layout/AppShell.tsx` — stale fallback wired: on fetch success calls `writeCachedWeather()`, on fetch failure reads cache via `shouldUseCache()`, renders cached data with `isStale: true`
- `src/components/weather/CurrentWeatherHero.tsx` — accepts `isStale`/`fetchedAt`/`timezone` props, renders stale notice with `weather.staleNotice` i18n when stale
- `src/components/weather/CurrentWeatherHero.test.tsx` — 3 new tests: shows stale notice, hides when isStale false, hides when fetchedAt missing
- `npm run typecheck` — clean
- `npm test` — 219/219 tests pass
