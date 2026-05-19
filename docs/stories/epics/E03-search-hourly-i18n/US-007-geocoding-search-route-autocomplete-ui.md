# US-007 Geocoding Search Route + Autocomplete UI

## Status

completed

## Lane

normal

## Epic

E03-search-hourly-i18n (Phase 3: Search + hourly + i18n)

## Product Contract

Implement the `/api/search` route handler that validates the `q` query parameter,
calls the Open-Meteo geocoding helper, and returns normalized `SearchResponse` or
`ApiError`. Build `CitySearchBox` and `SearchResultsList` as the autocomplete UI
surface. Wire city-search orchestration into `AppShell` so selection updates the
resolved location, fetches fresh weather, and persists the chosen city to
localStorage.

## Relevant Product Docs

- `docs/product/overview.md` — MVP scope (city search with autocomplete), core flows
- `docs/product/routes.md` — `/api/search` route contract, state matrix, rules
- `docs/product/data-models.md` — `WeatherLocation` type, `SearchResponse` envelope, search i18n keys
- `docs/product/app-flow.md` — File responsibility matrix, City Search Flow, Search Debounce Rules, import & ownership rules
- `docs/product/ui-sections.md` — City Search Box and autocomplete

## Acceptance Criteria

- [ ] `src/app/api/search/route.ts` validates `q` (trimmed, ≥3 meaningful characters). Returns `VALIDATION_ERROR` for missing, too-short, or empty `q`.
- [ ] On valid `q`, the route calls `src/lib/open-meteo/geocoding.ts` → `mapGeocodingResults` → returns normalized `SearchResponse` with `WeatherLocation[]` results.
- [ ] On upstream geocoding failure, the route returns `UPSTREAM_ERROR` with appropriate message.
- [ ] Empty results from Open-Meteo return `{ results: [] }` (not an error).
- [ ] `src/components/search/CitySearchBox.tsx` captures query input with debounce logic. Does not call the search route directly — emits changes through a callback or triggers through orchestration.
- [ ] `CitySearchBox` applies debounce after the 3-character threshold; no request fires on every keystroke.
- [ ] `CitySearchBox` uses `search.placeholder` i18n key for the input placeholder.
- [ ] `src/components/search/SearchResultsList.tsx` renders `WeatherLocation[]` suggestions as a dropdown/list. Each result shows city name, admin area (if present), country, country code.
- [ ] `SearchResultsList` emits a selection event when a result is clicked (does not fetch, does not call the route, does not access localStorage).
- [ ] `SearchResultsList` shows loading state (`search.loading`) when results are being fetched.
- [ ] `SearchResultsList` shows empty state (`search.empty` + `search.refineHint`) when query returned zero results.
- [ ] `SearchResultsList` shows validation hint (`search.validationTooShort`) when query is below 3 characters.
- [ ] `SearchResultsList` shows upstream error state (`search.upstreamError`) when the route fails.
- [ ] `src/components/layout/AppShell.tsx` wires city-search: manages search query state, fires `/api/search` fetches after debounce threshold, holds results, and on selection updates the resolved location, re-fetches weather, and persists the city via `writeLastSelectedCity`.
- [ ] AppShell's city selection flow does NOT re-trigger browser geolocation. Geolocation resolve is first-load only.
- [ ] Both `CitySearchBox` and `SearchResultsList` are render-only leaf components that follow import rules: no `src/lib/open-meteo/*` imports, no route imports, no localStorage access.
- [ ] All existing tests pass (US-006 baseline: 174 tests). `npm run typecheck` passes.

## Design Notes

- Commands: `GET /api/search?q=<query>` — live data only, no cache reads. Route handler validates params, delegates to existing helpers, returns envelope.
- Queries: `searchLocations(query: string): Promise<RawGeocodingResponse>` already exists in `src/lib/open-meteo/geocoding.ts`. `mapGeocodingResults(raw: RawGeocodingResponse): WeatherLocation[]` already exists in `src/lib/open-meteo/mappers.ts`. No new provider logic needed.
- API: Route uses existing `searchLocations` + `mapGeocodingResults`. Validation copies the shape from `src/app/api/weather/route.ts` (param extraction, type guards, safe fallthrough).
- Domain rules:
  - `q` must be trimmed and have ≥3 meaningful characters after trimming (whitespace-only input is invalid).
  - No matches → empty `results: []` (not an error, not an empty state error).
  - Search prioritizes city-name matches; ties broken by country name alphabetically (Open-Meteo handles this natively with `language=en`).
  - Debounce window: 350ms (suitable for typed input without feeling sluggish).
  - The search input threshold is enforced client-side by `CitySearchBox`; the route also validates server-side.
  - City search does not interfere with the first-load geolocation resolution chain.
  - On city selection: AppShell writes `writeLastSelectedCity()`, sets new location state, triggers weather fetch (same `useEffect` path as US-004).
- UI surfaces:
  - `CitySearchBox`: text input with placeholder from `search.placeholder`. On each keystroke, fires a debounced onChange callback. Does NOT fetch internally.
  - `SearchResultsList`: renders a list below the search box. Each item = city name + admin area + country. Click fires onSelect callback. States: idle (hidden), loading, empty, error, results.
  - Both components render inside AppShell, above or near LocationHeader. Exact layout placement deferred to implementation.
- State management (in AppShell):
  - `searchQuery: string` — bound to input value.
  - `searchResults: WeatherLocation[]` — populated after successful fetch.
  - `searchLoading: boolean` — true during debounce → fetch → response cycle.
  - `searchError: boolean` — true when `/api/search` returns error.
  - `searchEmpty: boolean` — true when results array is empty after successful fetch.
  - On selection: clear searchQuery + searchResults, set new location, trigger weather re-fetch.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/app/api/search/route.ts` | CREATE | Route handler. Validates `q`, calls `searchLocations` + `mapGeocodingResults`, returns `SearchResponse` or `ApiError`. |
| `src/components/search/CitySearchBox.tsx` | CREATE | Render-only input. Captures query, applies debounce, emits callback. |
| `src/components/search/SearchResultsList.tsx` | CREATE | Render-only result list. Receives `WeatherLocation[]` + state flags. Emits selection event. |
| `src/components/layout/AppShell.tsx` | MODIFY | Add search orchestration: query state, debounced fetch, result state, selection handler that updates location + persists city. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/search/CitySearchBox.test.tsx` | CREATE | Render tests: placeholder rendering, input onChange callback, focus/blur behavior. |
| `src/components/search/SearchResultsList.test.tsx` | CREATE | Render tests: loading state, empty state, error state, results list rendering, selection callback. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | `CitySearchBox` render tests: placeholder, input change callback. `SearchResultsList` render tests: loading/empty/error/results states, selection event, Vietnamese labels. Route param validation: missing `q`, too-short `q`, empty `q` → `VALIDATION_ERROR`. |
| Integration | `/api/search?q=hanoi` returns `SearchResponse` with `WeatherLocation[]`. `/api/search?q=xx` returns `VALIDATION_ERROR`. `/api/search?q=NONEXISTENT_CITY_12345` returns `{ results: [] }`. AppShell city selection updates location state and persists to localStorage. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

- Files created (untracked, awaiting commit):
- `src/app/api/search/route.ts` — validates q param, delegates to searchLocations + mapGeocodingResults, returns SearchResponse or ApiError
    - `src/components/search/CitySearchBox.tsx` — input with debounce, emits onChange callback
    - `src/components/search/SearchResultsList.tsx` — renders results list with loading/empty/error states, emits onSelect
    - `src/components/search/CitySearchBox.test.tsx` — 6 render tests for placeholder, input behavior
    - `src/components/search/SearchResultsList.test.tsx` — 8 render tests for loading/empty/error/results states, selection callback
  - Files modified (uncommitted):
    - `src/components/layout/AppShell.tsx` — search orchestration wired (query state, debounced fetch, selection handler)
  - Validation: `npm run typecheck` passes, `npm test` 188/188 tests pass (14 new)
