import { describe, it, expect } from "vitest"
import { mapWeatherCode, mapAQIValue } from "./mappers"

describe("mapWeatherCode", () => {
  it("maps code 0 to clear day/night variants", () => {
    const day = mapWeatherCode(0, true)
    expect(day.weatherCode).toBe("clear")
    expect(day.iconKey).toBe("clear-day")
    expect(day.label).toBe("Clear")

    const night = mapWeatherCode(0, false)
    expect(night.weatherCode).toBe("clear")
    expect(night.iconKey).toBe("clear-night")
    expect(night.label).toBe("Clear")
  })

  it("maps code 1 to mostly-clear day/night variants", () => {
    const day = mapWeatherCode(1, true)
    expect(day.weatherCode).toBe("mostly-clear")
    expect(day.iconKey).toBe("mostly-clear-day")

    const night = mapWeatherCode(1, false)
    expect(night.iconKey).toBe("mostly-clear-night")
  })

  it("maps code 2 to partly-cloudy day/night variants", () => {
    const day = mapWeatherCode(2, true)
    expect(day.weatherCode).toBe("partly-cloudy")
    expect(day.iconKey).toBe("partly-cloudy-day")

    const night = mapWeatherCode(2, false)
    expect(night.iconKey).toBe("partly-cloudy-night")
  })

  it("maps code 3 to cloudy (no day/night variant)", () => {
    const day = mapWeatherCode(3, true)
    expect(day.weatherCode).toBe("cloudy")
    expect(day.iconKey).toBe("cloudy")

    const night = mapWeatherCode(3, false)
    expect(night.iconKey).toBe("cloudy")
  })

  it("maps codes 45 and 48 to fog", () => {
    const r1 = mapWeatherCode(45, true)
    expect(r1.weatherCode).toBe("fog")
    expect(r1.iconKey).toBe("fog")

    const r2 = mapWeatherCode(48, true)
    expect(r2.weatherCode).toBe("fog")
  })

  it("maps codes 51,53,55 to drizzle", () => {
    for (const code of [51, 53, 55]) {
      const r = mapWeatherCode(code, true)
      expect(r.weatherCode).toBe("drizzle")
      expect(r.label).toBe("Drizzle")
    }
  })

  it("maps codes 56,57 to freezing-drizzle", () => {
    const r1 = mapWeatherCode(56, true)
    expect(r1.weatherCode).toBe("freezing-drizzle")

    const r2 = mapWeatherCode(57, true)
    expect(r2.weatherCode).toBe("freezing-drizzle")
  })

  it("maps codes 61,63,65 to rain", () => {
    for (const code of [61, 63, 65]) {
      const r = mapWeatherCode(code, true)
      expect(r.weatherCode).toBe("rain")
      expect(r.label).toBe("Rain")
    }
  })

  it("maps codes 66,67 to freezing-rain", () => {
    const r1 = mapWeatherCode(66, true)
    expect(r1.weatherCode).toBe("freezing-rain")

    const r2 = mapWeatherCode(67, true)
    expect(r2.weatherCode).toBe("freezing-rain")
  })

  it("maps codes 71,73,75,77 to snow", () => {
    for (const code of [71, 73, 75, 77]) {
      const r = mapWeatherCode(code, true)
      expect(r.weatherCode).toBe("snow")
    }
  })

  it("maps codes 80,81,82 to rain-showers", () => {
    for (const code of [80, 81, 82]) {
      const r = mapWeatherCode(code, true)
      expect(r.weatherCode).toBe("rain-showers")
    }
  })

  it("maps codes 85,86 to snow-showers", () => {
    const r1 = mapWeatherCode(85, true)
    expect(r1.weatherCode).toBe("snow-showers")

    const r2 = mapWeatherCode(86, true)
    expect(r2.weatherCode).toBe("snow-showers")
  })

  it("maps code 95 to thunderstorm", () => {
    const r = mapWeatherCode(95, true)
    expect(r.weatherCode).toBe("thunderstorm")
    expect(r.label).toBe("Thunderstorm")
  })

  it("maps codes 96,99 to thunderstorm-hail", () => {
    const r1 = mapWeatherCode(96, true)
    expect(r1.weatherCode).toBe("thunderstorm-hail")

    const r2 = mapWeatherCode(99, true)
    expect(r2.weatherCode).toBe("thunderstorm-hail")
  })

  it("maps unmapped codes to unknown", () => {
    const r = mapWeatherCode(999, true)
    expect(r.weatherCode).toBe("unknown")
    expect(r.iconKey).toBe("unknown")
    expect(r.label).toBe("Unavailable")
  })

  it("returns day icon when isDay=true for day/night conditions", () => {
    const r = mapWeatherCode(0, true)
    expect(r.iconKey).toBe("clear-day")
  })

  it("returns night icon when isDay=false for day/night conditions", () => {
    const r = mapWeatherCode(0, false)
    expect(r.iconKey).toBe("clear-night")
  })

  it("does not differentiate day/night for non-variant conditions", () => {
    const rDay = mapWeatherCode(95, true)
    const rNight = mapWeatherCode(95, false)
    expect(rDay.iconKey).toBe("thunderstorm")
    expect(rNight.iconKey).toBe("thunderstorm")
  })
})

describe("mapAQIValue", () => {
  it("returns null for null input", () => {
    expect(mapAQIValue(null)).toBeNull()
  })

  it("returns Good for 0-50", () => {
    expect(mapAQIValue(0)).toBe("Good")
    expect(mapAQIValue(25)).toBe("Good")
    expect(mapAQIValue(50)).toBe("Good")
  })

  it("returns Moderate for 51-100", () => {
    expect(mapAQIValue(51)).toBe("Moderate")
    expect(mapAQIValue(75)).toBe("Moderate")
    expect(mapAQIValue(100)).toBe("Moderate")
  })

  it("returns Unhealthy for Sensitive Groups for 101-150", () => {
    expect(mapAQIValue(101)).toBe("Unhealthy for Sensitive Groups")
    expect(mapAQIValue(125)).toBe("Unhealthy for Sensitive Groups")
    expect(mapAQIValue(150)).toBe("Unhealthy for Sensitive Groups")
  })

  it("returns Unhealthy for 151-200", () => {
    expect(mapAQIValue(151)).toBe("Unhealthy")
    expect(mapAQIValue(175)).toBe("Unhealthy")
    expect(mapAQIValue(200)).toBe("Unhealthy")
  })

  it("returns Very Unhealthy for 201-300", () => {
    expect(mapAQIValue(201)).toBe("Very Unhealthy")
    expect(mapAQIValue(250)).toBe("Very Unhealthy")
    expect(mapAQIValue(300)).toBe("Very Unhealthy")
  })

  it("returns Hazardous for 301+", () => {
    expect(mapAQIValue(301)).toBe("Hazardous")
    expect(mapAQIValue(500)).toBe("Hazardous")
  })
})
