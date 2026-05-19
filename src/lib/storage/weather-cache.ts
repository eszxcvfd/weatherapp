import type { WeatherDashboardPayload } from "@/types/weather"

const CACHE_KEY = "weather.lastSuccessfulWeatherPayload"

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

export function readCachedWeather(): WeatherDashboardPayload | null {
  if (!isBrowser()) return null
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as WeatherDashboardPayload
  } catch {
    return null
  }
}

export function writeCachedWeather(payload: WeatherDashboardPayload): void {
  if (!isBrowser()) return
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // storage unavailable — silently skip
  }
}

export function clearCachedWeather(): void {
  if (!isBrowser()) return
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch {
    // storage unavailable — silently skip
  }
}
