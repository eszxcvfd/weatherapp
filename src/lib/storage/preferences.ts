import type { WeatherLocation } from "@/types/weather"

const LANGUAGE_KEY = "weather.language"
const LAST_CITY_KEY = "weather.lastSelectedCity"

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

export function readLanguage(): "vi" | "en" {
  if (!isBrowser()) return "en"
  try {
    const raw = localStorage.getItem(LANGUAGE_KEY)
    if (raw === "vi") return "vi"
    return "en"
  } catch {
    return "en"
  }
}

export function writeLanguage(lang: "vi" | "en"): void {
  if (!isBrowser()) return
  try {
    localStorage.setItem(LANGUAGE_KEY, lang)
  } catch {
    // storage unavailable — silently skip
  }
}

export function readLastSelectedCity(): WeatherLocation | null {
  if (!isBrowser()) return null
  try {
    const raw = localStorage.getItem(LAST_CITY_KEY)
    if (!raw) return null
    return JSON.parse(raw) as WeatherLocation
  } catch {
    return null
  }
}

export function writeLastSelectedCity(city: WeatherLocation): void {
  if (!isBrowser()) return
  try {
    localStorage.setItem(LAST_CITY_KEY, JSON.stringify(city))
  } catch {
    // storage unavailable — silently skip
  }
}
