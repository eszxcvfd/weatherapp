import { fetchFromOpenMeteo } from "./client"

const BASE_URL = "https://geocoding-api.open-meteo.com"

type RawGeocodingResult = {
  id: number
  name: string
  latitude: number
  longitude: number
  elevation: number | null
  feature_code: string
  country_code: string
  admin1?: string
  country: string
  timezone: string
  population?: number
  admin2?: string
  admin3?: string
  admin4?: string
}

export type RawGeocodingResponse = {
  results?: RawGeocodingResult[]
  generationtime_ms: number
}

export async function searchLocations(
  query: string,
): Promise<RawGeocodingResponse> {
  return fetchFromOpenMeteo<RawGeocodingResponse>(
    BASE_URL,
    "/v1/search",
    {
      name: query,
      count: 10,
      language: "en",
      format: "json",
    },
  )
}
