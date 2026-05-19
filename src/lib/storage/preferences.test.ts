import { describe, it, expect, beforeEach, vi } from "vitest"
import { readLanguage, writeLanguage, readLastSelectedCity, writeLastSelectedCity } from "./preferences"
import type { WeatherLocation } from "@/types/weather"

const mockCity: WeatherLocation = {
  name: "Hanoi",
  adminArea: null,
  country: "Vietnam",
  countryCode: "VN",
  latitude: 21.0245,
  longitude: 105.8412,
  timezone: "Asia/Bangkok",
}

function mockLocalStorage() {
  let store: Record<string, string> = {}
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { store = {} },
  })
}

beforeEach(() => {
  vi.stubGlobal("window", {})
  mockLocalStorage()
})

describe("readLanguage", () => {
  it("defaults to en when no language saved", () => {
    expect(readLanguage()).toBe("en")
  })

  it("returns vi when localStorage has vi", () => {
    localStorage.setItem("weather.language", "vi")
    expect(readLanguage()).toBe("vi")
  })

  it("returns en when localStorage has en", () => {
    localStorage.setItem("weather.language", "en")
    expect(readLanguage()).toBe("en")
  })

  it("returns en for unknown values", () => {
    localStorage.setItem("weather.language", "fr")
    expect(readLanguage()).toBe("en")
  })
})

describe("writeLanguage", () => {
  it("writes language to localStorage", () => {
    writeLanguage("vi")
    expect(localStorage.getItem("weather.language")).toBe("vi")
  })
})

describe("readLastSelectedCity", () => {
  it("returns null when no city saved", () => {
    expect(readLastSelectedCity()).toBeNull()
  })

  it("returns parsed city when saved", () => {
    localStorage.setItem("weather.lastSelectedCity", JSON.stringify(mockCity))
    const result = readLastSelectedCity()
    expect(result).toEqual(mockCity)
  })
})

describe("writeLastSelectedCity", () => {
  it("writes city to localStorage", () => {
    writeLastSelectedCity(mockCity)
    const raw = localStorage.getItem("weather.lastSelectedCity")
    expect(JSON.parse(raw!)).toEqual(mockCity)
  })
})
