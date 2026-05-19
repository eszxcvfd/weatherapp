# Data Models, Formatting & Contracts

**Status: Draft | Derived from SPEC.md**

## Domain Types (Pseudo-TypeScript)

### Envelopes

```ts
type ApiError = {
  error: {
    code: 'BAD_REQUEST' | 'VALIDATION_ERROR' | 'UPSTREAM_ERROR' | 'NOT_FOUND' | 'INTERNAL_ERROR'
    message: string
    details?: Record<string, string | number | boolean | null>
  }
}

type ApiSuccess<T> = {
  data: T
  meta?: { isStale?: false; source?: 'live' }
}
```

### Location

```ts
type WeatherLocation = {
  name: string
  adminArea: string | null
  country: string
  countryCode: string | null
  latitude: number
  longitude: number
  timezone: string
}
```

Display format: `City, Admin Area, Country` when `adminArea` exists, otherwise
`City, Country`. Never show lat/lon in user-facing UI.

### Current Weather

```ts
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
```

### Hourly Forecast

```ts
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
```

### Daily Forecast

```ts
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
```

### Air Quality

```ts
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
```

### Dashboard Payload

```ts
type WeatherDashboardPayload = {
  location: WeatherLocation
  current: CurrentWeather
  hourly: HourlyForecastPoint[]
  daily: DailyForecastPoint[]
  airQuality: AirQualitySnapshot | null
  fetchedAt: string
  isStale: boolean
}
```

### User Preferences (localStorage)

```ts
type UserPreferences = {
  language: 'vi' | 'en'
  lastSelectedCity: WeatherLocation
  lastWeatherUpdatedAt: string
}
```

---

## Weather Icon Mapping Contract

Normalize provider codes → stable condition → iconKey + label. `iconKey` is
canonical UI-facing identifier.

| Open-Meteo code | Condition | Day icon | Night icon | Label |
| --- | --- | --- | --- | --- |
| 0 | clear | `clear-day` | `clear-night` | Clear |
| 1 | mostly-clear | `mostly-clear-day` | `mostly-clear-night` | Mostly clear |
| 2 | partly-cloudy | `partly-cloudy-day` | `partly-cloudy-night` | Partly cloudy |
| 3 | cloudy | `cloudy` | `cloudy` | Cloudy |
| 45, 48 | fog | `fog` | `fog` | Fog |
| 51, 53, 55 | drizzle | `drizzle` | `drizzle` | Drizzle |
| 56, 57 | freezing-drizzle | `freezing-drizzle` | `freezing-drizzle` | Freezing drizzle |
| 61, 63, 65 | rain | `rain` | `rain` | Rain |
| 66, 67 | freezing-rain | `freezing-rain` | `freezing-rain` | Freezing rain |
| 71, 73, 75, 77 | snow | `snow` | `snow` | Snow |
| 80, 81, 82 | rain-showers | `rain-showers` | `rain-showers` | Rain showers |
| 85, 86 | snow-showers | `snow-showers` | `snow-showers` | Snow showers |
| 95 | thunderstorm | `thunderstorm` | `thunderstorm` | Thunderstorm |
| 96, 99 | thunderstorm-hail | `thunderstorm-hail` | `thunderstorm-hail` | Thunderstorm with hail |
| unmapped | unknown | `unknown` | `unknown` | Unavailable |

### Icon Selection Rules

- Use day/night variants only when `isDay` is available AND the condition
  supports them (clear, mostly-clear, partly-cloudy).
- Daily weather uses neutral/daytime variant (single day represents a summarized
  outlook).
- Same weather code must produce same normalized condition in all routes and UI
  sections.
- Label and icon mapping must not diverge for the same weather code.

---

## AQI Label Scale

| AQI Range | Label |
| --- | --- |
| 0–50 | Good |
| 51–100 | Moderate |
| 101–150 | Unhealthy for Sensitive Groups |
| 151–200 | Unhealthy |
| 201–300 | Very Unhealthy |
| 301+ | Hazardous |

AQI labels must be localizable through translation keys.

---

## Formatting Rules

### Temperature
- Display in °C, rounded to whole number in main UI.
- Format: `31°C`.

### Wind
- Display in km/h, rounded to whole number.
- Convert `windDirectionDeg` to compass label: N, NE, E, SE, S, SW, W, NW.
- Compass label is primary in UI; degree value is secondary.

### Pressure
- Display in hPa, rounded to whole number.

### Humidity / Cloud Cover
- Display as integer percentage: `68%`.

### Precipitation
- Amount in mm (up to 1 decimal when needed, whole number preferred).
- Probability as integer percentage.

### Visibility
- Display in km (convert from `visibilityM` meters).
- Up to 1 decimal when needed.

### UV Index
- Numeric, up to 1 decimal place.

### Date
- Compact weekday-first: `Tue, 19 May` (English).
- Use resolved location timezone.
- Vietnamese follows natural local reading order.

### Time
- Use resolved location timezone.
- Vietnamese: 24-hour format.
- English: consistent single pattern (24h or 12h, pick one).
- Sunrise, sunset, observed-at, refresh: short local time.

### Null / Unavailable
- Never display raw `null`, `undefined`, or placeholder schema terms.
- Omit optional missing fields or use `Unavailable` marker.
- AQI missing: use friendly unavailable message, not numeric placeholder.

---

## Browser Storage

| Key | Content | Purpose |
| --- | --- | --- |
| `weather.lastSelectedCity` | `WeatherLocation` | Persist city across sessions |
| `weather.language` | `'vi'` or `'en'` | Persist language preference |
| `weather.lastSuccessfulWeatherPayload` | `WeatherDashboardPayload` | Stale fallback cache |

- Cache window: **10-15 minutes**.
- Cached weather reused only as fallback or short-term performance aid.
- AQI has no stale cache fallback in MVP.

---

## i18n Message Contract

MVP languages: `en` and `vi`. All user-facing copy resolves through translation
keys (no hardcoded inline strings).

### Message Key Families

| Family | Scope |
| --- | --- |
| `common.*` | Reusable labels and short states |
| `location.*` | Location resolution, fallback, geolocation notices |
| `search.*` | Search placeholder, loading, no-results, error copy |
| `weather.*` | Main forecast loading, stale, and error copy |
| `aqi.*` | AQI loading, unavailable, and error copy |
| `status.*` | Generic stale, updated-at, unavailable, retry messages |

### Core Generic Keys

```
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

### Location Keys

```
location.permissionPromptContext
location.permissionDeniedNotice
location.usingRecentCity
location.usingDefaultCity
location.unresolvedError
```

### Search Keys

```
search.placeholder
search.loading
search.empty
search.refineHint
search.validationTooShort
search.upstreamError
```

### Weather Keys

```
weather.loading
weather.error
weather.staleNotice
weather.current.unavailable
weather.hourly.unavailable
weather.daily.unavailable
```

### AQI Keys

```
aqi.loading
aqi.unavailable
aqi.error
aqi.unavailableForLocation
```

### Interpolation Values

- `{city}` — resolved city names.
- `{country}` — country display names.
- `{time}` — short formatted local time.
- `{minutes}` — short relative time displays.
- `{query}` — search-specific feedback.

### Fallback Rules

- Missing Vietnamese translation → fall back to English key.
- Never render raw storage key in user-facing UI.
- If both translations unavailable for optional messages → short generic
  fallback (`Unavailable`).
