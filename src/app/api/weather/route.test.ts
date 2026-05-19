import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { NextRequest } from "next/server"

vi.mock("@/lib/open-meteo/forecast", () => ({
  fetchForecast: vi.fn(),
}))

import { GET } from "./route"
import { fetchForecast } from "@/lib/open-meteo/forecast"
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

describe("GET /api/weather", () => {
  it("returns 200 with dashboard payload for valid params", async () => {
    const raw = {
      latitude: 21.0245,
      longitude: 105.8412,
      generationtime_ms: 0.5,
      utc_offset_seconds: 25200,
      timezone: "Asia/Bangkok",
      timezone_abbreviation: "ICT",
      elevation: 12,
      current_units: { temperature_2m: "°C" },
      current: { temperature_2m: 31, weather_code: 2, is_day: 1, time: "2026-05-19T12:00" },
      hourly_units: {},
      hourly: {},
      daily_units: {},
      daily: {},
    }
    ;(fetchForecast as Mock).mockResolvedValue(raw)

    const req = mockRequest(
      "http://localhost:3000/api/weather?lat=21.0245&lon=105.8412&timezone=Asia/Bangkok",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body.data).toBeDefined()
    expect(body.data.fetchedAt).toBeDefined()
    expect(body.data.isStale).toBe(false)
    expect(body.meta.source).toBe("live")
  })

  it("returns 400 when lat is missing", async () => {
    const req = mockRequest("http://localhost:3000/api/weather?lon=105&timezone=UTC")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when lon is missing", async () => {
    const req = mockRequest("http://localhost:3000/api/weather?lat=21&timezone=UTC")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when timezone is missing", async () => {
    const req = mockRequest("http://localhost:3000/api/weather?lat=21&lon=105")
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when lat is out of range", async () => {
    const req = mockRequest(
      "http://localhost:3000/api/weather?lat=100&lon=105&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 400 when lon is out of range", async () => {
    const req = mockRequest(
      "http://localhost:3000/api/weather?lat=21&lon=200&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(400)
    expect(body.error.code).toBe("VALIDATION_ERROR")
  })

  it("returns 502 on upstream fetch failure", async () => {
    ;(fetchForecast as Mock).mockRejectedValue(new Error("Upstream down"))

    const req = mockRequest(
      "http://localhost:3000/api/weather?lat=21&lon=105&timezone=UTC",
    )
    const res = await GET(req)
    const body = await res.json()

    expect(res.status).toBe(502)
    expect(body.error.code).toBe("UPSTREAM_ERROR")
  })
})
