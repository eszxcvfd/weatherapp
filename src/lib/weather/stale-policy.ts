import type { WeatherDashboardPayload } from "@/types/weather"

export const CACHE_WINDOW_MS = 15 * 60 * 1000

export function isCacheStale(cachedAt: string): boolean {
  const cached = new Date(cachedAt).getTime()
  if (Number.isNaN(cached)) return true
  return Date.now() - cached > CACHE_WINDOW_MS
}

export function shouldUseCache(
  error: boolean,
  cachedPayload: WeatherDashboardPayload | null,
): boolean {
  if (!error) return false
  if (!cachedPayload) return false
  if (isCacheStale(cachedPayload.fetchedAt)) return false
  return true
}
