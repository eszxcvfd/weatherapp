import { describe, it, expect } from "vitest"
import { getIconKey, getConditionLabel } from "./icons"

describe("getIconKey", () => {
  it("returns clear-day for code 0 with isDay=true", () => {
    expect(getIconKey(0, true)).toBe("clear-day")
  })

  it("returns clear-night for code 0 with isDay=false", () => {
    expect(getIconKey(0, false)).toBe("clear-night")
  })

  it("returns mostly-clear-day for code 1 with isDay=true", () => {
    expect(getIconKey(1, true)).toBe("mostly-clear-day")
  })

  it("returns mostly-clear-night for code 1 with isDay=false", () => {
    expect(getIconKey(1, false)).toBe("mostly-clear-night")
  })

  it("returns partly-cloudy-day for code 2 with isDay=true", () => {
    expect(getIconKey(2, true)).toBe("partly-cloudy-day")
  })

  it("returns partly-cloudy-night for code 2 with isDay=false", () => {
    expect(getIconKey(2, false)).toBe("partly-cloudy-night")
  })

  it("returns cloudy for code 3 regardless of isDay", () => {
    expect(getIconKey(3, true)).toBe("cloudy")
    expect(getIconKey(3, false)).toBe("cloudy")
  })

  it("returns fog for codes 45 and 48", () => {
    expect(getIconKey(45)).toBe("fog")
    expect(getIconKey(48)).toBe("fog")
  })

  it("returns drizzle for codes 51,53,55", () => {
    expect(getIconKey(51)).toBe("drizzle")
    expect(getIconKey(53)).toBe("drizzle")
    expect(getIconKey(55)).toBe("drizzle")
  })

  it("returns freezing-drizzle for codes 56,57", () => {
    expect(getIconKey(56)).toBe("freezing-drizzle")
    expect(getIconKey(57)).toBe("freezing-drizzle")
  })

  it("returns rain for codes 61,63,65", () => {
    expect(getIconKey(61)).toBe("rain")
    expect(getIconKey(63)).toBe("rain")
    expect(getIconKey(65)).toBe("rain")
  })

  it("returns freezing-rain for codes 66,67", () => {
    expect(getIconKey(66)).toBe("freezing-rain")
    expect(getIconKey(67)).toBe("freezing-rain")
  })

  it("returns snow for codes 71,73,75,77", () => {
    expect(getIconKey(71)).toBe("snow")
    expect(getIconKey(73)).toBe("snow")
    expect(getIconKey(75)).toBe("snow")
    expect(getIconKey(77)).toBe("snow")
  })

  it("returns rain-showers for codes 80,81,82", () => {
    expect(getIconKey(80)).toBe("rain-showers")
    expect(getIconKey(81)).toBe("rain-showers")
    expect(getIconKey(82)).toBe("rain-showers")
  })

  it("returns snow-showers for codes 85,86", () => {
    expect(getIconKey(85)).toBe("snow-showers")
    expect(getIconKey(86)).toBe("snow-showers")
  })

  it("returns thunderstorm for code 95", () => {
    expect(getIconKey(95)).toBe("thunderstorm")
  })

  it("returns thunderstorm-hail for codes 96,99", () => {
    expect(getIconKey(96)).toBe("thunderstorm-hail")
    expect(getIconKey(99)).toBe("thunderstorm-hail")
  })

  it("returns unknown for unmapped codes", () => {
    expect(getIconKey(999)).toBe("unknown")
  })

  it("accepts string condition names", () => {
    expect(getIconKey("clear", true)).toBe("clear-day")
    expect(getIconKey("clear", false)).toBe("clear-night")
    expect(getIconKey("rain")).toBe("rain")
    expect(getIconKey("unknown")).toBe("unknown")
  })

  it("defaults to day icon when isDay is undefined", () => {
    expect(getIconKey(0)).toBe("clear-day")
    expect(getIconKey(3)).toBe("cloudy")
  })

  it("does not use day/night variants for non-variant conditions", () => {
    expect(getIconKey("rain", true)).toBe("rain")
    expect(getIconKey("rain", false)).toBe("rain")
    expect(getIconKey("thunderstorm", true)).toBe("thunderstorm")
    expect(getIconKey("thunderstorm", false)).toBe("thunderstorm")
  })
})

describe("getConditionLabel", () => {
  it("returns English label for numeric code", () => {
    expect(getConditionLabel(0, "en")).toBe("Clear")
    expect(getConditionLabel(61, "en")).toBe("Rain")
    expect(getConditionLabel(95, "en")).toBe("Thunderstorm")
  })

  it("returns Vietnamese label for numeric code", () => {
    expect(getConditionLabel(0, "vi")).toBe("Trời quang")
    expect(getConditionLabel(61, "vi")).toBe("Mưa")
    expect(getConditionLabel(95, "vi")).toBe("Dông")
  })

  it("returns English label for string condition", () => {
    expect(getConditionLabel("clear", "en")).toBe("Clear")
    expect(getConditionLabel("partly-cloudy", "en")).toBe("Partly cloudy")
    expect(getConditionLabel("unknown", "en")).toBe("Unavailable")
  })

  it("returns Vietnamese label for string condition", () => {
    expect(getConditionLabel("clear", "vi")).toBe("Trời quang")
    expect(getConditionLabel("snow", "vi")).toBe("Tuyết")
  })

  it("returns English fallback for unmapped codes", () => {
    expect(getConditionLabel(999, "en")).toBe("Unavailable")
    expect(getConditionLabel(999, "vi")).toBe("Không xác định")
  })

  it("returns English fallback for unmapped string conditions", () => {
    expect(getConditionLabel("nonexistent", "en")).toBe("Unavailable")
  })
})
