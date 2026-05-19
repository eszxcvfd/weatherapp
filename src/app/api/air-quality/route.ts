import { NextRequest, NextResponse } from "next/server"
import { fetchAirQuality } from "@/lib/open-meteo/air-quality"
import { mapAirQualityResponse } from "@/lib/open-meteo/mappers"
import type { ApiError } from "@/types/api"

type RouteParams = {
  lat: number
  lon: number
  timezone: string
}

function validateParams(
  searchParams: URLSearchParams,
): { ok: true; params: RouteParams } | { ok: false; error: ApiError } {
  const latRaw = searchParams.get("lat")
  const lonRaw = searchParams.get("lon")
  const timezone = searchParams.get("timezone")

  if (!latRaw || !lonRaw || !timezone) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "Missing required parameters: lat, lon, timezone",
        },
      },
    }
  }

  const lat = Number(latRaw)
  const lon = Number(lonRaw)

  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "lat must be a number between -90 and 90",
          details: { lat: latRaw },
        },
      },
    }
  }

  if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "lon must be a number between -180 and 180",
          details: { lon: lonRaw },
        },
      },
    }
  }

  if (timezone.trim().length === 0) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "timezone must be a non-empty canonical timezone string",
        },
      },
    }
  }

  return { ok: true, params: { lat, lon, timezone } }
}

export async function GET(request: NextRequest) {
  const validation = validateParams(request.nextUrl.searchParams)

  if (!validation.ok) {
    return NextResponse.json(validation.error, { status: 400 })
  }

  const { lat, lon, timezone } = validation.params

  try {
    const raw = await fetchAirQuality(lat, lon, timezone)
    const snapshot = mapAirQualityResponse(raw)

    return NextResponse.json({
      data: snapshot,
      meta: { isStale: false, source: "live" as const },
    })
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "UPSTREAM_ERROR",
          message: "Failed to fetch air quality data from upstream provider",
        },
      } satisfies ApiError,
      { status: 502 },
    )
  }
}
