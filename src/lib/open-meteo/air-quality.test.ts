import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { fetchAirQuality } from "./air-quality"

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

describe("fetchAirQuality", () => {
    it("builds correct query params with AQI params and auto domains", async () => {
    mockFetchResponse({
      latitude: 21,
      longitude: 105.8,
      generationtime_ms: 0.4,
      utc_offset_seconds: 25200,
      timezone: "Asia/Bangkok",
      timezone_abbreviation: "ICT",
      elevation: 10,
      current_units: {},
      current: {},
    })

    await fetchAirQuality(21.0245, 105.8412, "Asia/Bangkok")

    const calledUrl = (fetch as ReturnType<typeof vi.fn>).mock.calls[0][0]
    const url = new URL(calledUrl)

    expect(url.origin).toBe("https://air-quality-api.open-meteo.com")
    expect(url.pathname).toBe("/v1/air-quality")
    expect(url.searchParams.get("latitude")).toBe("21.0245")
    expect(url.searchParams.get("longitude")).toBe("105.8412")
    expect(url.searchParams.get("timezone")).toBe("Asia/Bangkok")
    expect(url.searchParams.get("current")).toContain("us_aqi")
    expect(url.searchParams.get("current")).toContain("pm2_5")
    expect(url.searchParams.get("current")).toContain("pm10")
    expect(url.searchParams.get("current")).toContain("nitrogen_dioxide")
    expect(url.searchParams.get("current")).toContain("ozone")
      expect(url.searchParams.get("domains")).toBe("auto")
  })

  it("returns the raw AQI response shape", async () => {
    const raw = {
      latitude: 21.0245,
      longitude: 105.8412,
      generationtime_ms: 0.4,
      utc_offset_seconds: 25200,
      timezone: "Asia/Bangkok",
      timezone_abbreviation: "ICT",
      elevation: 12,
      current_units: { us_aqi: "US AQI" },
      current: { us_aqi: 42, pm2_5: 8, time: "2026-05-19T12:00" },
    }

    mockFetchResponse(raw)

    const result = await fetchAirQuality(21.0245, 105.8412, "Asia/Bangkok")
    expect(result).toEqual(raw)
    expect(result.current.us_aqi).toBe(42)
    expect(result.current.pm2_5).toBe(8)
  })

  it("handles null values in response", async () => {
    const raw = {
      latitude: 0,
      longitude: 0,
      generationtime_ms: 0.3,
      utc_offset_seconds: 0,
      timezone: "UTC",
      timezone_abbreviation: "UTC",
      elevation: 0,
      current_units: {},
      current: { us_aqi: null, pm2_5: null, time: "2026-05-19T12:00" },
    }

    mockFetchResponse(raw)

    const result = await fetchAirQuality(0, 0, "UTC")
    expect(result.current.us_aqi).toBeNull()
    expect(result.current.pm2_5).toBeNull()
  })

  it("throws on non-ok response", async () => {
    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      status: 502,
      statusText: "Bad Gateway",
    })

    await expect(
      fetchAirQuality(21, 105, "UTC"),
    ).rejects.toThrow("Open-Meteo request failed: 502 Bad Gateway")
  })
})
