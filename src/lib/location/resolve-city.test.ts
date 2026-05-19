import { describe, it, expect, beforeEach, vi } from "vitest"
import {
  getBrowserTimezone,
  requestGeolocation,
  reverseGeocode,
  resolveCity,
  DEFAULT_HANOI_CITY,
} from "./resolve-city"
import type { WeatherLocation } from "@/types/weather"

function mockLocalStorage(city: WeatherLocation | null = null) {
  let store: Record<string, string> = {}
  if (city) {
    store["weather.lastSelectedCity"] = JSON.stringify(city)
  }
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  })
}

function mockGeolocation(
  behavior: "grant" | "deny" | "error" | "unavailable",
  coords?: { latitude: number; longitude: number },
) {
  vi.stubGlobal("navigator", {
    geolocation: {
      getCurrentPosition: (
        success: (pos: GeolocationPosition) => void,
        error?: (err: GeolocationPositionError) => void,
      ) => {
        if (behavior === "grant") {
          success({
            coords: {
              latitude: coords?.latitude ?? 21.0245,
              longitude: coords?.longitude ?? 105.8412,
              accuracy: 100,
              altitude: null,
              altitudeAccuracy: null,
              heading: null,
              speed: null,
            } as GeolocationCoordinates,
            timestamp: Date.now(),
          } as GeolocationPosition)
        } else {
          error?.({
            code: behavior === "deny" ? 1 : 2,
            PERMISSION_DENIED: 1,
            message: behavior === "deny" ? "User denied" : "Unavailable",
          } as GeolocationPositionError)
        }
      },
    },
  })
}

const mockDaNang: WeatherLocation = {
  name: "Da Nang",
  adminArea: null,
  country: "Vietnam",
  countryCode: "VN",
  latitude: 16.0544,
  longitude: 108.2022,
  timezone: "Asia/Bangkok",
}

describe("getBrowserTimezone", () => {
  it("returns timezone from Intl when available", () => {
    vi.stubGlobal("Intl", {
      DateTimeFormat: () => ({
        resolvedOptions: () => ({ timeZone: "Asia/Ho_Chi_Minh" }),
      }),
    })
    expect(getBrowserTimezone()).toBe("Asia/Ho_Chi_Minh")
  })

  it("returns UTC when Intl is unavailable", () => {
    vi.stubGlobal("Intl", undefined)
    expect(getBrowserTimezone()).toBe("UTC")
  })
})

describe("requestGeolocation", () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
  })

  it("returns position when geolocation grants", async () => {
    mockGeolocation("grant")
    const result = await requestGeolocation()
    expect(result.position).not.toBeNull()
    expect(result.position?.coords.latitude).toBe(21.0245)
    expect(result.denied).toBe(false)
  })

  it("returns denied=true when user denies permission", async () => {
    mockGeolocation("deny")
    const result = await requestGeolocation()
    expect(result.position).toBeNull()
    expect(result.denied).toBe(true)
  })

  it("returns denied=false on non-permission errors", async () => {
    mockGeolocation("error")
    const result = await requestGeolocation()
    expect(result.position).toBeNull()
    expect(result.denied).toBe(false)
  })

  it("returns null when navigator.geolocation is missing", async () => {
    vi.stubGlobal("navigator", {})
    const result = await requestGeolocation()
    expect(result.position).toBeNull()
    expect(result.denied).toBe(false)
  })
})

describe("reverseGeocode", () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    vi.stubGlobal("Intl", {
      DateTimeFormat: () => ({
        resolvedOptions: () => ({ timeZone: "Asia/Bangkok" }),
      }),
    })
  })

  it("returns WeatherLocation from Nominatim response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          display_name: "Hanoi, Hoan Kiem, Hanoi, Vietnam",
          address: {
            city: "Hanoi",
            state: "Hanoi",
            country: "Vietnam",
            country_code: "VN",
          },
        }),
    }))
    const result = await reverseGeocode(21.0245, 105.8412)
    expect(result).not.toBeNull()
    expect(result!.name).toBe("Hanoi")
    expect(result!.adminArea).toBe("Hanoi")
    expect(result!.country).toBe("Vietnam")
    expect(result!.countryCode).toBe("VN")
    expect(result!.latitude).toBe(21.0245)
    expect(result!.longitude).toBe(105.8412)
    expect(result!.timezone).toBe("Asia/Bangkok")
  })

  it("falls back to town when city is missing", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          display_name: "Small Town, Somewhere",
          address: {
            town: "Small Town",
            country: "Testland",
            country_code: "TL",
          },
        }),
    }))
    const result = await reverseGeocode(10, 20)
    expect(result?.name).toBe("Small Town")
  })

  it("falls back to coordinates when no address fields match", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          address: {
            country: "Nowhere",
            country_code: "NW",
          },
        }),
    }))
    const result = await reverseGeocode(12.34, 56.78)
    expect(result?.name).toBe("12.34, 56.78")
  })

  it("returns null on fetch failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")))
    const result = await reverseGeocode(21, 105)
    expect(result).toBeNull()
  })

  it("returns null on non-ok response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 429 }),
    )
    const result = await reverseGeocode(21, 105)
    expect(result).toBeNull()
  })
})

describe("resolveCity", () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    vi.stubGlobal("Intl", {
      DateTimeFormat: () => ({
        resolvedOptions: () => ({ timeZone: "Asia/Bangkok" }),
      }),
    })
    vi.stubGlobal("window", {})
    mockLocalStorage()
  })

  it("resolves via geolocation when granted", async () => {
    mockGeolocation("grant")
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          address: {
            city: "Hanoi",
            country: "Vietnam",
            country_code: "VN",
          },
        }),
    }))
    const result = await resolveCity()
    expect(result.location.name).toBe("Hanoi")
    expect(result.permissionDenied).toBe(false)
  })

  it("falls to saved city when geolocation is denied", async () => {
    mockGeolocation("deny")
    mockLocalStorage(mockDaNang)
    const result = await resolveCity()
    expect(result.location.name).toBe("Da Nang")
    expect(result.permissionDenied).toBe(true)
  })

  it("falls to Hanoi when geolocation unavailable and no saved city", async () => {
    mockGeolocation("error")
    mockLocalStorage()
    const result = await resolveCity()
    expect(result.location).toEqual(DEFAULT_HANOI_CITY)
    expect(result.permissionDenied).toBe(false)
  })

  it("uses saved city when geolocation errors with saved city present", async () => {
    mockGeolocation("error")
    mockLocalStorage(mockDaNang)
    const result = await resolveCity()
    expect(result.location.name).toBe("Da Nang")
    expect(result.permissionDenied).toBe(false)
  })

  it("falls to Hanoi when geolocation grants but reverseGeocode fails", async () => {
    mockGeolocation("grant")
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    )
    const result = await resolveCity()
    expect(result.location).toEqual(DEFAULT_HANOI_CITY)
    expect(result.permissionDenied).toBe(false)
  })
})
