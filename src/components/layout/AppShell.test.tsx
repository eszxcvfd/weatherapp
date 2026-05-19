import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen, cleanup, waitFor } from "@testing-library/react"
import AppShell from "./AppShell"
import type { CityResolutionResult } from "@/lib/location/resolve-city"
import type { WeatherDashboardPayload } from "@/types/weather"

vi.mock("@/lib/location/resolve-city", () => ({
  resolveCity: vi.fn(),
  getBrowserTimezone: vi.fn(() => "UTC"),
}))

vi.mock("@/lib/storage/preferences", () => ({
  readLanguage: vi.fn(() => "en"),
  writeLanguage: vi.fn(),
  writeLastSelectedCity: vi.fn(),
}))

vi.mock("@/lib/storage/weather-cache", () => ({
  readCachedWeather: vi.fn(() => null),
  writeCachedWeather: vi.fn(),
}))

import { resolveCity } from "@/lib/location/resolve-city"
import { readCachedWeather } from "@/lib/storage/weather-cache"
import type { Mock } from "vitest"

const mockLocation = {
  name: "Hanoi",
  adminArea: null,
  country: "Vietnam",
  countryCode: "VN",
  latitude: 21.0245,
  longitude: 105.8412,
  timezone: "Asia/Bangkok",
}

const mockResult: CityResolutionResult = {
  location: mockLocation,
  permissionDenied: false,
}

const mockDashboard: WeatherDashboardPayload = {
  location: mockLocation,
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

function mockFetchOnce(data: unknown) {
  ;(globalThis.fetch as Mock).mockResolvedValueOnce({
    ok: true,
    json: () => Promise.resolve({ data }),
  })
}

function mockFetchError() {
  ;(globalThis.fetch as Mock).mockRejectedValueOnce(new Error("Network error"))
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn())
  ;(resolveCity as Mock).mockResolvedValue(mockResult)
})

afterEach(() => {
  vi.unstubAllGlobals()
  cleanup()
})

describe("AppShell", () => {
  it("renders loading location before resolution", () => {
    ;(resolveCity as Mock).mockReturnValue(new Promise(() => {}))
    render(<AppShell />)
    expect(screen.getByText("Detecting your location...")).toBeTruthy()
  })

  it("renders weather dashboard after fetch succeeds", async () => {
    mockFetchOnce(mockDashboard)
    mockFetchOnce({ data: null })

    render(<AppShell />)

    await waitFor(() => {
      expect(screen.getByTestId("temperature")).toBeTruthy()
    })

    expect(screen.getByTestId("temperature").textContent).toBe("31°C")
  })

  it("shows error state when fetch fails and no cache", async () => {
    mockFetchError()
    ;(readCachedWeather as Mock).mockReturnValue(null)

    render(<AppShell />)

    await waitFor(() => {
      expect(screen.getByText("Failed to load weather data")).toBeTruthy()
    })
  })

  it("renders stale cached data when fetch fails but cache exists", async () => {
    mockFetchError()
    const recent = { ...mockDashboard, fetchedAt: new Date().toISOString() }
    ;(readCachedWeather as Mock).mockReturnValue(recent)
    mockFetchOnce({ data: null })

    render(<AppShell />)

    await waitFor(() => {
      expect(screen.getByTestId("temperature")).toBeTruthy()
    })
  })
})
