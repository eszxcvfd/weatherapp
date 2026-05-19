import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { NextRequest } from "next/server"

vi.mock("@/lib/open-meteo/air-quality", () => ({
  fetchAirQuality: vi.fn(),
}))

import { GET } from "./route"
import { fetchAirQuality } from "@/lib/open-meteo/air-quality"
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

describe("GET /api/air-quality", () => {
  it("returns 200 with snapshot for valid params", async () => {
    ;(fetchAirQuality as Mock).mockResolvedValue({
      latitude: 21.0245,
      longitude: 105.8412,
      generationtime_ms: 0.4,
      utc_offset_seconds: 25200,
      timezone: "Asia/Bangkok",
      timezone_abbreviation: "ICT",
      elevation: 12,
      current_units: { us_aqi: "US AQI" },
      current: { us_aqi: 42, pm2_5: 8, pm10: 15, time: "2026-05-19T12:00" },
    })

    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lat=21.0245&lon=105.8412&timezone=Asia/Bangkok",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body.data).toBeDefined()
    expect(body.data.aqiValue).toBe(42)
    expect(body.data.aqiLabel).toBe("Good")
  })

  it("returns 200 with null snapshot when upstream returns no AQI data", async () => {
    ;(fetchAirQuality as Mock).mockResolvedValue({
      latitude: 0,
      longitude: 0,
      generationtime_ms: 0.3,
      utc_offset_seconds: 0,
      timezone: "UTC",
      timezone_abbreviation: "UTC",
      elevation: 0,
      current_units: {},
      current: { us_aqi: null, time: "2026-05-19T12:00" },
    })

    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lat=0&lon=0&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body.data.aqiValue).toBeNull()
    expect(body.data.unavailableReason).toBeTruthy()
  })

  it("returns 400 when lat is missing", async () => {
    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lon=105&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when lon is missing", async () => {
    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lat=21&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when timezone is missing", async () => {
    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lat=21&lon=105",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when lat is out of range", async () => {
    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lat=100&lon=105&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 502 on upstream air quality fetch failure", async () => {
    ;(fetchAirQuality as Mock).mockRejectedValue(
      new Error("Upstream AQI down"),
    )

    const req = mockRequest(
      "http://localhost:3000/api/air-quality?lat=21&lon=105&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(502)
    expect(body.error.code).toBe("UPSTREAM_ERROR")
  })
})
