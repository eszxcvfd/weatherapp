import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { fetchForecast } from "./forecast"

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn())
})

afterEach(() => {
  vi.unstubAllGlobals()
})

function mockFetchResponse(data: unknown) {
  ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(data),
  })
}

describe("fetchForecast", () => {
  it("builds correct query params with current, hourly, daily", async () => {
    mockFetchResponse({
      latitude: 21,
      longitude: 105.8,
      generationtime_ms: 0.5,
      utc_offset_seconds: 25200,
      timezone: "Asia/Bangkok",
      timezone_abbreviation: "ICT",
      elevation: 10,
      current_units: {},
      current: {},
      hourly_units: {},
      hourly: {},
      daily_units: {},
      daily: {},
    })

    await fetchForecast(21.0245, 105.8412, "Asia/Bangkok")

    const calledUrl = (fetch as ReturnType<typeof vi.fn>).mock.calls[0][0]
    const url = new URL(calledUrl)

    expect(url.origin).toBe("https://api.open-meteo.com")
    expect(url.pathname).toBe("/v1/forecast")
    expect(url.searchParams.get("latitude")).toBe("21.0245")
    expect(url.searchParams.get("longitude")).toBe("105.8412")
    expect(url.searchParams.get("timezone")).toBe("Asia/Bangkok")
    expect(url.searchParams.get("current")).toContain("temperature_2m")
    expect(url.searchParams.get("current")).toContain("weather_code")
    expect(url.searchParams.get("hourly")).toContain("temperature_2m")
    expect(url.searchParams.get("hourly")).toContain("uv_index")
    expect(url.searchParams.get("daily")).toContain("weather_code")
    expect(url.searchParams.get("daily")).toContain("temperature_2m_max")
    expect(url.searchParams.get("forecast_days")).toBe("16")
  })

  it("returns the raw forecast response shape", async () => {
    const raw = {
      latitude: 21.0245,
      longitude: 105.8412,
      generationtime_ms: 0.5,
      utc_offset_seconds: 25200,
      timezone: "Asia/Bangkok",
      timezone_abbreviation: "ICT",
      elevation: 12,
      current_units: { temperature_2m: "°C" },
      current: { temperature_2m: 31, weather_code: 2, time: "2026-05-19T12:00" },
      hourly_units: {},
      hourly: {},
      daily_units: {},
      daily: {},
    }

    mockFetchResponse(raw)

    const result = await fetchForecast(21.0245, 105.8412, "Asia/Bangkok")
    expect(result).toEqual(raw)
    expect(result.latitude).toBe(21.0245)
    expect(result.timezone).toBe("Asia/Bangkok")
    expect(result.current.temperature_2m).toBe(31)
  })

  it("throws on non-ok response", async () => {
    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    })

    await expect(
      fetchForecast(21, 105, "UTC"),
    ).rejects.toThrow("Open-Meteo request failed: 500 Internal Server Error")
  })
})
