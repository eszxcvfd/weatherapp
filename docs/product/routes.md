# API Route Contracts

**Status: Draft | Derived from SPEC.md**

## Response Envelopes

### Success

```json
{
  "data": {},
  "meta": {
    "isStale": false,
    "source": "live"
  }
}
```

### Error

```json
{
  "error": {
    "code": "UPSTREAM_ERROR",
    "message": "...",
    "details": {}
  }
}
```

Error codes: `BAD_REQUEST`, `VALIDATION_ERROR`, `UPSTREAM_ERROR`, `NOT_FOUND`,
`INTERNAL_ERROR`.

## GET /api/search?q=

**Purpose**: Worldwide city search with autocomplete.

### Query Params

| Param | Required | Rule |
| --- | --- | --- |
| `q` | yes | Trimmed, ≥3 meaningful characters |

### Response: `SearchResponse`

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
    }
  ]
}
```

### State Matrix

| State | Behavior |
| --- | --- |
| Idle | Do not call until ≥3 chars entered |
| Loading | Trigger after 3-char threshold + debounce delay |
| Success | Return `WeatherLocation[]` results |
| Empty | Return `{ results: [] }`, UI shows neutral no-results hint |
| Validation error | `VALIDATION_ERROR` when `q` too short, missing, or empty |
| Upstream error | `UPSTREAM_ERROR` when geocoding fails |
| Fallback | No cached/stale fallback in MVP |

### Rules

- Trim whitespace before validation.
- Prioritize city-name matches, ties broken by country name alphabetically.
- No matches → empty `results` array (not an error).

## GET /api/weather?lat=&lon=&timezone=

**Purpose**: Fetch normalized forecast for a location.

### Query Params

| Param | Required | Rule |
| --- | --- | --- |
| `lat` | yes | Number, -90 to 90 |
| `lon` | yes | Number, -180 to 180 |
| `timezone` | yes | Non-empty canonical timezone string |

### Response: `WeatherResponse`

`data` contains `WeatherDashboardPayload`:

```json
{
  "data": {
    "location": { "name": "Hanoi", "adminArea": null, "country": "Vietnam", "countryCode": "VN", "latitude": 21.0245, "longitude": 105.8412, "timezone": "Asia/Bangkok" },
    "current": { "observedAt": "...", "temperatureC": 31.2, "feelsLikeC": 36.1, "realFeelShadeC": null, "heatIndexC": null, "humidityPct": 68, "precipitationMm": 0, "weatherCode": 2, "iconKey": "partly-cloudy-day", "cloudCoverPct": 45, "pressureHpa": 1007, "windSpeedKph": 14.8, "windDirectionDeg": 135, "windGustKph": 24.1, "isDay": true },
    "hourly": [{ "time": "...", "temperatureC": 32.0, "feelsLikeC": 36.8, "humidityPct": 65, "precipitationProbabilityPct": 20, "precipitationMm": 0, "weatherCode": 2, "iconKey": "partly-cloudy-day", "cloudCoverPct": 40, "visibilityM": null, "windSpeedKph": 16.2, "windDirectionDeg": 140, "uvIndex": null, "pressureHpa": null }],
    "daily": [{ "date": "...", "weatherCode": 2, "iconKey": "partly-cloudy-day", "minTemperatureC": 26.4, "maxTemperatureC": 33.1, "sunrise": null, "sunset": null, "uvIndexMax": null, "precipitationSumMm": null, "precipitationProbabilityPct": null, "maxWindSpeedKph": null, "maxWindGustKph": null, "dominantWindDirectionDeg": null }],
    "airQuality": null,
    "fetchedAt": "...",
    "isStale": false
  },
  "meta": { "isStale": false, "source": "live" }
}
```

### State Matrix

| State | Behavior |
| --- | --- |
| Idle | Wait until valid resolved location available |
| Loading | Trigger after location resolution; UI shows dashboard skeletons |
| Success | Live `WeatherResponse` with `source: "live"` |
| Validation error | `VALIDATION_ERROR` for missing/invalid params |
| Upstream error | `UPSTREAM_ERROR` when live retrieval fails |
| Client stale | Derived in `AppShell.tsx` after route failure + valid localStorage cache |

### Rules

- Route returns live data only; never reads browser cache or returns stale fallback.
- Client stale fallback is derived in `AppShell.tsx`.
- Stale cache window: 10-15 minutes.
- AQI data not included in this payload.

## GET /api/air-quality?lat=&lon=&timezone=

**Purpose**: Fetch optional AQI data for a location. Independent from weather.

### Query Params

Same validation as `/api/weather`: `lat` (-90..90), `lon` (-180..180), `timezone`
(non-empty).

### Response: `AirQualityResponse`

`data` is `AirQualitySnapshot | null`:

```json
{
  "data": {
    "observedAt": "...",
    "aqiValue": 74,
    "aqiLabel": "Moderate",
    "pm2_5": 28.4,
    "pm10": 42.1,
    "no2": 14.2,
    "o3": 36.7,
    "additionalPollutants": {},
    "unavailableReason": null
  },
  "meta": { "isStale": false, "source": "live" }
}
```

### State Matrix

| State | Behavior |
| --- | --- |
| Idle | Do not start until weather location known |
| Loading | After/during completed weather rendering, non-blocking |
| Success | Populated `AirQualitySnapshot` |
| Unavailable | Success with `data: null` or snapshot with `unavailableReason` |
| Validation error | `VALIDATION_ERROR` for invalid params |
| Upstream error | `UPSTREAM_ERROR` only when clean handled null cannot be produced |

### Rules

- AQI must not block the main dashboard.
- When upstream AQI is unavailable, prefer `data: null` or an
  `unavailableReason` over a hard failure.
- No stale cache fallback for AQI in MVP.
