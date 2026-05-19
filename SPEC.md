# Weather Web App Spec

Date: 2026-05-19

Status: Draft

## Executive Summary

Build a basic demo weather web app for general users.

The product should let users quickly view weather information for cities around
the world from a browser without creating an account. The MVP should support
Vietnamese and English, work well on mobile, use Open-Meteo as the weather data
provider, and resolve the initial city through browser geolocation, the last
selected city stored in the browser, or a Hanoi fallback.

The implementation direction is a simple full-stack Next.js app using React and
TypeScript, with frontend and backend concerns kept inside one codebase.

## Problem & Opportunity

People often want fast weather information without setup friction, account
creation, or a complex interface.

This project is an opportunity to create a simple, globally usable weather app
that demonstrates:

- Fast location-based weather lookup.
- Clear city search with autocomplete.
- Useful current, hourly, and daily weather views.
- A bilingual mobile-friendly weather experience.
- Reasonable resilience when optional or secondary data fails.

## Target Users

- General users.
- Users who want weather information without login or onboarding.
- Users on mobile devices who need a quick and readable weather dashboard.
- Vietnamese-speaking and English-speaking users.

## User Stories

- As a first-time visitor, I want the app to ask for my location so I can see
  weather for my current city immediately.
- As a visitor who denies location permission, I want the app to fall back to
  my most recent shared city or Hanoi and show a small notice so the app still
  feels understandable.
- As a user, I want to search for cities with autocomplete so I can switch
  locations quickly.
- As a user, I want current, hourly, and daily weather in one place so I can
  understand both immediate and upcoming conditions.
- As a user, I want weather icons and concrete metrics so I can scan the page
  quickly.
- As a bilingual user, I want the app to support Vietnamese and English,
  including a manual language switcher.
- As a user, I want the app to show cached weather with a stale notice if a new
  forecast request fails.

## MVP Scope

- Web app only.
- No login or account system.
- Worldwide city coverage.
- Initial city resolution based on browser geolocation, the last selected city
  stored in the browser, or Hanoi fallback.
- City switching through search only.
- Search autocomplete powered by geocoding results.
- Search autocomplete activates after 3 typed characters.
- Search suggestions should prioritize city-name matches; when multiple
  candidates are similarly relevant, display country information clearly and
  order the remaining results by country name alphabetically.
- Language support for Vietnamese and English.
- Manual language switcher in MVP.
- Current weather view.
- Hourly forecast view.
- Daily forecast view.
- Weather-appropriate condition icons.
- Optional air quality display when AQI data is available.
- Dashboard sections:
  1. Location Header.
  2. Current Weather Hero.
  3. Key Metrics Grid.
  4. Hourly Forecast Horizontal Cards.
  5. Daily Forecast.
  6. Optional AQI Card.
- Use cards and lists in MVP to keep scope small. Do not require advanced chart
  rendering in the first version, even though the hourly section may evolve
  into a chart later.

MVP weather fields for the current view:

- Temperature.
- Feels like.
- RealFeel Shade.
- Heat index.
- Humidity.
- Precipitation.
- Weather code.
- Weather icon.
- Cloud cover.
- Pressure.
- Wind speed.
- Wind direction.
- Wind gust.
- `is_day`.

MVP weather fields for the hourly view:

- Time.
- Temperature.
- Feels like.
- Humidity.
- Precipitation probability.
- Precipitation.
- Weather code.
- Weather icon.
- Cloud cover.
- Visibility.
- Wind speed.
- Wind direction.
- UV index.
- Pressure.

MVP weather fields for the daily view:

- Date.
- Weather code.
- Weather icon.
- Minimum temperature.
- Maximum temperature.
- Sunrise.
- Sunset.
- UV max.
- Precipitation sum.
- Precipitation probability.
- Maximum wind speed.
- Maximum wind gust.
- Dominant wind direction.

MVP air quality details when available:

- Overall AQI value.
- AQI label.
- PM2.5.
- PM10.
- NO2.
- O3.
- Additional pollutant metrics when reliably available from the selected API.

## Out-of-Scope

- Native mobile apps.
- Login, accounts, or user profiles.
- Social features.
- Personalized recommendations.
- Weather alerts requiring custom notification delivery.
- Advanced maps or radar visualizations.
- Advanced chart-heavy analytics beyond simple cards and lists.
- Multi-provider aggregation in MVP.
- AQI as a blocking dependency for the main dashboard.

## Core Product Flows

Flow 1: First app load.

1. The app opens.
2. If browser geolocation is available, the app asks for permission.
3. If permission is granted, the app resolves the current city from the user's
   location and loads weather data.
4. If permission is denied or unavailable, the app shows a small notice and
   checks for the most recent browser-selected city.
5. If a recent city exists, the app loads weather for that city.
6. If no recent city exists, the app loads weather for Hanoi, Vietnam.

Flow 2: City search.

1. The user opens search.
2. The app waits until at least 3 characters are entered.
3. The app requests autocomplete suggestions.
4. The app shows city suggestions with enough location context to disambiguate
   similar names.
5. When multiple suggestions are similarly relevant, the app orders them by
   country name alphabetically.
6. If no city is found, the app shows a short neutral message with a light hint
   to refine the query.
7. The user selects a city.
8. The app loads current, hourly, and daily weather for the selected city.
9. The selected city becomes the most recent browser-selected city for future
   fallback use.

Flow 3: Language switching.

1. The app defaults to the browser language when it is Vietnamese or English.
2. If the browser language is neither Vietnamese nor English, the app defaults
   to English.
3. The user can manually switch between Vietnamese and English.
4. The selected language is stored locally for the next visit.

Flow 4: Forecast failure with cached fallback.

1. The app requests weather data for the resolved or selected city.
2. If the request succeeds, the app updates the dashboard and refreshes the
   cached weather payload.
3. If the request fails and a recent cached payload exists, the app shows the
   cached weather data with a stale notice.
4. If the request fails and no cached payload exists, the app shows a clear
   error state for the weather section.

Flow 5: Optional AQI loading.

1. After the main weather payload loads, the app may request AQI data
   separately for the same location.
2. The AQI request must not block the main weather dashboard.
3. If the AQI request succeeds, the app renders AQI details inside the AQI
   card.
4. If the AQI request fails or returns no usable data, the app shows an
   unavailable state only inside the AQI card.

## Weather Data Strategy

### Internal Route Plan

- `GET /api/weather?lat=...&lon=...&timezone=...`
- `GET /api/search?q=...`
- `GET /api/air-quality?lat=...&lon=...&timezone=...`
- MVP does not require authentication or route versioning.

### Provider Usage

- Primary provider: Open-Meteo.
- Use Open-Meteo Forecast API for current, hourly, and daily weather data.
- Use Open-Meteo Geocoding API for city search and autocomplete.
- Use Open-Meteo Air Quality API only as optional supporting data.
- AQI must not block the weather dashboard.
- AQI should be fetched separately after the main weather payload has loaded.
- If AQI data is unavailable, the UI should show an unavailable state instead
  of breaking the main weather experience.
- Weather icons should be derived from the returned weather condition data.

### API Contract Direction

- Search request input: query text with at least 3 characters.
- Search request output: a normalized list of candidate cities with name,
  admin area when available, country, latitude, longitude, and timezone.
- Search result display format should be `City, Admin Area, Country` when
  `adminArea` exists, or `City, Country` when it does not.
- Forecast request input: latitude, longitude, timezone, and the required
  current, hourly, and daily field lists.
- Forecast request output: one normalized weather payload that the UI can use
  without direct dependency on raw provider field naming.
- Forecast responses should not include AQI data in the same payload for MVP.
- Air quality request input: latitude, longitude, and the selected AQI fields.
- Air quality request output: a normalized optional AQI snapshot that can be
  rendered independently from the main forecast payload.

### Pseudo-TypeScript API Types

```ts
type ApiError = {
  error: {
    code:
      | 'BAD_REQUEST'
      | 'VALIDATION_ERROR'
      | 'UPSTREAM_ERROR'
      | 'NOT_FOUND'
      | 'INTERNAL_ERROR'
    message: string
    details?: Record<string, string | number | boolean | null>
  }
}

type ApiSuccess<T> = {
  data: T
  meta?: {
    isStale?: false
    source?: 'live'
  }
}

type WeatherLocation = {
  name: string
  adminArea: string | null
  country: string
  countryCode: string | null
  latitude: number
  longitude: number
  timezone: string
}

type CurrentWeather = {
  observedAt: string
  temperatureC: number
  feelsLikeC: number
  realFeelShadeC: number | null
  heatIndexC: number | null
  humidityPct: number
  precipitationMm: number
  weatherCode: number | string
  iconKey: string
  cloudCoverPct: number
  pressureHpa: number
  windSpeedKph: number
  windDirectionDeg: number
  windGustKph: number
  isDay: boolean
}

type HourlyForecastPoint = {
  time: string
  temperatureC: number
  feelsLikeC: number
  humidityPct: number
  precipitationProbabilityPct: number
  precipitationMm: number
  weatherCode: number | string
  iconKey: string
  cloudCoverPct: number
  visibilityM: number | null
  windSpeedKph: number
  windDirectionDeg: number
  uvIndex: number | null
  pressureHpa: number | null
}

type DailyForecastPoint = {
  date: string
  weatherCode: number | string
  iconKey: string
  minTemperatureC: number
  maxTemperatureC: number
  sunrise: string | null
  sunset: string | null
  uvIndexMax: number | null
  precipitationSumMm: number | null
  precipitationProbabilityPct: number | null
  maxWindSpeedKph: number | null
  maxWindGustKph: number | null
  dominantWindDirectionDeg: number | null
}

type AirQualitySnapshot = {
  observedAt: string
  aqiValue: number | null
  aqiLabel: string | null
  pm2_5: number | null
  pm10: number | null
  no2: number | null
  o3: number | null
  additionalPollutants?: Record<string, number | null>
  unavailableReason: string | null
}

type WeatherDashboardPayload = {
  location: WeatherLocation
  current: CurrentWeather
  hourly: HourlyForecastPoint[]
  daily: DailyForecastPoint[]
  airQuality: AirQualitySnapshot | null
  fetchedAt: string
  isStale: boolean
}

type SearchResponse = {
  results: WeatherLocation[]
}

type WeatherResponse = ApiSuccess<WeatherDashboardPayload>

type AirQualityResponse = ApiSuccess<AirQualitySnapshot | null>

type ClientStaleWeatherState = {
  data: WeatherDashboardPayload
  stale: {
    isStale: true
    source: 'cache'
    cachedAt: string
  }
}
```

Recommended response envelopes:

- Search success response:

```json
{
  "results": []
}
```

- Weather success response:

```json
{
  "data": {},
  "meta": {
    "isStale": false,
    "source": "live"
  }
}
```

- AQI success response:

```json
{
  "data": null
}
```

- Shared error response:

```json
{
  "error": {
    "code": "UPSTREAM_ERROR",
    "message": "Unable to load upstream weather data."
  }
}
```

- Client-side stale fallback state example:

```json
{
  "data": {},
  "stale": {
    "isStale": true,
    "source": "cache",
    "cachedAt": "2026-05-19T10:00:00.000Z"
  }
}
```

### Route Contracts

#### `GET /api/search?q=`

- Query params:
  - `q`: required string.
- Validation rules:
  - Trim surrounding whitespace before validation.
  - Reject requests where `q` has fewer than 3 meaningful characters.
  - Reject requests where `q` is missing or empty.
- Success response:
  - `SearchResponse`
  - `results` contains normalized `WeatherLocation[]`.
  - Each result should be display-ready for `City, Admin Area, Country` or
    `City, Country` formatting.
- Error response:
  - `ApiError`
  - Use `VALIDATION_ERROR` when `q` is too short.
  - Use `UPSTREAM_ERROR` when geocoding cannot be loaded.
- Fallback behavior:
  - No cache fallback is required for search in MVP.
  - If no matches exist, return a successful empty `results` array rather than
    an error.

Example request:

```txt
GET /api/search?q=han
```

Example success response:

```json
{
  "results": [
    {
      "name": "Hanoi",
      "adminArea": null,
      "country": "Vietnam",
      "countryCode": "VN",
      "latitude": 21.0245,
      "longitude": 105.8412,
      "timezone": "Asia/Bangkok"
    },
    {
      "name": "Hanau",
      "adminArea": "Hesse",
      "country": "Germany",
      "countryCode": "DE",
      "latitude": 50.1342,
      "longitude": 8.9142,
      "timezone": "Europe/Berlin"
    }
  ]
}
```

Example empty response:

```json
{
  "results": []
}
```

Example validation error response:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Search query must contain at least 3 characters.",
    "details": {
      "q": "ha"
    }
  }
}
```

Example upstream error response:

```json
{
  "error": {
    "code": "UPSTREAM_ERROR",
    "message": "Unable to load city suggestions from the geocoding provider."
  }
}
```

#### `GET /api/weather?lat=&lon=&timezone=`

- Query params:
  - `lat`: required numeric latitude.
  - `lon`: required numeric longitude.
  - `timezone`: required canonical timezone string.
- Validation rules:
  - `lat` must parse as a number between `-90` and `90`.
  - `lon` must parse as a number between `-180` and `180`.
  - `timezone` must be present and non-empty.
  - Requests should be rejected when any required param is missing or invalid.
- Success response:
  - `WeatherResponse`
  - `data` contains a normalized `WeatherDashboardPayload`.
  - `meta.source` should be `live` when the upstream request succeeds normally.
- Error response:
  - `ApiError`
  - Use `VALIDATION_ERROR` for invalid coordinates or missing timezone.
  - Use `UPSTREAM_ERROR` when forecast retrieval fails.
- Fallback behavior:
  - The route does not return cached or stale weather in MVP.
  - Client-side stale fallback is derived in `AppShell.tsx` after route failure
    when a valid cached payload exists in browser storage.
  - If no valid cached payload exists, the UI should show the weather error
    state.

Example request:

```txt
GET /api/weather?lat=21.0245&lon=105.8412&timezone=Asia%2FBangkok
```

Example success response:

```json
{
  "data": {
    "location": {
      "name": "Hanoi",
      "adminArea": null,
      "country": "Vietnam",
      "countryCode": "VN",
      "latitude": 21.0245,
      "longitude": 105.8412,
      "timezone": "Asia/Bangkok"
    },
    "current": {
      "observedAt": "2026-05-19T10:00:00.000Z",
      "temperatureC": 31.2,
      "feelsLikeC": 36.1,
      "realFeelShadeC": 33.4,
      "heatIndexC": 37.2,
      "humidityPct": 68,
      "precipitationMm": 0,
      "weatherCode": 2,
      "iconKey": "partly-cloudy-day",
      "cloudCoverPct": 45,
      "pressureHpa": 1007,
      "windSpeedKph": 14.8,
      "windDirectionDeg": 135,
      "windGustKph": 24.1,
      "isDay": true
    },
    "hourly": [
      {
        "time": "2026-05-19T11:00:00.000Z",
        "temperatureC": 32.0,
        "feelsLikeC": 36.8,
        "humidityPct": 65,
        "precipitationProbabilityPct": 20,
        "precipitationMm": 0,
        "weatherCode": 2,
        "iconKey": "partly-cloudy-day",
        "cloudCoverPct": 40,
        "visibilityM": 10000,
        "windSpeedKph": 16.2,
        "windDirectionDeg": 140,
        "uvIndex": 8.1,
        "pressureHpa": 1006
      }
    ],
    "daily": [
      {
        "date": "2026-05-19",
        "weatherCode": 2,
        "iconKey": "partly-cloudy-day",
        "minTemperatureC": 26.4,
        "maxTemperatureC": 33.1,
        "sunrise": "2026-05-19T05:18:00.000Z",
        "sunset": "2026-05-19T18:27:00.000Z",
        "uvIndexMax": 9.2,
        "precipitationSumMm": 0.4,
        "precipitationProbabilityPct": 25,
        "maxWindSpeedKph": 21.0,
        "maxWindGustKph": 29.5,
        "dominantWindDirectionDeg": 145
      }
    ],
    "airQuality": null,
    "fetchedAt": "2026-05-19T10:00:02.000Z",
    "isStale": false
  },
  "meta": {
    "isStale": false,
    "source": "live"
  }
}
```

Client-side stale fallback state example:

```json
{
  "data": {
    "location": {
      "name": "Hanoi",
      "adminArea": null,
      "country": "Vietnam",
      "countryCode": "VN",
      "latitude": 21.0245,
      "longitude": 105.8412,
      "timezone": "Asia/Bangkok"
    },
    "current": {
      "observedAt": "2026-05-19T09:45:00.000Z",
      "temperatureC": 30.8,
      "feelsLikeC": 35.7,
      "realFeelShadeC": 32.9,
      "heatIndexC": 36.4,
      "humidityPct": 70,
      "precipitationMm": 0,
      "weatherCode": 2,
      "iconKey": "partly-cloudy-day",
      "cloudCoverPct": 43,
      "pressureHpa": 1008,
      "windSpeedKph": 13.4,
      "windDirectionDeg": 132,
      "windGustKph": 22.0,
      "isDay": true
    },
    "hourly": [],
    "daily": [],
    "airQuality": null,
    "fetchedAt": "2026-05-19T09:45:05.000Z",
    "isStale": true
  },
  "stale": {
    "isStale": true,
    "source": "cache",
    "cachedAt": "2026-05-19T09:45:05.000Z"
  }
}
```

This example represents client-derived UI state after a live `/api/weather`
failure, not a server response body.

Example validation error response:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Latitude, longitude, and timezone are required.",
    "details": {
      "lat": "invalid",
      "lon": "105.8412",
      "timezone": ""
    }
  }
}
```

Example upstream error response:

```json
{
  "error": {
    "code": "UPSTREAM_ERROR",
    "message": "Unable to load forecast data."
  }
}
```

#### `GET /api/air-quality?lat=&lon=&timezone=`

- Query params:
  - `lat`: required numeric latitude.
  - `lon`: required numeric longitude.
  - `timezone`: required canonical timezone string for consistency with weather
    requests.
- Validation rules:
  - `lat` must parse as a number between `-90` and `90`.
  - `lon` must parse as a number between `-180` and `180`.
  - `timezone` must be present and non-empty.
- Success response:
  - `AirQualityResponse`
  - `data` contains `AirQualitySnapshot` when AQI data is available.
  - `data` may be `null` when AQI is unavailable but the request itself is still
    handled cleanly.
- Error response:
  - `ApiError`
  - Use `VALIDATION_ERROR` for invalid coordinates or missing timezone.
  - Use `UPSTREAM_ERROR` only when the route cannot produce a clean handled AQI
    result.
- Fallback behavior:
  - AQI must not block the dashboard.
  - When upstream AQI data is unavailable, prefer returning a handled success
    response with `data: null` or an `AirQualitySnapshot` with an
    `unavailableReason` rather than failing the main experience.

Example request:

```txt
GET /api/air-quality?lat=21.0245&lon=105.8412&timezone=Asia%2FBangkok
```

Example success response:

```json
{
  "data": {
    "observedAt": "2026-05-19T10:00:00.000Z",
    "aqiValue": 74,
    "aqiLabel": "Moderate",
    "pm2_5": 28.4,
    "pm10": 42.1,
    "no2": 14.2,
    "o3": 36.7,
    "additionalPollutants": {
      "so2": 3.1,
      "co": 0.5
    },
    "unavailableReason": null
  },
  "meta": {
    "isStale": false,
    "source": "live"
  }
}
```

Example handled unavailable response:

```json
{
  "data": {
    "observedAt": "2026-05-19T10:00:00.000Z",
    "aqiValue": null,
    "aqiLabel": null,
    "pm2_5": null,
    "pm10": null,
    "no2": null,
    "o3": null,
    "unavailableReason": "Air quality data is not available for this location right now."
  },
  "meta": {
    "isStale": false,
    "source": "live"
  }
}
```

Example validation error response:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Latitude, longitude, and timezone are required.",
    "details": {
      "lat": "91",
      "lon": "105.8412",
      "timezone": "Asia/Bangkok"
    }
  }
}
```

Example upstream error response:

```json
{
  "error": {
    "code": "UPSTREAM_ERROR",
    "message": "Unable to load air quality data."
  }
}
```

### Route State Rules Matrix

#### `/api/search`

- Idle state:
  - Do not call the route until the user has entered at least 3 meaningful
    characters.
- Loading state:
  - Trigger after the 3-character threshold and debounce delay are satisfied.
  - UI should show lightweight search-loading feedback near the input.
- Success state:
  - Return `SearchResponse` with one or more normalized `WeatherLocation`
    results.
- Empty state:
  - Return `SearchResponse` with `results: []`.
  - UI should show a neutral no-results hint, not an error state.
- Validation error state:
  - Return `ApiError` with `VALIDATION_ERROR` when `q` is missing, empty, or too
    short.
  - Client should normally avoid this state by not calling the route early.
- Upstream error state:
  - Return `ApiError` with `UPSTREAM_ERROR` when geocoding cannot be completed.
  - UI should show a compact search-specific failure message and allow retry by
    continued typing.
- Fallback state:
  - No cached or stale search fallback is required in MVP.

#### `/api/weather`

- Idle state:
  - Wait until a valid resolved location is available.
- Loading state:
  - Trigger after location resolution or city selection.
  - UI should show dashboard loading placeholders for weather-owned sections.
- Success state:
  - Return `WeatherResponse` with live normalized weather data.
  - `meta.source` should be `live` and `meta.isStale` should be `false`.
- Validation error state:
  - Return `ApiError` with `VALIDATION_ERROR` for missing or invalid `lat`,
    `lon`, or `timezone`.
  - UI should treat this as a hard weather failure for the current request.
- Upstream error state:
  - Return `ApiError` with `UPSTREAM_ERROR` when live retrieval fails.
  - UI should show weather-section error states instead of partial invented data
    when no valid client cache is available.
- Client-derived stale state:
  - Stale state is derived client-side in `AppShell.tsx` after route failure and
    valid `localStorage` cache lookup.
  - Cached weather is the only MVP fallback and must respect the short cache
    window.

#### `/api/air-quality`

- Idle state:
  - Do not start until the weather location is already known and the main
    dashboard can render independently.
- Loading state:
  - AQI loading should happen after or alongside completed weather rendering,
    without blocking the main dashboard.
- Success state:
  - Return `AirQualityResponse` with a populated `AirQualitySnapshot` when AQI
    data is available.
- Unavailable state:
  - Return handled success with `data: null` or an `AirQualitySnapshot` carrying
    `unavailableReason` when AQI cannot be provided cleanly.
  - UI should keep this state isolated to the AQI card.
- Validation error state:
  - Return `ApiError` with `VALIDATION_ERROR` for missing or invalid `lat`,
    `lon`, or `timezone`.
- Upstream error state:
  - Return `ApiError` with `UPSTREAM_ERROR` only when the route cannot produce a
    clean handled unavailable response.
- Fallback state:
  - No stale cache fallback is required for AQI in MVP.

### Normalized Data Models

The normalized models listed above are the canonical app-facing shapes for MVP.

`UserPreferences`

- `language`: `vi` or `en`.
- `lastSelectedCity`: serialized `WeatherLocation`.
- `lastWeatherUpdatedAt`: timestamp of the cached weather payload.

### Browser Storage and Cache Rules

- Store `lastSelectedCity` in `localStorage`.
- Store the chosen language in `localStorage`.
- Store the last successful weather payload in `localStorage`.
- Preferred storage keys:
  - `weather.lastSelectedCity`
  - `weather.language`
  - `weather.lastSuccessfulWeatherPayload`
- Apply a short weather cache window of 10 to 15 minutes.
- Reuse cached weather only as a fallback or short-term performance aid.
- Debounce search requests and do not call geocoding on every keystroke.

### Field Formatting Rules

- General formatting principles:
  - Use the selected app language for visible labels and status text.
  - Use the resolved location timezone for weather-related time displays.
  - Keep formatting compact and scan-friendly on mobile.
  - Avoid excessive decimal precision in the UI.

- Location formatting:
  - Format resolved search and header locations as `City, Admin Area, Country`
    when `adminArea` exists.
  - Format as `City, Country` when `adminArea` is missing or empty.
  - Never show latitude and longitude in the main user-facing dashboard.

- Temperature formatting:
  - Display all temperatures in degrees Celsius for MVP.
  - Round displayed temperatures to the nearest whole number in the main UI.
  - Preserve source decimals internally when needed for calculations or mapping.
  - Format temperature values as, for example, `31°C`.

- Wind formatting:
  - Display wind speeds and gusts in `km/h`.
  - Round displayed wind values to the nearest whole number.
  - Convert `windDirectionDeg` into a short compass label such as `N`, `NE`,
    `E`, `SE`, `S`, `SW`, `W`, or `NW`.
  - When useful, wind rows may display both compass label and degree value, but
    the compass label should be primary in the UI.

- Pressure formatting:
  - Display pressure in `hPa`.
  - Round displayed pressure to the nearest whole number.

- Humidity and cloud cover formatting:
  - Display humidity and cloud cover as integer percentages.
  - Format as, for example, `68%`.

- Precipitation formatting:
  - Display precipitation amount in `mm`.
  - Display precipitation probability as integer percentages.
  - Use up to 1 decimal place for precipitation amount when needed; whole
    numbers are preferred when precision is not meaningful.

- Visibility formatting:
  - Display visibility in `km` for user-facing UI.
  - Convert from meters when the normalized model stores `visibilityM`.
  - Use up to 1 decimal place when needed, otherwise show a whole number.

- UV formatting:
  - Display UV values as numeric values with up to 1 decimal place.
  - UV labels may be added later, but MVP only requires the numeric value.

- Date formatting:
  - Format daily forecast dates using the selected language and the resolved
    location timezone.
  - Prefer compact weekday-first formatting in the daily list, for example
    `Tue, 19 May` in English.
  - Vietnamese formatting should follow a natural local reading order rather
    than mirroring English word order exactly.

- Time formatting:
  - Format hourly times in the resolved location timezone.
  - Use 24-hour formatting in Vietnamese.
  - English may use either 24-hour or 12-hour formatting, but the product
    should choose one pattern consistently across the app.
  - Sunrise, sunset, observed-at, and refresh times should use short local time
    formatting.

- Weather condition formatting:
  - Derive visible condition labels from normalized weather codes.
  - Condition labels should be short and easy to scan.
  - Weather icons must map consistently from the same normalized condition logic
    used for labels.

### Weather Icon Mapping Contract

- The app should normalize provider weather codes into a stable internal
  condition mapping before rendering labels or icons.
- `iconKey` is the canonical UI-facing identifier and must be derived from the
  same normalized weather condition logic used for human-readable labels.
- Current and hourly weather may use day or night icon variants when `isDay` is
  available.
- Daily weather should use a neutral or daytime-oriented icon variant because a
  single day row represents a summarized outlook.
- If a provider weather code cannot be mapped cleanly, use `unknown` as the
  fallback `iconKey` and a short generic condition label.

Normalized weather code mapping for MVP:

- Open-Meteo `0`
  - normalized condition: clear
  - day icon key: `clear-day`
  - night icon key: `clear-night`
  - default label: `Clear`
- Open-Meteo `1`
  - normalized condition: mostly-clear
  - day icon key: `mostly-clear-day`
  - night icon key: `mostly-clear-night`
  - default label: `Mostly clear`
- Open-Meteo `2`
  - normalized condition: partly-cloudy
  - day icon key: `partly-cloudy-day`
  - night icon key: `partly-cloudy-night`
  - default label: `Partly cloudy`
- Open-Meteo `3`
  - normalized condition: cloudy
  - icon key: `cloudy`
  - default label: `Cloudy`
- Open-Meteo `45`, `48`
  - normalized condition: fog
  - icon key: `fog`
  - default label: `Fog`
- Open-Meteo `51`, `53`, `55`
  - normalized condition: drizzle
  - icon key: `drizzle`
  - default label: `Drizzle`
- Open-Meteo `56`, `57`
  - normalized condition: freezing-drizzle
  - icon key: `freezing-drizzle`
  - default label: `Freezing drizzle`
- Open-Meteo `61`, `63`, `65`
  - normalized condition: rain
  - icon key: `rain`
  - default label: `Rain`
- Open-Meteo `66`, `67`
  - normalized condition: freezing-rain
  - icon key: `freezing-rain`
  - default label: `Freezing rain`
- Open-Meteo `71`, `73`, `75`, `77`
  - normalized condition: snow
  - icon key: `snow`
  - default label: `Snow`
- Open-Meteo `80`, `81`, `82`
  - normalized condition: rain-showers
  - icon key: `rain-showers`
  - default label: `Rain showers`
- Open-Meteo `85`, `86`
  - normalized condition: snow-showers
  - icon key: `snow-showers`
  - default label: `Snow showers`
- Open-Meteo `95`
  - normalized condition: thunderstorm
  - icon key: `thunderstorm`
  - default label: `Thunderstorm`
- Open-Meteo `96`, `99`
  - normalized condition: thunderstorm-hail
  - icon key: `thunderstorm-hail`
  - default label: `Thunderstorm with hail`
- Any unmapped code
  - normalized condition: unknown
  - icon key: `unknown`
  - default label: `Unavailable`

Icon selection rules:

- Use day or night variants only when the normalized condition supports them and
  `isDay` is available.
- For conditions such as rain, snow, fog, drizzle, and thunderstorm, use a
  single condition-specific icon key unless later design work requires day/night
  variants.
- Do not allow label mapping and icon mapping to diverge for the same weather
  code.
- The same weather code should always produce the same normalized condition in
  all routes and UI sections.

Label rules:

- Condition labels should stay short enough to fit compact mobile layouts.
- Translations should map from normalized condition keys, not directly from raw
  provider weather codes.
- If the UI needs a shorter fallback label for space-constrained areas, it
  should still come from the same normalized condition family.

- AQI formatting:
  - Display AQI as a primary numeric value when available.
  - Display a human-readable AQI label next to or below the numeric value.
  - AQI label mapping for MVP should follow a simple normalized scale:
    - `0-50`: `Good`
    - `51-100`: `Moderate`
    - `101-150`: `Unhealthy for Sensitive Groups`
    - `151-200`: `Unhealthy`
    - `201-300`: `Very Unhealthy`
    - `301+`: `Hazardous`
  - Pollutant values such as `PM2.5`, `PM10`, `NO2`, and `O3` should use up to
    1 decimal place when displayed.

- Refresh and stale formatting:
  - Use short relative or short absolute refresh text, such as `Updated 5 min
    ago` or a compact local time.
  - Stale notices should be concise and visible without overwhelming the main
    weather data.

- Null and unavailable formatting:
  - Do not display raw `null`, `undefined`, or placeholder schema terms.
  - For optional missing values inside populated sections, omit the field or use
    a short unavailable marker such as `Unavailable`.
  - For AQI-specific missing data, prefer a friendly unavailable message over a
    numeric placeholder.

### i18n Message Contract

- All user-facing UI copy should resolve through translation keys rather than
  hardcoded inline strings.
- MVP supports only `en` and `vi`.
- Message keys should be stable, implementation-oriented identifiers that map to
  short UI copy.
- Dynamic values such as city name, refresh time, or retry context should be
  passed through interpolation values rather than string concatenation.
- Shared generic keys should be used where wording is intentionally identical;
  section-specific keys should be used where the user needs more precise
  context.

Recommended message key families:

- `common.*`
  - Reusable labels and short states.
- `location.*`
  - Location resolution, fallback, and geolocation notices.
- `search.*`
  - Search placeholder, loading, no-results, and error copy.
- `weather.*`
  - Main forecast loading, stale, and error copy.
- `aqi.*`
  - AQI loading, unavailable, and error copy.
- `status.*`
  - Generic stale, updated-at, unavailable, and retry-friendly messages.

Recommended interpolation values:

- `{city}` for resolved city names.
- `{country}` for country display names.
- `{time}` for short formatted local time.
- `{minutes}` for short relative time displays.
- `{query}` for search-specific feedback when needed.

Core generic message keys for MVP:

```txt
common.loading
common.unavailable
common.error
common.retry
common.updatedAt
status.staleData
status.lastUpdated
status.usingFallbackLocation
status.usingCachedWeather
```

Location message keys:

```txt
location.permissionPromptContext
location.permissionDeniedNotice
location.usingRecentCity
location.usingDefaultCity
location.unresolvedError
```

Search message keys:

```txt
search.placeholder
search.loading
search.empty
search.refineHint
search.validationTooShort
search.upstreamError
```

Weather message keys:

```txt
weather.loading
weather.error
weather.staleNotice
weather.current.unavailable
weather.hourly.unavailable
weather.daily.unavailable
```

AQI message keys:

```txt
aqi.loading
aqi.unavailable
aqi.error
aqi.unavailableForLocation
```

Section-level copy intent rules:

- `Location Header`
  - Should use short explanatory notices for geolocation denied, recent-city
    fallback, default-city fallback, and stale weather context.
- `Current Weather Hero`
  - Should use concise loading and unavailable copy because this area is visually
    prominent.
- `Key Metrics Grid`
  - Should prefer omission of missing optional values over noisy unavailable
    text on every metric card.
- `Hourly Forecast Horizontal Cards`
  - Should use a short section-level unavailable message, not per-card errors.
- `Daily Forecast`
  - Should use a short section-level unavailable message, not empty decorative
    rows.
- `Optional AQI Card`
  - Should use friendly unavailable wording because AQI is optional and should
    not feel like a broken core feature.

State-message rules:

- Loading messages should be short and optional when skeletons already carry the
  state visually.
- Empty messages should be neutral and informative, especially for search.
- Error messages should describe the failed domain without exposing raw provider
  details.
- Stale messages should clearly communicate that cached weather is being shown.
- Unavailable messages should distinguish between optional missing data and hard
  failures.

Copy consistency rules:

- The same state in the same domain should use the same translation key across
  all pages and components.
- Weather condition labels should come from normalized condition translation
  keys, not inline strings.
- AQI labels such as `Good` and `Moderate` should also be localizable through
  translation keys even if the numeric thresholds stay fixed.
- Translation strings should stay concise enough for narrow mobile layouts.

Fallback behavior for missing translations:

- If a requested language key is missing in Vietnamese, fall back to the English
  key.
- Missing translation keys should never render the raw storage key in the final
  user-facing UI.
- If both translated strings are unavailable for a non-critical optional message,
  prefer a short generic fallback such as `Unavailable`.

## UX / UI Direction

- Clean and minimal visual direction.
- Fast-scanning layout with weather information prioritized over decoration.
- Strong readability on phone-sized screens.
- Responsive layout that also works on desktop.
- Clear visual separation between current, hourly, daily, and AQI sections.
- Weather icons should reinforce conditions without adding clutter.
- AQI should appear as a secondary data block because it is optional.

Dashboard section breakdown:

1. `Location Header`
   - Shows city name, country context, refresh context, and small status notices.
2. `Current Weather Hero`
   - Shows the main current condition, temperature, icon, and immediate summary.
3. `Key Metrics Grid`
   - Shows detailed current metrics such as feels like, RealFeel Shade, heat
     index, humidity, pressure, and wind information.
4. `Hourly Forecast Horizontal Cards`
   - Shows near-term forecast points in a horizontal scroll card format for
     MVP.
5. `Daily Forecast`
   - Shows day-level outlook in a simple list or stacked card layout.
6. `Optional AQI Card`
   - Shows AQI and pollutant details when available, or an unavailable state.

Dashboard section requirements:

### Location Header

- Input data model: `WeatherLocation`, `UserPreferences`, and dashboard response
  metadata such as `fetchedAt` and `isStale`.
Displayed fields in order:
1. City name.
2. Admin area when available.
3. Country.
4. Refresh or last-updated context.
5. Small status notice for geolocation denied, fallback usage, or stale data.
- Required fields: city name and country.
- Optional fields: admin area, refresh context, stale indicator, and fallback
  notices.
- Loading behavior: show a lightweight header skeleton or placeholder text for
  location and refresh context.
- Empty behavior: should not happen in a successful dashboard state; if location
  cannot be resolved, show a compact unresolved-location message.
- Error behavior: if location resolution fails entirely, show a short error
  message and do not pretend a city is known.
- Mobile-first layout notes: keep this section as a compact top block with the
  city on the first line and secondary context on a smaller second line.

### Current Weather Hero

- Input data model: `CurrentWeather` with supporting display context from
  `WeatherLocation`.
Displayed fields in order:
1. Weather icon.
2. Current temperature.
3. Short condition label derived from `weatherCode`.
4. Feels like temperature.
5. Day or night context derived from `isDay`.
6. Optional observed or refreshed time.
- Required fields: weather icon, current temperature, `weatherCode`, and
  `isDay`.
- Optional fields: feels like and observed time when they are available from
  the normalized payload.
- Loading behavior: show a prominent hero skeleton with reserved space for icon
  and temperature.
- Empty behavior: if current weather is missing but the rest of the dashboard
  exists, show a compact unavailable message inside the hero area.
- Error behavior: if the main forecast request fails and no cache exists, the
  hero should display the primary weather error state.
- Mobile-first layout notes: stack content vertically, keep the temperature most
  prominent, and avoid secondary metadata competing with the main reading.

### Key Metrics Grid

- Input data model: `CurrentWeather`.
Displayed fields in order:
1. RealFeel Shade.
2. Heat index.
3. Humidity.
4. Precipitation.
5. Pressure.
6. Wind speed.
7. Wind direction.
8. Wind gust.
9. Cloud cover.
- Required fields: humidity, pressure, wind speed, and wind direction.
- Optional fields: RealFeel Shade, heat index, precipitation, wind gust, and
  cloud cover.
- Loading behavior: show metric-card skeletons in the same grid structure used
  for loaded content.
- Empty behavior: if some optional metrics are unavailable, omit only those
  cards instead of collapsing the whole section.
- Error behavior: if current weather data is unavailable, hide metric cards and
  show a section-level unavailable message.
- Mobile-first layout notes: use a 2-column compact card grid on small screens
  with concise labels and values that do not wrap excessively.

### Hourly Forecast Horizontal Cards

- Input data model: array of `HourlyForecastPoint`.
Displayed fields in order for each card:
1. Time.
2. Weather icon.
3. Temperature.
4. Feels like.
5. Precipitation probability.
6. Precipitation.
7. Humidity.
8. Wind speed.
9. Wind direction.
10. UV index.
11. Optional visibility.
12. Optional pressure.
- Required fields: time, weather icon, temperature, precipitation probability,
  wind speed, and wind direction.
- Optional fields: feels like, precipitation amount, humidity, UV index,
  visibility, and pressure.
- Loading behavior: show a horizontal row of loading cards so the final layout
  is predictable.
- Empty behavior: if no hourly points are returned, show a short message that
  hourly forecast data is unavailable.
- Error behavior: if the main forecast payload fails, this section should follow
  the same weather error or stale-cache behavior as the rest of the dashboard.
- Mobile-first layout notes: use touch-friendly horizontally scrollable cards
  with a compact width and consistent field order in every card.

### Daily Forecast

- Input data model: array of `DailyForecastPoint`.
Displayed fields in order for each day row or card:
1. Date.
2. Weather icon.
3. Minimum and maximum temperature.
4. Precipitation probability.
5. Precipitation sum.
6. Sunrise.
7. Sunset.
8. Maximum wind speed.
9. Maximum wind gust.
10. Dominant wind direction.
11. UV max.
- Required fields: date, weather icon, minimum temperature, and maximum
  temperature.
- Optional fields: precipitation, sunrise, sunset, wind, and UV details.
- Loading behavior: show stacked loading rows or cards matching the final daily
  layout.
- Empty behavior: if daily data is unavailable, show a clear section-level
  unavailable message rather than an empty list.
- Error behavior: follow the main forecast error or stale-cache state and do
  not invent day entries.
- Mobile-first layout notes: use vertically stacked rows or cards with the date
  and temperatures visible first, then secondary metrics underneath.

### Optional AQI Card

- Input data model: `AirQualitySnapshot | null`.
Displayed fields in order:
1. AQI value.
2. AQI label.
3. PM2.5.
4. PM10.
5. NO2.
6. O3.
7. Additional pollutant metrics when available.
8. Unavailable reason when AQI data cannot be shown.
- Required fields: none for the main dashboard to function; if AQI data exists,
  AQI value or label should appear first.
- Optional fields: all pollutant metrics beyond the primary AQI summary.
- Loading behavior: allow delayed or independent loading after the main weather
  content is already visible.
- Empty behavior: if AQI is not returned, show a neutral unavailable state in
  the AQI card only.
- Error behavior: AQI errors must stay isolated to this card and must not
  replace the main weather content.
- Mobile-first layout notes: keep the AQI card visually secondary, use compact
  pollutant rows, and avoid pushing core weather information below the fold.

### Dashboard State Rules Matrix

#### Location Header

- Loading state:
  - Show location placeholder text or skeleton.
- Live success state:
  - Show resolved city context and latest refresh text.
- Fallback success state:
  - Show the resolved fallback city and a small notice explaining fallback use.
- Stale state:
  - Keep the location visible and add a stale-data notice in secondary text.
- Empty state:
  - Use only when location resolution truly failed before weather could load.
- Error state:
  - Show a compact unresolved-location error without fake location values.

#### Current Weather Hero

- Loading state:
  - Show hero skeleton for icon, temperature, and summary.
- Live success state:
  - Show the required current-weather fields in hero priority order.
- Stale state:
  - Render the same hero data with a visible stale indicator, but do not reduce
    content density.
- Partial state:
  - If optional values like feels-like or observed time are missing, omit only
    those values.
- Empty state:
  - Use only when current weather is absent from an otherwise handled payload.
- Error state:
  - Show the main weather failure message when no live or stale payload exists.

#### Key Metrics Grid

- Loading state:
  - Show metric-card skeletons in the final grid footprint.
- Live success state:
  - Show required metrics first, then optional metrics in the documented order.
- Stale state:
  - Render values normally and rely on parent dashboard stale messaging rather
    than duplicating warnings in every card.
- Partial state:
  - Drop missing optional metric cards individually without collapsing the whole
    section.
- Empty state:
  - Use when no current metrics can be shown from the payload.
- Error state:
  - Replace the grid with one section-level unavailable message.

#### Hourly Forecast Horizontal Cards

- Loading state:
  - Show a horizontally scrollable row of placeholder cards.
- Live success state:
  - Show hourly cards in chronological order.
- Stale state:
  - Keep card ordering and fields unchanged; mark the broader dashboard as stale
    rather than relabeling every card.
- Partial state:
  - If optional hourly fields are missing, keep the cards and omit only missing
    optional rows.
- Empty state:
  - Show a short hourly-unavailable message when no hourly points are returned.
- Error state:
  - Follow the main weather error state if no usable weather payload exists.

#### Daily Forecast

- Loading state:
  - Show stacked daily placeholders matching the final list layout.
- Live success state:
  - Show daily entries in chronological order from nearest day forward.
- Stale state:
  - Keep daily entries visible and rely on the shared stale notice pattern.
- Partial state:
  - If optional sunrise, UV, precipitation, or wind values are missing, keep the
    day row and omit only those values.
- Empty state:
  - Show a clear daily-unavailable message when no daily entries are returned.
- Error state:
  - Follow the main weather error state if no usable weather payload exists.

#### Optional AQI Card

- Loading state:
  - Show a compact delayed-loading placeholder after the main dashboard is
    already visible.
- Live success state:
  - Show AQI summary first, then pollutant values in the documented order.
- Unavailable state:
  - Show an AQI-unavailable message or `unavailableReason` while preserving the
    rest of the dashboard.
- Partial state:
  - If some pollutant metrics are missing, keep the card and show only the
    available AQI fields.
- Empty state:
  - Treat `data: null` as a handled AQI-unavailable state rather than a global
    empty dashboard state.
- Error state:
  - Keep the failure isolated to the AQI card and do not escalate it to a page
    level error.

Loading, empty, and error states:

- While weather data is loading, show lightweight loading states for the main
  dashboard sections.
- If geolocation is denied, show a small explanatory notice instead of silently
  switching locations.
- If city search returns no results, show a short neutral message with a light
  refinement hint.
- If forecast data fails but cached weather exists, show cached data with a
  stale notice.
- If forecast data fails and no cache exists, show an explicit error state for
  the weather sections.
- If AQI fails, show an unavailable state only inside the AQI card.

## Architecture Options

Chosen architecture direction:

- Use Next.js with React and TypeScript.
- Use a simple full-stack Next.js architecture with frontend and backend in the
  same application.
- Use the Next.js App Router for the project structure.

Application responsibilities:

- Frontend UI layer:
  - `AppShell.tsx` owns location resolution, route fetching, browser storage
    reads and writes, stale fallback decisions, state transitions, and AQI
    follow-up loading.
  - `WeatherDashboard.tsx` renders normalized weather sections from props and
    state flags only.
  - Leaf components render individual sections without provider-specific logic.
- Backend route layer:
  - Provides app-owned API routes for forecast, search, and optional AQI.
  - Calls Open-Meteo endpoints.
  - Normalizes provider responses into app-friendly shapes.
  - Returns live data or `ApiError` only.
  - Centralizes request shaping and future provider replacement risk.
- Shared domain layer:
  - Defines normalized weather types.
  - Maps weather codes to icon keys and UI labels.
  - Encapsulates cache and stale-data rules.

Server and client boundary:

- Route handlers should own upstream fetching for weather, search, and AQI.
- AQI fetching should stay independent from weather fetching so the main
  dashboard can render first.
- `AppShell.tsx` is the orchestration root for location resolution, route
  fetching, browser storage usage, stale fallback decisions, state transitions,
  and AQI follow-up loading.
- `WeatherDashboard.tsx` is a render-only container that receives normalized
  data and state flags.
- `WeatherDashboard.tsx` must not fetch data, read browser storage, call
  Open-Meteo helpers, or decide fallback behavior.
- Client components should own local UI state, language switching, search box
  interaction, and browser storage usage through the orchestration layer.
- Shared utilities should own normalization, icon mapping, and stale-cache
  decisions.

Key design decisions:

- Keep the product as a single Next.js full-stack app.
- Use Open-Meteo as the only provider in MVP.
- Keep AQI optional and non-blocking.
- Persist only last selected city, chosen language, and last successful weather
  payload in browser storage.
- Keep stale weather fallback client-side only.
- Prefer compact cards and lists over advanced charting in MVP.

Suggested project structure:

```txt
src/
  app/
    page.tsx
    api/
      weather/
        route.ts
      search/
        route.ts
      air-quality/
        route.ts
  components/
    layout/
      AppShell.tsx
    location/
      LocationHeader.tsx
    search/
      CitySearchBox.tsx
      SearchResultsList.tsx
    weather/
      WeatherDashboard.tsx
      CurrentWeatherHero.tsx
      KeyMetricsGrid.tsx
      HourlyForecastCards.tsx
      DailyForecastList.tsx
    aqi/
      AqiCard.tsx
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

File Responsibility Matrix:

- `src/app/page.tsx`
  - App Router page entry.
  - Mounts `AppShell.tsx` and does not own weather orchestration logic.
- `src/app/api/search/route.ts`
  - Validates `q`.
  - Calls Open-Meteo geocoding helpers.
  - Returns normalized live search results or `ApiError`.
- `src/app/api/weather/route.ts`
  - Validates `lat`, `lon`, and `timezone`.
  - Calls Open-Meteo forecast helpers.
  - Returns normalized live weather payload or `ApiError`.
  - Must not read browser cache or return stale fallback payloads.
- `src/app/api/air-quality/route.ts`
  - Validates `lat`, `lon`, and `timezone`.
  - Calls Open-Meteo AQI helpers.
  - Returns normalized optional AQI payload or `ApiError`.
- `src/components/layout/AppShell.tsx`
  - Orchestration root for the app.
  - Resolves initial location from geolocation, saved city, or Hanoi fallback.
  - Executes route fetching for weather, search, and AQI flows.
  - Reads and writes `localStorage` preferences and weather cache.
  - Decides stale fallback eligibility after weather route failure.
  - Owns state transitions passed down to render components.
- `src/components/location/LocationHeader.tsx`
  - Renders resolved location context, refresh context, and small status
    notices.
- `src/components/search/CitySearchBox.tsx`
  - Captures user query input.
  - Manages threshold and debounce behavior before search requests are triggered
    by orchestration logic.
- `src/components/search/SearchResultsList.tsx`
  - Renders normalized city suggestions.
  - Emits selection events without owning fetch logic.
- `src/components/weather/WeatherDashboard.tsx`
  - Render-only dashboard container.
  - Receives normalized weather data and state flags from `AppShell.tsx`.
  - Composes section components but must not fetch, read storage, call
    provider helpers, or decide fallback behavior.
- `src/components/weather/CurrentWeatherHero.tsx`
  - Renders primary current-weather summary from normalized props.
- `src/components/weather/KeyMetricsGrid.tsx`
  - Renders current-weather secondary metrics from normalized props.
- `src/components/weather/HourlyForecastCards.tsx`
  - Renders horizontally scrollable hourly cards from normalized props.
- `src/components/weather/DailyForecastList.tsx`
  - Renders daily forecast rows or cards from normalized props.
- `src/components/aqi/AqiCard.tsx`
  - Renders AQI summary, pollutant values, and unavailable states.
- `src/lib/open-meteo/client.ts`
  - Low-level HTTP request wrapper for Open-Meteo calls.
- `src/lib/open-meteo/forecast.ts`
  - Builds and executes forecast provider requests.
- `src/lib/open-meteo/geocoding.ts`
  - Builds and executes geocoding provider requests.
- `src/lib/open-meteo/air-quality.ts`
  - Builds and executes AQI provider requests.
- `src/lib/open-meteo/mappers.ts`
  - Single raw-provider-to-domain normalization point.
  - Must be the only source that translates raw Open-Meteo payloads into
    canonical app-facing shapes.
- `src/lib/weather/icons.ts`
  - Maps normalized condition families to icon keys and condition labels.
- `src/lib/weather/formatting.ts`
  - Converts normalized values into display-ready strings.
- `src/lib/weather/stale-policy.ts`
  - Pure rules for stale eligibility, stale notices, and cache-age decisions.
- `src/lib/i18n/messages.ts`
  - Stores English and Vietnamese message dictionaries and condition labels.
- `src/lib/i18n/locale.ts`
  - Resolves active locale from browser language and saved preference.
- `src/lib/storage/preferences.ts`
  - Client-only read and write helpers for language and last selected city.
- `src/lib/storage/weather-cache.ts`
  - Client-only read and write helpers for cached weather payloads.
  - Supplies cached data to `AppShell.tsx` for client-side stale fallback.
- `src/types/weather.ts`
  - Canonical domain types with no runtime side effects.
- `src/types/api.ts`
  - API envelope types and route-level response aliases with no runtime side
    effects.

Import and ownership rules:

- `src/app/api/*` should import only from `src/lib/*` and `src/types/*`.
- `src/components/*` must not import directly from `src/lib/open-meteo/*`.
- `src/components/weather/WeatherDashboard.tsx` must remain render-only.
- `src/lib/open-meteo/*` must not import React components or browser-storage
  helpers.
- `src/lib/storage/*` is client-only and must not be used inside route
  handlers.
- `src/types/*` should remain type-only and side-effect free.
- `src/lib/open-meteo/mappers.ts` is the only raw-provider normalization point.

## Non-Functional Requirements

- The app must work well on mobile devices.
- The app must remain usable on desktop browsers.
- The main dashboard must still render when AQI data is missing.
- The app must support only Vietnamese and English in MVP.
- The interface should remain simple and easy to scan.
- The product should avoid setup friction such as account creation.

Performance targets:

- Initial dashboard data should load in under 2.5 seconds after city resolution
  under normal conditions.
- Search suggestions should return in under 500 ms after an eligible query.
- Cached weather reuse should keep repeat visits responsive within the 10 to 15
  minute cache window.

Testing strategy:

- Unit test weather data normalization.
- Unit test weather code to icon mapping.
- Unit test storage and stale-cache decision logic.
- Component test the main dashboard sections.
- Integration test backend route handlers for search, forecast, and optional
  AQI responses.
- End-to-end test first load fallback to Hanoi.
- End-to-end test city search and selection.
- End-to-end test language switching.
- End-to-end test forecast failure with cached stale fallback.

## Delivery Phases

Phase 1: Product and domain foundation.

- Finalize the spec.
- Set up the Next.js App Router structure.
- Define normalized data models and provider field mapping.
- Define browser storage keys and cache rules.

Phase 2: Core weather experience.

- Implement city resolution on load.
- Implement backend forecast retrieval and normalization.
- Implement `Location Header`, `Current Weather Hero`, `Key Metrics Grid`, and
  `Daily Forecast` sections.

Phase 3: Search, hourly view, and localization.

- Implement backend geocoding search.
- Implement search autocomplete with 3-character activation.
- Implement `Hourly Forecast Horizontal Cards` section.
- Implement browser-language default behavior.
- Implement manual language switching.

Phase 4: AQI, resilience, and quality polish.

- Add optional AQI retrieval and rendering.
- Add unavailable-state handling for missing AQI.
- Add stale cached-weather fallback behavior.
- Complete testing coverage for the agreed flows.
- Tune the app against the selected performance targets.

## Open Questions

- No blocking open questions remain for the current MVP direction.
- Exact UI copy, icon style, and translation wording can still be finalized
  during implementation.

## Definition of Done

- The app runs as a Next.js full-stack application using React and TypeScript.
- The app loads in a browser without requiring login.
- On first load, the app resolves the city by geolocation, recent selected city,
  or Hanoi fallback.
- If geolocation is denied, the user sees a small notice.
- The app supports worldwide city search with autocomplete starting at 3
  characters.
- The app persists `lastSelectedCity`, selected language, and the last
  successful weather payload in browser storage.
- The app applies a 10 to 15 minute short cache strategy.
- If a forecast request fails and cached weather exists, the app shows cached
  weather with a stale notice.
- The app shows the defined dashboard sections for location, current weather,
  key metrics, hourly forecast, daily forecast, and optional AQI.
- The app shows the agreed current, hourly, daily, and AQI field sets.
- The app supports Vietnamese and English.
- The app includes a manual language switcher.
- The app works well on mobile and remains usable on desktop.
- AQI is treated as optional data and never blocks the dashboard.
- If AQI is unavailable, the AQI card shows an unavailable state.
