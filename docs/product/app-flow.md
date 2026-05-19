# App Flow & Component Architecture

**Status: Draft | Derived from SPEC.md**

## Project Structure

```txt
src/
  app/
    page.tsx
    api/
      weather/route.ts
      search/route.ts
      air-quality/route.ts
  components/
    layout/AppShell.tsx
    location/LocationHeader.tsx
    search/CitySearchBox.tsx
    search/SearchResultsList.tsx
    weather/WeatherDashboard.tsx
    weather/CurrentWeatherHero.tsx
    weather/KeyMetricsGrid.tsx
    weather/HourlyForecastCards.tsx
    weather/DailyForecastList.tsx
    aqi/AqiCard.tsx
  lib/
    open-meteo/
      client.ts
      forecast.ts
      geocoding.ts
      air-quality.ts
      mappers.ts
    weather/
      icons.ts
      formatting.ts
      stale-policy.ts
    i18n/
      messages.ts
      locale.ts
    storage/
      preferences.ts
      weather-cache.ts
  types/
    weather.ts
    api.ts
```

## File Responsibility Matrix

| File | Responsibility |
| --- | --- |
| `src/app/page.tsx` | App Router page entry. Mounts `AppShell`, no orchestration logic. |
| `src/app/api/search/route.ts` | Validates `q`, calls Open-Meteo geocoding, returns normalized results or `ApiError`. |
| `src/app/api/weather/route.ts` | Validates lat/lon/timezone, calls forecast helpers, returns live data or `ApiError`. Must NOT read browser cache. |
| `src/app/api/air-quality/route.ts` | Validates lat/lon/timezone, calls AQI helpers, returns optional payload or `ApiError`. |
| `src/components/layout/AppShell.tsx` | Orchestration root. Resolves location, executes route fetches, reads/writes localStorage, decides stale fallback, owns state transitions. |
| `src/components/location/LocationHeader.tsx` | Renders location context, refresh info, and status notices. |
| `src/components/search/CitySearchBox.tsx` | Captures query input, manages threshold/debounce before triggering through orchestration. |
| `src/components/search/SearchResultsList.tsx` | Renders city suggestions, emits selection events. No fetch logic. |
| `src/components/weather/WeatherDashboard.tsx` | Render-only container. Receives data + state flags from AppShell. Composes sections. Must NOT fetch, read storage, or call provider helpers. |
| `src/components/weather/CurrentWeatherHero.tsx` | Renders primary current-weather from normalized props. |
| `src/components/weather/KeyMetricsGrid.tsx` | Renders secondary current metrics from normalized props. |
| `src/components/weather/HourlyForecastCards.tsx` | Renders horizontally scrollable hourly cards. |
| `src/components/weather/DailyForecastList.tsx` | Renders daily rows/cards from normalized props. |
| `src/components/aqi/AqiCard.tsx` | Renders AQI summary, pollutant values, and unavailable states. |
| `src/lib/open-meteo/client.ts` | Low-level HTTP wrapper for Open-Meteo calls. |
| `src/lib/open-meteo/forecast.ts` | Builds and executes forecast provider requests. |
| `src/lib/open-meteo/geocoding.ts` | Builds and executes geocoding provider requests. |
| `src/lib/open-meteo/air-quality.ts` | Builds and executes AQI provider requests. |
| `src/lib/open-meteo/mappers.ts` | Sole normalization point. Translates raw Open-Meteo payloads into canonical app types. |
| `src/lib/weather/icons.ts` | Maps normalized conditions to icon keys and labels. |
| `src/lib/weather/formatting.ts` | Converts normalized values to display-ready strings. |
| `src/lib/weather/stale-policy.ts` | Pure rules for stale eligibility, notices, and cache-age. |
| `src/lib/i18n/messages.ts` | English and Vietnamese dictionaries with condition labels. |
| `src/lib/i18n/locale.ts` | Resolves active locale from browser language + saved preference. |
| `src/lib/storage/preferences.ts` | Client-only read/write helpers for language and last city. |
| `src/lib/storage/weather-cache.ts` | Client-only read/write helpers for cached weather payload. |
| `src/types/weather.ts` | Canonical domain types, no runtime side effects. |
| `src/types/api.ts` | API envelope types, no runtime side effects. |

## Import & Ownership Rules

| Rule | Detail |
| --- | --- |
| Route imports | `src/app/api/*` imports only from `src/lib/*` and `src/types/*` |
| Component boundary | `src/components/*` must NOT import from `src/lib/open-meteo/*` |
| WeatherDashboard | Must remain render-only, no fetching or storage |
| Provider isolation | `src/lib/open-meteo/*` must NOT import React components or storage helpers |
| Client-only | `src/lib/storage/*` is client-only, NOT used in route handlers |
| Types | `src/types/*` remain type-only, side-effect free |
| Normalization | `src/lib/open-meteo/mappers.ts` is the only raw provider normalization point |

## AppShell Orchestration Flow

### First Load

```text
1. AppShell mounts
2. Detect browser language → resolve locale (vi/en)
3. Request browser geolocation
   ├── granted  → resolve to geolocated city via reverse geocoding
   ├── denied   → show permission-denied notice
   └── fallback → check localStorage for lastSelectedCity
                    ├── found → use saved city
                    └── none  → use Hanoi as default
4. Fetch /api/weather with resolved lat/lon/timezone
5. Render WeatherDashboard with live data
6. After main dashboard renders → fetch /api/air-quality independently
7. Persist successful weather payload to localStorage
```

### City Search Flow

```text
1. User types in CitySearchBox
2. Debounce (not every keystroke)
3. When ≥ 3 meaningful characters → trigger /api/search?q=<query>
4. Render SearchResultsList with normalized results
5. User selects a city → AppShell updates location
6. Fetch weather for selected city → update dashboard
7. Persist selected city to localStorage
```

### Forecast Failure & Stale Fallback

```text
1. /api/weather returns error
2. AppShell checks localStorage for lastSuccessfulWeatherPayload
3. Check cache age against 10-15 minute window
   ├── within window → render WeatherDashboard with cached data + stale notice
   │                   Set isStale: true in state
   └── expired/missing → show weather error state
```

### Language Switch Flow

```text
1. User toggles language
2. Update active locale in state
3. Persist choice to localStorage (weather.language)
4. All components re-render with new translation keys
```

## State Boundaries

### AppShell Owns
- Resolved `WeatherLocation` (geolocation, saved, or default)
- `WeatherDashboardPayload` (live or stale cached)
- `AirQualitySnapshot | null`
- Loading/error/stale state flags
- Active locale

### WeatherDashboard Receives (render-only)
- `weather: WeatherDashboardPayload`
- `isLoading: boolean`
- `isStale: boolean`
- `hasError: boolean`

### Leaf Components Receive
- Normalized props only (no fetching, no storage, no provider awareness).

## Search Debounce Rules

- Do not call geocoding on every keystroke.
- Apply debounce delay after threshold (3 meaningful characters).
- Request only when input stabilizes.
- Loading state shown after debounce delay and before response.

## Performance Targets

| Target | Threshold |
| --- | --- |
| Initial dashboard load after city resolution | < 2.5 seconds |
| Search suggestions after eligible query | < 500 ms |
| Cached weather reuse window | 10–15 minutes |
