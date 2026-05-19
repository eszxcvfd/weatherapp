import { describe, it, expect, beforeEach, vi } from "vitest"
import { readCachedWeather, writeCachedWeather, isCacheStale, CACHE_WINDOW_MS } from "./weather-cache"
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

function mockLocalStorage() {
  let store: Record<string, string> = {}
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { store = {} },
  })
}

beforeEach(() => {
  vi.stubGlobal("window", {})
  mockLocalStorage()
})

describe("readCachedWeather", () => {
  it("returns null when no cache", () => {
    expect(readCachedWeather()).toBeNull()
  })

  it("returns parsed payload when cached", () => {
    localStorage.setItem("weather.lastSuccessfulWeatherPayload", JSON.stringify(mockPayload))
    expect(readCachedWeather()).toEqual(mockPayload)
  })
})

describe("writeCachedWeather", () => {
  it("writes payload to localStorage", () => {
    writeCachedWeather(mockPayload)
    const raw = localStorage.getItem("weather.lastSuccessfulWeatherPayload")
    expect(JSON.parse(raw!)).toEqual(mockPayload)
  })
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
})
