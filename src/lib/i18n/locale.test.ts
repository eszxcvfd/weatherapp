import { describe, it, expect, beforeEach, vi } from "vitest"
import { detectBrowserLocale, resolveLocale } from "./locale"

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

describe("detectBrowserLocale", () => {
  it("returns en for en-US navigator language", () => {
    vi.stubGlobal("navigator", { language: "en-US" })
    expect(detectBrowserLocale()).toBe("en")
  })

  it("returns vi for vi-VN navigator language", () => {
    vi.stubGlobal("navigator", { language: "vi-VN" })
    expect(detectBrowserLocale()).toBe("vi")
  })

  it("returns vi for vi navigator language", () => {
    vi.stubGlobal("navigator", { language: "vi" })
    expect(detectBrowserLocale()).toBe("vi")
  })

  it("returns en for unsupported language", () => {
    vi.stubGlobal("navigator", { language: "fr-FR" })
    expect(detectBrowserLocale()).toBe("en")
  })
})

describe("resolveLocale", () => {
  it("returns saved vi preference", () => {
    localStorage.setItem("weather.language", "vi")
    expect(resolveLocale()).toBe("vi")
  })

  it("returns saved en preference", () => {
    localStorage.setItem("weather.language", "en")
    expect(resolveLocale()).toBe("en")
  })

  it("returns browser locale when no saved preference", () => {
    vi.stubGlobal("navigator", { language: "vi-VN" })
    expect(resolveLocale()).toBe("vi")
  })

  it("defaults to en when nothing saved and browser is not vi", () => {
    vi.stubGlobal("navigator", { language: "en-US" })
    expect(resolveLocale()).toBe("en")
  })
})
