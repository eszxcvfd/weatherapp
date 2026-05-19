# US-004 City Resolution (Geolocation → Saved → Hanoi)

## Status

implemented

## Lane

normal

## Product Contract

AppShell resolves a `WeatherLocation` on first load and on city-search selection via a three-step fallback chain:

1. **Browser geolocation**: Request `navigator.geolocation.getCurrentPosition`. On grant, reverse-geocode the coordinates to a `WeatherLocation`. On denial, show a small permission-denied notice (non-blocking) and move to step 2.
2. **Saved city**: Read `localStorage("weather.lastSelectedCity")` via `src/lib/storage/preferences.ts`. If found and valid, use it as the resolved location.
3. **Hanoi default**: If both previous steps fail, fall back to Hanoi (21.0245°N, 105.8412°E, timezone "Asia/Bangkok") as the default city.

The resolved `WeatherLocation` is stored in AppShell state for all downstream components. After resolution, AppShell triggers the `/api/weather` fetch and later the `/api/air-quality` fetch.

### Location Persistence

- When the user selects a city via `CitySearchBox`/`SearchResultsList`, `writeLastSelectedCity` persists it to localStorage.
- The geolocation result is NOT automatically persisted as the saved city; only explicit user selection triggers persistence.

### Geolocation Denied State

- When the user denies geolocation, AppShell renders `LocationHeader` with a `permissionDenied` flag. The notice reads: "Location access denied. Showing default or saved city." (vi: "Đã từ chối truy cập vị trí. Hiển thị thành phố mặc định hoặc đã lưu.")

## Relevant Product Docs

- `docs/product/overview.md` — Executive summary, MVP scope (city resolution flow), core flows
- `docs/product/app-flow.md` — AppShell orchestration flow, file responsibility matrix, state boundaries
- `docs/product/data-models.md` — `WeatherLocation` type, `UserPreferences` contract
- `docs/product/routes.md` — `/api/weather` route contract

## Acceptance Criteria

- [ ] AppShell exists as the orchestration root at `src/components/layout/AppShell.tsx`.
- [ ] On first load, browser geolocation is requested. On grant, coordinates are reverse-geocoded to a `WeatherLocation`.
- [ ] On geolocation denial, a small non-blocking notice is shown and the chain falls through.
- [ ] If geolocation fails or is denied, `readLastSelectedCity()` is checked. If present and valid, it becomes the resolved location.
- [ ] If both geolocation and saved city fail, Hanoi is used as the default (`{ name: "Hanoi", country: "Vietnam", countryCode: "VN", latitude: 21.0245, longitude: 105.8412, timezone: "Asia/Bangkok", adminArea: null }`).
- [ ] `LocationHeader` renders the resolved city name and geolocation permission status.
- [ ] `LocationHeader` shows a permission-denied notice when geolocation was denied.
- [ ] `writeLastSelectedCity` is called only on explicit user city selection (not on geolocation resolve).
- [ ] `src/components/location/LocationHeader.tsx` is a render-only component; does not fetch, read storage, or call provider helpers.
- [ ] `src/app/page.tsx` mounts AppShell instead of the current placeholder `<main>`.
- [ ] All existing tests pass; no regression in E01 code.
- [ ] `npm run typecheck` passes.

## Design Notes

- Commands: `resolveCity(): Promise<WeatherLocation>` — pure resolution logic, testable without browser.
- Queries: `readLastSelectedCity(): WeatherLocation | null` — already exists in `src/lib/storage/preferences.ts`.
- API: Reverse geocoding may use a free reverse-geocoder (e.g., Nominatim) or Open-Meteo forecast endpoint with lat/lon. Design decision to be made during implementation.
- Domain rules:
  - Geolocation timeout: 10 seconds.
  - Geolocation enableHighAccuracy: false (rough city-level location is sufficient).
  - Permission denied is not an error; it is a state flag.
  - Hanoi is the only hardcoded default city.
- UI surfaces:
  - `AppShell` owns all orchestration state: resolved location, loading/error/stale flags, active locale.
  - `LocationHeader` receives `WeatherLocation` + `permissionDenied` flag as props only.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/layout/AppShell.tsx` | CREATE | Orchestration root. Resolves location, manages state transitions. |
| `src/components/location/LocationHeader.tsx` | CREATE | Render-only. Displays location context + status notices. |
| `src/app/page.tsx` | MODIFY | Replace placeholder with `<AppShell>`. |
| `src/lib/location/resolve-city.ts` | CREATE | Pure city resolution logic (testable). Handles fallback chain. |

### Reverse Geocoding Strategy

Options to evaluate during implementation:
1. **Nominatim (OpenStreetMap)**: Free, rate-limited. `https://nominatim.openstreetmap.org/reverse?lat=X&lon=Y&format=json`.
2. **Open-Meteo forecast endpoint**: Use the forecast response metadata to extract nearest city name (indirect).
3. **Use raw coordinates as location**: When reverse geocoding is unavailable, construct `WeatherLocation` from coordinates with a generated label like `${lat.toFixed(2)}, ${lon.toFixed(2)}`.

Decision to be recorded in `docs/decisions/0004-reverse-geocoding.md` after the chosen approach is validated.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | `resolveCity` logic tests: geolocation grant, geolocation deny, saved city present, saved city absent, Hanoi fallback. `LocationHeader` render tests with location + permissionDenied flags. |
| Integration | `AppShell` mounts in browser, goes through resolution chain. Manual verification of localStorage interactions. |
| E2E | no |
| Platform | no |
| Release | no |

## Harness Delta

- N/A

## Evidence

- `npm run typecheck` ✅ passes
- `npm test` 92/92 pass (16 US-004 tests + 76 E01 tests)
- Files created: `src/lib/location/resolve-city.ts`, `src/lib/location/resolve-city.test.ts`, `src/components/location/LocationHeader.tsx`, `src/components/layout/AppShell.tsx`
- Files modified: `src/app/page.tsx`
