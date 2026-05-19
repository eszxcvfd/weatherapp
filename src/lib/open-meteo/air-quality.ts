import { fetchFromOpenMeteo } from "./client"

const BASE_URL = "https://air-quality-api.open-meteo.com"

type RawAirQualityCurrent = Record<string, number | string | null>

export type RawAirQualityResponse = {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: Record<string, string>
  current: RawAirQualityCurrent
}

const AQI_PARAMS = [
  "us_aqi",
  "pm2_5",
  "pm10",
  "nitrogen_dioxide",
  "ozone",
  "sulphur_dioxide",
  "carbon_monoxide",
].join(",")

export async function fetchAirQuality(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<RawAirQualityResponse> {
  return fetchFromOpenMeteo<RawAirQualityResponse>(
    BASE_URL,
    "/v1/air-quality",
    {
      latitude,
      longitude,
      current: AQI_PARAMS,
      timezone,
      domains: "cams_europe,cams_global",
    },
  )
}
