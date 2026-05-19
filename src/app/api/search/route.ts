import { NextRequest, NextResponse } from "next/server"
import { searchLocations } from "@/lib/open-meteo/geocoding"
import { mapGeocodingResults } from "@/lib/open-meteo/mappers"
import type { ApiError, SearchResponse } from "@/types/api"

function validateQ(
  searchParams: URLSearchParams,
): { ok: true; q: string } | { ok: false; error: ApiError } {
  const raw = searchParams.get("q")

  if (!raw) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "Missing required query parameter: q",
        },
      },
    }
  }

  const trimmed = raw.trim()

  if (trimmed.length === 0) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "q must be a non-empty string with at least 3 meaningful characters",
        },
      },
    }
  }

  if (trimmed.length < 3) {
    return {
      ok: false,
      error: {
        error: {
          code: "VALIDATION_ERROR",
          message: "q must have at least 3 characters",
          details: { q: raw },
        },
      },
    }
  }

  return { ok: true, q: trimmed }
}

export async function GET(request: NextRequest) {
  const validation = validateQ(request.nextUrl.searchParams)

  if (!validation.ok) {
    return NextResponse.json(validation.error, { status: 400 })
  }

  try {
    const raw = await searchLocations(validation.q)
    const results = mapGeocodingResults(raw)
    const response: SearchResponse = { results }
    return NextResponse.json(response)
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "UPSTREAM_ERROR",
          message: "Failed to search locations from upstream provider",
        },
      } satisfies ApiError,
      { status: 502 },
    )
  }
}
