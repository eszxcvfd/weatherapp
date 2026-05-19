import type { WeatherDashboardPayload } from "@/types/weather"

const CACHE_KEY = "weather.lastSuccessfulWeatherPayload"
export const CACHE_WINDOW_MS = 15 * 60 * 1000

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

export function isCacheStale(cachedAt: string): boolean {
  const cached = new Date(cachedAt).getTime()
  if (Number.isNaN(cached)) return true
  return Date.now() - cached > CACHE_WINDOW_MS
}

export function clearCachedWeather(): void {
  if (!isBrowser()) return
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch {
    // storage unavailable — silently skip
  }
}
