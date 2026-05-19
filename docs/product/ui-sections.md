# UI Sections & Dashboard States

**Status: Draft | Derived from SPEC.md**

## Dashboard Section Breakdown

### 1. Location Header
- **Purpose**: Displays the current location context and status notices.
- **Data**: `WeatherLocation`, `UserPreferences`, `fetchedAt`, `isStale`.
- **Fields**: City Name (Display font, bold), Admin Area + Country (Compact secondary), Last Updated (Mono font), Status Notice (Mono font, tinted background).
- **Responsive**: 
  - **Desktop/Tablet**: Left/Top portion of the Hero Row.
  - **Mobile**: Full-width header, city prominent.

### 2. Current Weather Hero
- **Purpose**: Main condition summary.
- **Data**: `CurrentWeather`.
- **Fields**: Weather Icon (Large, prominent color), Temperature (Large display font, bold), Condition Label (Medium headline), Feels Like + Day/Night (Compact detail row).
- **Responsive**:
  - **Desktop/Tablet**: Right/Center portion of the Hero Row.
  - **Mobile**: Vertically stacked, centered temperature.

### 3. Key Metrics Grid
- **Purpose**: Detailed current weather metrics.
- **Data**: `CurrentWeather`.
- **Fields**: RealFeel Shade, Heat Index, Humidity (%), Precipitation (mm), Pressure (hPa), Wind Speed/Direction/Gust, Cloud Cover.
- **Visual Design**: 
  - **Grid**: 2-column uniform grid (mobile and desktop).
  - **Cards**: Background `oklch(0.96 0.005 250)`, 1px solid border `oklch(0.9 0.01 250)`, 8px rounded corners.
  - **Typography**: Small, uppercase `Label` for names; Medium-weight, high-contrast `Body` for values.
- **Mobile-first**: 2-column compact card grid on small screens.

### 4. Hourly Forecast Cards
- **Purpose**: Near-term forecast.
- **Data**: `HourlyForecastPoint[]`.
- **Fields**: Time, Weather Icon, Temperature, Feels Like, Precipitation probability (icon), Humidity (icon), Wind (icon), UV Index (icon).
- **Visual Design**:
  - **Container**: Horizontally scrollable row with 12px gap.
  - **Cards**: Background `oklch(0.96 0.005 250)`, 1px border `oklch(0.9 0.01 250)`, 8px rounded corners.
  - **Layout**: Centered stack: Time (Top), Icon + Temp (Middle), Secondary Metrics (Bottom, using icons for high scannability).
  - **Typography**: Time is semi-bold; Temp is large and bold; metrics use smaller font.
- **Mobile-first**: Touch-friendly horizontally scrollable cards.

### 5. Daily Forecast
- **Purpose**: Day-level outlook.
- **Data**: `DailyForecastPoint[]`.
- **Fields**: Date (compact weekday), Weather Icon (only icon), Min/Max Temperature, Precipitation, Sunrise/Sunset, Max Wind, UV max.
- **Visual Design**:
  - **Layout**: Vertically stacked rows with thin dividers (`oklch(0.9 0.01 250)`).
  - **Primary Row**: Day/Date (Leading), Weather Icon (Center, only icon for scannability), Min-Max Temp Range (Trailing).
  - **Secondary Line**: Sunrise/Sunset and UV Max tucked into a subtle line below the main row.
  - **Typography**: Max temp is bolder than min temp; monospace-leaning time strings.
- **Mobile-first**: Vertically stacked rows or cards.

### 6. Optional AQI Card
- **Purpose**: Air quality details (non-blocking).
- **Data**: `AirQualitySnapshot | null`.
- **Fields**: AQI Value, AQI Label, PM2.5, PM10, NO2, O3, Pollutants.
- **Visual Design**:
  - **Structure**: Individual card with 1px border.
  - **Header**: Title + Status Pill (colored background).
  - **Display**: Centered large AQI value.
  - **Grid**: 4-column pollutant grid with small uppercase labels and medium-weight values.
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

### 7. Top Navigation Bar
- **Purpose**: Global branding and secondary actions.
- **Fields**: "Weather" Logo (Left), Language Switcher (Right).
- **Visual Design**: 
  - Background `oklch(0.98 0.005 250)`, bottom border `oklch(0.9 0.01 250)`.
  - Sticky at top.

### 8. City Search Box
- **Purpose**: Location discovery.
- **Visual Design**: 
  - Integrated into the main flow.
  - 1px border, 6px rounded corners.
  - Inline search icon and loading spinner.
  - Dropdown results list with tonal elevation.

### 9. Language Switcher
- **Purpose**: Localization toggle.
- **Visual Design**: 
  - Pill-shaped group.
  - Active state uses `oklch(0.6 0.15 250)` background with white text.

### App Shell Orchestration
- Handles geolocation resolution and fallback chain.
- Manages global loading/error states for weather and AQI.
- Derives stale state from `localStorage` after route failure.
- Provides a consistent full-dashboard background (`oklch(0.98 0.005 250)`).
