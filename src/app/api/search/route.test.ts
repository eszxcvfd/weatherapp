import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { NextRequest } from "next/server"

vi.mock("@/lib/open-meteo/geocoding", () => ({
  searchLocations: vi.fn(),
}))

import { GET } from "./route"
import { searchLocations } from "@/lib/open-meteo/geocoding"
import type { Mock } from "vitest"

function mockRequest(url: string): NextRequest {
  return new NextRequest(url)
}

beforeEach(() => {
  vi.clearAllMocks()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe("GET /api/search", () => {
  it("returns 200 with results for valid query", async () => {
    ;(searchLocations as Mock).mockResolvedValue({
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
    })

    const req = mockRequest("http://localhost:3000/api/search?q=Hanoi")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body.results).toHaveLength(1)
    expect(body.results[0].name).toBe("Hanoi")
  })

  it("returns 400 when q is missing", async () => {
    const req = mockRequest("http://localhost:3000/api/search")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when q is too short (< 3 chars)", async () => {
    const req = mockRequest("http://localhost:3000/api/search?q=Ha")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 200 with empty results when no matches", async () => {
    ;(searchLocations as Mock).mockResolvedValue({
      results: [],
      generationtime_ms: 0.1,
    })

    const req = mockRequest("http://localhost:3000/api/search?q=XyzzyNonexistent")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body.results).toHaveLength(0)
  })

  it("returns 200 with empty results when Open-Meteo returns no results key", async () => {
    ;(searchLocations as Mock).mockResolvedValue({
      generationtime_ms: 0.1,
    })

    const req = mockRequest("http://localhost:3000/api/search?q=Nowhere")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body.results).toHaveLength(0)
  })

  it("returns 502 on upstream search failure", async () => {
    ;(searchLocations as Mock).mockRejectedValue(
      new Error("Upstream search failed"),
    )

    const req = mockRequest("http://localhost:3000/api/search?q=Hanoi")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(502)
    expect(body.error.code).toBe("UPSTREAM_ERROR")
  })
})
