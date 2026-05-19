import { fetchFromOpenMeteo } from "./client"

const BASE_URL = "https://api.open-meteo.com"

type RawForecastCurrent = Record<string, number | string>
type RawForecastHourly = Record<string, (number | string)[]>
type RawForecastDaily = Record<string, (number | string)[]>

export type RawForecastResponse = {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: Record<string, string>
  current: RawForecastCurrent
  hourly_units: Record<string, string>
  hourly: RawForecastHourly
  daily_units: Record<string, string>
  daily: RawForecastDaily
}

const CURRENT_PARAMS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "pressure_msl",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
].join(",")

const HOURLY_PARAMS = [
  "temperature_2m",
  "apparent_temperature",
  "relative_humidity_2m",
  "precipitation_probability",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "visibility",
  "wind_speed_10m",
  "wind_direction_10m",
  "uv_index",
  "pressure_msl",
].join(",")

const DAILY_PARAMS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "sunrise",
  "sunset",
  "uv_index_max",
  "precipitation_sum",
  "precipitation_probability_max",
  "wind_speed_10m_max",
  "wind_gusts_10m_max",
  "wind_direction_10m_dominant",
].join(",")

export async function fetchForecast(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<RawForecastResponse> {
  return fetchFromOpenMeteo<RawForecastResponse>(BASE_URL, "/v1/forecast", {
    latitude,
    longitude,
    current: CURRENT_PARAMS,
    hourly: HOURLY_PARAMS,
    daily: DAILY_PARAMS,
    timezone,
    forecast_days: 16,
  })
}
