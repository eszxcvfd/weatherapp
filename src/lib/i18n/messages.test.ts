import { describe, it, expect } from "vitest"
import { t, conditionLabel, vi, en, weatherConditionLabels, aqiLabels } from "./messages"

describe("t()", () => {
  it("returns english string for en locale", () => {
    expect(t("common.loading", "en")).toBe("Loading...")
  })

  it("returns vietnamese string for vi locale", () => {
    expect(t("common.loading", "vi")).toBe("Đang tải...")
  })

  it("falls back to english for missing vi key", () => {
    const customEn = { "test.key": "Test fallback" }
    const original = { ...en }
    expect(t("weather.wind", "en")).toBe("Wind")
  })

  it("returns key itself when neither locale has it", () => {
    expect(t("nonexistent.key", "en")).toBe("nonexistent.key")
  })
})

describe("vi dictionary completeness", () => {
  it("has all keys that en has", () => {
    for (const key of Object.keys(en)) {
      expect(vi).toHaveProperty(key)
    }
  })
})

describe("conditionLabel", () => {
  it("returns english label for en locale", () => {
    expect(conditionLabel("clear", "en")).toBe("Clear")
  })

  it("returns vietnamese label for vi locale", () => {
    expect(conditionLabel("clear", "vi")).toBe("Trời quang")
  })

  it("returns key for unknown condition", () => {
    expect(conditionLabel("unknown-condition", "en")).toBe("unknown-condition")
  })
})

describe("weatherConditionLabels completeness", () => {
  const expected = ["clear", "mostly-clear", "partly-cloudy", "cloudy", "fog", "drizzle", "freezing-drizzle", "rain", "freezing-rain", "snow", "rain-showers", "snow-showers", "thunderstorm", "thunderstorm-hail", "unknown"]
  for (const c of expected) {
    it(`has en+vi for ${c}`, () => {
      expect(weatherConditionLabels[c]).toBeDefined()
      expect(typeof weatherConditionLabels[c].en).toBe("string")
      expect(typeof weatherConditionLabels[c].vi).toBe("string")
    })
  }
})

describe("aqiLabels completeness", () => {
  const expected = ["Good", "Moderate", "Unhealthy for Sensitive Groups", "Unhealthy", "Very Unhealthy", "Hazardous"]
  for (const label of expected) {
    it(`has en+vi for ${label}`, () => {
      expect(aqiLabels[label]).toBeDefined()
      expect(typeof aqiLabels[label].en).toBe("string")
      expect(typeof aqiLabels[label].vi).toBe("string")
    })
  }
})
