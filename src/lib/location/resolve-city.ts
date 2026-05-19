import type { WeatherLocation } from "@/types/weather"
import { readLastSelectedCity } from "../storage/preferences"

export const DEFAULT_HANOI_CITY: WeatherLocation = {
  name: "Hanoi",
  adminArea: null,
  country: "Vietnam",
  countryCode: "VN",
  latitude: 21.0245,
  longitude: 105.8412,
  timezone: "Asia/Bangkok",
}

export function getBrowserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch {
    return "UTC"
  }
}

export function requestGeolocation(
  timeoutMs = 10000,
): Promise<{ position: GeolocationPosition | null; denied: boolean }> {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve({ position: null, denied: false })
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ position: pos, denied: false }),
      (err) => {
        resolve({ position: null, denied: err.code === 1 })
      },
      { timeout: timeoutMs, enableHighAccuracy: false },
    )
  })
}

type NominatimAddress = {
  city?: string
  town?: string
  village?: string
  county?: string
  state?: string
  country?: string
  country_code?: string
}

type NominatimResponse = {
  display_name?: string
  address?: NominatimAddress
}

export async function reverseGeocode(
  lat: number,
  lon: number,
): Promise<WeatherLocation | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=10&accept-language=en`
    const res = await fetch(url, {
      headers: { "User-Agent": "WeatherDemoApp/1.0" },
    })
    if (!res.ok) return null
    const data: NominatimResponse = await res.json()
    if (!data?.address) return null
    const addr = data.address
    const name =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.county ||
      addr.state ||
      data.display_name?.split(",")[0] ||
      `${lat.toFixed(2)}, ${lon.toFixed(2)}`
    return {
      name,
      adminArea: addr.state || null,
      country: addr.country || "",
      countryCode: addr.country_code?.toUpperCase() || null,
      latitude: lat,
      longitude: lon,
      timezone: getBrowserTimezone(),
    }
  } catch {
    return null
  }
}

export type CityResolutionResult = {
  location: WeatherLocation
  permissionDenied: boolean
}

export async function resolveCity(): Promise<CityResolutionResult> {
  const { position, denied } = await requestGeolocation()

  if (position) {
    const resolved = await reverseGeocode(
      position.coords.latitude,
      position.coords.longitude,
    )
    if (resolved) {
      return { location: resolved, permissionDenied: false }
    }
  }

  const savedCity = readLastSelectedCity()
  if (savedCity) {
    return { location: savedCity, permissionDenied: denied }
  }

  return { location: DEFAULT_HANOI_CITY, permissionDenied: denied }
}
