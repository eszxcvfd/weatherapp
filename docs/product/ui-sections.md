# UI Sections & Dashboard States

**Status: Draft | Derived from SPEC.md**

## Dashboard Section Breakdown

### 1. Location Header
- **Purpose**: Displays the current location context and status notices.
- **Data**: `WeatherLocation`, `UserPreferences`, `fetchedAt`, `isStale`.
- **Fields**: City Name, Admin Area (optional), Country, Last Updated context, Status Notice (geolocation, fallback, stale).
- **Mobile-first**: Compact top block, city on first line, secondary context on smaller second line.

### 2. Current Weather Hero
- **Purpose**: Main condition summary.
- **Data**: `CurrentWeather`.
- **Fields**: Weather Icon, Temperature (°C), Condition Label, Feels Like (°C), Day/Night indicator.
- **Mobile-first**: Stacked vertically, temperature is most prominent.

### 3. Key Metrics Grid
- **Purpose**: Detailed current weather metrics.
- **Data**: `CurrentWeather`.
- **Fields**: RealFeel Shade, Heat Index, Humidity (%), Precipitation (mm), Pressure (hPa), Wind Speed/Direction/Gust, Cloud Cover.
- **Mobile-first**: 2-column compact card grid on small screens.

### 4. Hourly Forecast Cards
- **Purpose**: Near-term forecast.
- **Data**: `HourlyForecastPoint[]`.
- **Fields**: Time, Weather Icon, Temperature, Feels Like, Precipitation probability/amount, Humidity, Wind, UV Index.
- **Mobile-first**: Touch-friendly horizontally scrollable cards.

### 5. Daily Forecast
- **Purpose**: Day-level outlook.
- **Data**: `DailyForecastPoint[]`.
- **Fields**: Date (compact weekday), Weather Icon, Min/Max Temperature, Precipitation, Sunrise/Sunset, Max Wind, UV max.
- **Mobile-first**: Vertically stacked rows or cards.

### 6. Optional AQI Card
- **Purpose**: Air quality details (non-blocking).
- **Data**: `AirQualitySnapshot | null`.
- **Fields**: AQI Value, AQI Label, PM2.5, PM10, NO2, O3, Pollutants.
- **Mobile-first**: Visually secondary, avoid pushing core weather below the fold.

---

## State Rules Matrix

| Section | Loading | Success (Live) | Stale (Cached) | Empty/Partial | Error |
| --- | --- | --- | --- | --- | --- |
| **Location Header** | Skeleton or placeholder | Resolved city + refresh text | City visible + stale notice | Show unresolved message if no location | Show unresolved error |
| **Current Hero** | Hero skeleton (icon, temp) | Full condition fields | Data visible + stale indicator | Show "unavailable" message | Show primary weather error |
| **Key Metrics Grid** | Metric-card skeletons | Required metrics first, then optional | Normal values (relies on parent stale msg) | Individual cards dropped if missing | Show section-level unavailable |
| **Hourly Cards** | Horizontal row of placeholders | Chronological cards | Normal cards (relies on parent stale msg) | Show "hourly unavailable" if no points | Follows main weather error |
| **Daily Forecast** | Stacked daily placeholders | Chronological entries forward | Normal list (relies on parent stale msg) | Show "daily unavailable" if no entries | Follows main weather error |
| **Optional AQI Card** | Delayed-loading placeholder | AQI summary + pollutants | N/A (No AQI cache in MVP) | Show handled unavailable message | Isolated error in this card only |

## Navigation & Global UI

### City Search Box
- Debounced input starting at 3 characters.
- Autocomplete result list with selection event.
- Threshold activation logic.

### Language Switcher
- Manual toggle between Vietnamese and English.
- Persists to `localStorage`.

### App Shell Orchestration
- Handles geolocation resolution and fallback chain.
- Manages global loading/error states for weather and AQI.
- Derives stale state from `localStorage` after route failure.
