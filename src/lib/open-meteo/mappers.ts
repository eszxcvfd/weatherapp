import type {
  WeatherLocation,
  CurrentWeather,
  HourlyForecastPoint,
  DailyForecastPoint,
  AirQualitySnapshot,
  WeatherDashboardPayload,
} from "@/types/weather"
import type { RawGeocodingResponse } from "./geocoding"
import type { RawForecastResponse } from "./forecast"
import type { RawAirQualityResponse } from "./air-quality"

type WeatherCodeInfo = {
  condition: string
  dayIcon: string
  nightIcon: string
  label: string
}

const WEATHER_CODE_MAP: [number[], WeatherCodeInfo][] = [
  [[0], { condition: "clear", dayIcon: "clear-day", nightIcon: "clear-night", label: "Clear" }],
  [[1], { condition: "mostly-clear", dayIcon: "mostly-clear-day", nightIcon: "mostly-clear-night", label: "Mostly clear" }],
  [[2], { condition: "partly-cloudy", dayIcon: "partly-cloudy-day", nightIcon: "partly-cloudy-night", label: "Partly cloudy" }],
  [[3], { condition: "cloudy", dayIcon: "cloudy", nightIcon: "cloudy", label: "Cloudy" }],
  [[45, 48], { condition: "fog", dayIcon: "fog", nightIcon: "fog", label: "Fog" }],
  [[51, 53, 55], { condition: "drizzle", dayIcon: "drizzle", nightIcon: "drizzle", label: "Drizzle" }],
  [[56, 57], { condition: "freezing-drizzle", dayIcon: "freezing-drizzle", nightIcon: "freezing-drizzle", label: "Freezing drizzle" }],
  [[61, 63, 65], { condition: "rain", dayIcon: "rain", nightIcon: "rain", label: "Rain" }],
  [[66, 67], { condition: "freezing-rain", dayIcon: "freezing-rain", nightIcon: "freezing-rain", label: "Freezing rain" }],
  [[71, 73, 75, 77], { condition: "snow", dayIcon: "snow", nightIcon: "snow", label: "Snow" }],
  [[80, 81, 82], { condition: "rain-showers", dayIcon: "rain-showers", nightIcon: "rain-showers", label: "Rain showers" }],
  [[85, 86], { condition: "snow-showers", dayIcon: "snow-showers", nightIcon: "snow-showers", label: "Snow showers" }],
  [[95], { condition: "thunderstorm", dayIcon: "thunderstorm", nightIcon: "thunderstorm", label: "Thunderstorm" }],
  [[96, 99], { condition: "thunderstorm-hail", dayIcon: "thunderstorm-hail", nightIcon: "thunderstorm-hail", label: "Thunderstorm with hail" }],
]

const UNKNOWN: WeatherCodeInfo = {
  condition: "unknown",
  dayIcon: "unknown",
  nightIcon: "unknown",
  label: "Unavailable",
}

function findWeatherCodeInfo(code: number): WeatherCodeInfo {
  for (const [codes, info] of WEATHER_CODE_MAP) {
    if (codes.includes(code)) return info
  }
  return UNKNOWN
}

export function mapWeatherCode(
  code: number,
  isDay: boolean,
): { weatherCode: string; iconKey: string; label: string } {
  const info = findWeatherCodeInfo(code)
  const iconKey = info.dayIcon === info.nightIcon || isDay
    ? info.dayIcon
    : info.nightIcon
  return { weatherCode: info.condition, iconKey, label: info.label }
}

export function mapAQIValue(aqi: number | null): string | null {
  if (aqi === null || aqi === undefined) return null
  if (aqi <= 50) return "Good"
  if (aqi <= 100) return "Moderate"
  if (aqi <= 150) return "Unhealthy for Sensitive Groups"
  if (aqi <= 200) return "Unhealthy"
  if (aqi <= 300) return "Very Unhealthy"
  return "Hazardous"
}

export function mapGeocodingResults(
  raw: RawGeocodingResponse,
): WeatherLocation[] {
  if (!raw.results) return []

  return raw.results.map((r) => ({
    name: r.name,
    adminArea: r.admin1 ?? null,
    country: r.country,
    countryCode: r.country_code ?? null,
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  }))
}

function safeNumber(v: unknown): number | null {
  if (typeof v === "number") return v
  if (typeof v === "string") {
    const n = Number(v)
    return Number.isNaN(n) ? null : n
  }
  return null
}

function safeString(v: unknown): string | null {
  if (typeof v === "string") return v
  if (typeof v === "number") return String(v)
  return null
}

export function mapForecastToDashboard(
  raw: RawForecastResponse,
  location: WeatherLocation,
): WeatherDashboardPayload {
  const c = raw.current
  const h = raw.hourly
  const d = raw.daily

  const isDay = safeNumber(c.is_day) === 1
  const wcRaw = safeNumber(c.weather_code) ?? 0
  const wc = mapWeatherCode(wcRaw, isDay)

  const current: CurrentWeather = {
    observedAt: safeString(c.time) ?? new Date().toISOString(),
    temperatureC: safeNumber(c.temperature_2m) ?? 0,
    feelsLikeC: safeNumber(c.apparent_temperature) ?? 0,
    realFeelShadeC: null,
    heatIndexC: null,
    humidityPct: safeNumber(c.relative_humidity_2m) ?? 0,
    precipitationMm: safeNumber(c.precipitation) ?? 0,
    weatherCode: wc.weatherCode,
    iconKey: wc.iconKey,
    cloudCoverPct: safeNumber(c.cloud_cover) ?? 0,
    pressureHpa: safeNumber(c.pressure_msl) ?? 0,
    windSpeedKph: safeNumber(c.wind_speed_10m) ?? 0,
    windDirectionDeg: safeNumber(c.wind_direction_10m) ?? 0,
    windGustKph: safeNumber(c.wind_gusts_10m) ?? 0,
    isDay,
  }

  const timesH = (h.time ?? []) as string[]
  const hourly: HourlyForecastPoint[] = timesH.map((_, i) => {
    const wcHour = mapWeatherCode(
      safeNumber(h.weather_code?.[i]) ?? 0,
      isDay,
    )
    return {
      time: timesH[i],
      temperatureC: safeNumber(h.temperature_2m?.[i]) ?? 0,
      feelsLikeC: safeNumber(h.apparent_temperature?.[i]) ?? 0,
      humidityPct: safeNumber(h.relative_humidity_2m?.[i]) ?? 0,
      precipitationProbabilityPct:
        safeNumber(h.precipitation_probability?.[i]) ?? 0,
      precipitationMm: safeNumber(h.precipitation?.[i]) ?? 0,
      weatherCode: wcHour.weatherCode,
      iconKey: wcHour.iconKey,
      cloudCoverPct: safeNumber(h.cloud_cover?.[i]) ?? 0,
      visibilityM: safeNumber(h.visibility?.[i]),
      windSpeedKph: safeNumber(h.wind_speed_10m?.[i]) ?? 0,
      windDirectionDeg: safeNumber(h.wind_direction_10m?.[i]) ?? 0,
      uvIndex: safeNumber(h.uv_index?.[i]),
      pressureHpa: safeNumber(h.pressure_msl?.[i]),
    }
  })

  const timesD = (d.time ?? []) as string[]
  const daily: DailyForecastPoint[] = timesD.map((_, i) => {
    const wcRawD = safeNumber(d.weather_code?.[i]) ?? 0
    const wcDay = mapWeatherCode(wcRawD, true)
    return {
      date: timesD[i],
      weatherCode: wcDay.weatherCode,
      iconKey: wcDay.iconKey,
      minTemperatureC: safeNumber(d.temperature_2m_min?.[i]) ?? 0,
      maxTemperatureC: safeNumber(d.temperature_2m_max?.[i]) ?? 0,
      sunrise: safeString(d.sunrise?.[i]),
      sunset: safeString(d.sunset?.[i]),
      uvIndexMax: safeNumber(d.uv_index_max?.[i]),
      precipitationSumMm: safeNumber(d.precipitation_sum?.[i]),
      precipitationProbabilityPct:
        safeNumber(d.precipitation_probability_max?.[i]),
      maxWindSpeedKph: safeNumber(d.wind_speed_10m_max?.[i]),
      maxWindGustKph: safeNumber(d.wind_gusts_10m_max?.[i]),
      dominantWindDirectionDeg:
        safeNumber(d.wind_direction_10m_dominant?.[i]),
    }
  })

  return {
    location,
    current,
    hourly,
    daily,
    airQuality: null,
    fetchedAt: new Date().toISOString(),
    isStale: false,
  }
}

export function mapAirQualityResponse(
  raw: RawAirQualityResponse,
): AirQualitySnapshot | null {
  const c = raw.current
  if (!c || Object.keys(c).length === 0) return null

  const aqi = safeNumber(c.us_aqi)

  return {
    observedAt: safeString(c.time) ?? new Date().toISOString(),
    aqiValue: aqi,
    aqiLabel: mapAQIValue(aqi),
    pm2_5: safeNumber(c.pm2_5),
    pm10: safeNumber(c.pm10),
    no2: safeNumber(c.nitrogen_dioxide),
    o3: safeNumber(c.ozone),
    additionalPollutants: {
      sulphur_dioxide: safeNumber(c.sulphur_dioxide),
      carbon_monoxide: safeNumber(c.carbon_monoxide),
    },
    unavailableReason: aqi === null ? "AQI data not available for this location" : null,
  }
}
