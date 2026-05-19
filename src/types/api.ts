import type {
  WeatherLocation,
  WeatherDashboardPayload,
  AirQualitySnapshot,
} from "./weather"

export type ApiErrorCode =
  | "BAD_REQUEST"
  | "VALIDATION_ERROR"
  | "UPSTREAM_ERROR"
  | "NOT_FOUND"
  | "INTERNAL_ERROR"

export type ApiError = {
  error: {
    code: ApiErrorCode
    message: string
    details?: Record<string, string | number | boolean | null>
  }
}

export type ApiSuccess<T> = {
  data: T
  meta?: {
    isStale?: false
    source?: "live"
  }
}

export type SearchResponse = {
  results: WeatherLocation[]
}

export type WeatherResponse = ApiSuccess<WeatherDashboardPayload>

export type AirQualityResponse = ApiSuccess<AirQualitySnapshot | null>

export type ClientStaleWeatherState = {
  data: WeatherDashboardPayload
  stale: {
    isStale: true
    source: "cache"
    cachedAt: string
  }
}
