import { describe, it, expect, beforeEach, vi, afterEach } from "vitest"
import { isCacheStale, CACHE_WINDOW_MS, shouldUseCache } from "./stale-policy"
import type { WeatherDashboardPayload } from "@/types/weather"

const mockPayload: WeatherDashboardPayload = {
  location: {
    name: "Hanoi",
    adminArea: null,
    country: "Vietnam",
    countryCode: "VN",
    latitude: 21.0245,
    longitude: 105.8412,
    timezone: "Asia/Bangkok",
  },
  current: {
    observedAt: "2026-05-19T12:00:00Z",
    temperatureC: 31,
    feelsLikeC: 36,
    realFeelShadeC: null,
    heatIndexC: null,
    humidityPct: 68,
    precipitationMm: 0,
    weatherCode: "partly-cloudy",
    iconKey: "partly-cloudy-day",
    cloudCoverPct: 45,
    pressureHpa: 1007,
    windSpeedKph: 14.8,
    windDirectionDeg: 135,
    windGustKph: 24.1,
    isDay: true,
  },
  hourly: [],
  daily: [],
  airQuality: null,
  fetchedAt: "2026-05-19T12:00:00Z",
  isStale: false,
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date("2026-05-19T12:10:00Z"))
})

afterEach(() => {
  vi.useRealTimers()
})

describe("isCacheStale", () => {
  it("returns false for recent timestamp", () => {
    const recent = new Date(Date.now() - 60 * 1000).toISOString()
    expect(isCacheStale(recent)).toBe(false)
  })

  it("returns true for expired timestamp", () => {
    const old = new Date(Date.now() - CACHE_WINDOW_MS - 60 * 1000).toISOString()
    expect(isCacheStale(old)).toBe(true)
  })

  it("returns true for invalid date", () => {
    expect(isCacheStale("invalid-date")).toBe(true)
  })

  it("returns false at boundary (exactly CACHE_WINDOW_MS ago)", () => {
    const boundary = new Date(Date.now() - CACHE_WINDOW_MS).toISOString()
    expect(isCacheStale(boundary)).toBe(false)
  })

  it("returns true just past boundary", () => {
    const past = new Date(Date.now() - CACHE_WINDOW_MS - 1).toISOString()
    expect(isCacheStale(past)).toBe(true)
  })
})

describe("shouldUseCache", () => {
  it("returns true when error and valid cache", () => {
    const fresh = {
      ...mockPayload,
      fetchedAt: new Date(Date.now() - 60 * 1000).toISOString(),
    }
    expect(shouldUseCache(true, fresh)).toBe(true)
  })

  it("returns false when no error", () => {
    expect(shouldUseCache(false, mockPayload)).toBe(false)
  })

  it("returns false when no cache payload", () => {
    expect(shouldUseCache(true, null)).toBe(false)
  })

  it("returns false when cache is expired", () => {
    const stale = {
      ...mockPayload,
      fetchedAt: new Date(Date.now() - CACHE_WINDOW_MS - 60 * 1000).toISOString(),
    }
    expect(shouldUseCache(true, stale)).toBe(false)
  })
})
