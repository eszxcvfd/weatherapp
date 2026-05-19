import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { searchLocations } from "./geocoding"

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

describe("searchLocations", () => {
  it("builds correct query params for a search query", async () => {
    mockFetchResponse({ results: [], generationtime_ms: 0.3 })

    await searchLocations("Hanoi")

    const calledUrl = (fetch as ReturnType<typeof vi.fn>).mock.calls[0][0]
    const url = new URL(calledUrl)

    expect(url.origin).toBe("https://geocoding-api.open-meteo.com")
    expect(url.pathname).toBe("/v1/search")
    expect(url.searchParams.get("name")).toBe("Hanoi")
    expect(url.searchParams.get("count")).toBe("10")
    expect(url.searchParams.get("language")).toBe("en")
    expect(url.searchParams.get("format")).toBe("json")
  })

  it("URL-encodes special characters in query", async () => {
    mockFetchResponse({ results: [], generationtime_ms: 0.3 })

    await searchLocations("São Paulo")

    const calledUrl = (fetch as ReturnType<typeof vi.fn>).mock.calls[0][0]
    const decoded = new URL(calledUrl).searchParams.get("name")
    expect(decoded).toBe("São Paulo")
    expect(calledUrl).not.toContain("São Paulo")
  })

  it("returns raw geocoding response with results", async () => {
    const raw = {
      results: [
        {
          id: 1581130,
          name: "Hanoi",
          latitude: 21.0245,
          longitude: 105.8412,
          elevation: null,
          feature_code: "PPLC",
          country_code: "VN",
          admin1: "Hanoi",
          country: "Vietnam",
          timezone: "Asia/Bangkok",
          population: 8000000,
        },
      ],
      generationtime_ms: 0.5,
    }

    mockFetchResponse(raw)

    const result = await searchLocations("Hanoi")
    expect(result.results).toHaveLength(1)
    expect(result.results![0].name).toBe("Hanoi")
    expect(result.results![0].timezone).toBe("Asia/Bangkok")
  })

  it("returns empty results when no matches", async () => {
    mockFetchResponse({ results: [], generationtime_ms: 0.1 })

    const result = await searchLocations("XyzzyNonexistent")
    expect(result.results).toHaveLength(0)
  })

  it("handles missing results key gracefully", async () => {
    mockFetchResponse({ generationtime_ms: 0.1 })

    const result = await searchLocations("Empty")
    expect(result.results).toBeUndefined()
  })

  it("throws on non-ok response", async () => {
    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      status: 429,
      statusText: "Too Many Requests",
    })

    await expect(
      searchLocations("Hanoi"),
    ).rejects.toThrow("Open-Meteo request failed: 429 Too Many Requests")
  })
})
