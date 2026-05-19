import { describe, it, expect } from "vitest"
import {
  formatTemperature,
  formatWind,
  windDirectionToCompass,
  formatPressure,
  formatPercentage,
  formatPrecipitation,
  formatVisibility,
  formatUvIndex,
  formatDate,
  formatTime,
} from "./formatting"

describe("formatTemperature", () => {
  it("formats positive temperature", () => {
    expect(formatTemperature(31.2)).toBe("31°C")
  })

  it("rounds to whole number", () => {
    expect(formatTemperature(26.4)).toBe("26°C")
    expect(formatTemperature(26.7)).toBe("27°C")
  })

  it("formats negative temperature", () => {
    expect(formatTemperature(-5)).toBe("-5°C")
  })

  it("formats zero", () => {
    expect(formatTemperature(0)).toBe("0°C")
  })
})

describe("windDirectionToCompass", () => {
  it("returns N for 0 degrees", () => {
    expect(windDirectionToCompass(0)).toBe("N")
  })

  it("returns NE for 45 degrees", () => {
    expect(windDirectionToCompass(45)).toBe("NE")
  })

  it("returns E for 90 degrees", () => {
    expect(windDirectionToCompass(90)).toBe("E")
  })

  it("returns SE for 135 degrees", () => {
    expect(windDirectionToCompass(135)).toBe("SE")
  })

  it("returns S for 180 degrees", () => {
    expect(windDirectionToCompass(180)).toBe("S")
  })

  it("returns SW for 225 degrees", () => {
    expect(windDirectionToCompass(225)).toBe("SW")
  })

  it("returns W for 270 degrees", () => {
    expect(windDirectionToCompass(270)).toBe("W")
  })

  it("returns NW for 315 degrees", () => {
    expect(windDirectionToCompass(315)).toBe("NW")
  })

  it("handles degrees beyond 360", () => {
    expect(windDirectionToCompass(405)).toBe("NE")
  })
})

describe("formatWind", () => {
  it("formats wind with compass direction", () => {
    expect(formatWind(14.8, 135)).toBe("15 km/h SE")
  })

  it("rounds speed to whole number", () => {
    expect(formatWind(24.1, 270)).toBe("24 km/h W")
  })

  it("handles calm wind", () => {
    expect(formatWind(0, 0)).toBe("0 km/h N")
  })
})

describe("formatPressure", () => {
  it("formats pressure in hPa", () => {
    expect(formatPressure(1007.4)).toBe("1007 hPa")
  })

  it("rounds to whole number", () => {
    expect(formatPressure(1013.8)).toBe("1014 hPa")
  })
})

describe("formatPercentage", () => {
  it("formats integer percentage", () => {
    expect(formatPercentage(68)).toBe("68%")
  })

  it("rounds to whole number", () => {
    expect(formatPercentage(68.4)).toBe("68%")
    expect(formatPercentage(68.7)).toBe("69%")
  })
})

describe("formatPrecipitation", () => {
  it("formats integer amount", () => {
    expect(formatPrecipitation(0)).toBe("0 mm")
    expect(formatPrecipitation(5)).toBe("5 mm")
  })

  it("formats decimal amount to 1 place", () => {
    expect(formatPrecipitation(2.5)).toBe("2.5 mm")
  })

  it("formats small decimal amount", () => {
    expect(formatPrecipitation(0.3)).toBe("0.3 mm")
  })
})

describe("formatVisibility", () => {
  it("converts meters to km", () => {
    expect(formatVisibility(10000)).toBe("10 km")
  })

  it("formats decimal km", () => {
    expect(formatVisibility(8500)).toBe("8.5 km")
  })

  it("returns Unavailable for null", () => {
    expect(formatVisibility(null)).toBe("Unavailable")
  })
})

describe("formatUvIndex", () => {
  it("formats UV index to 1 decimal", () => {
    expect(formatUvIndex(7.5)).toBe("7.5")
  })

  it("formats integer UV index", () => {
    expect(formatUvIndex(5)).toBe("5.0")
  })

  it("returns Unavailable for null", () => {
    expect(formatUvIndex(null)).toBe("Unavailable")
  })
})

describe("formatDate", () => {
  it("formats date in English", () => {
    const result = formatDate("2026-05-19T12:00:00", "Asia/Bangkok", "en")
    expect(result).toContain("May")
  })

  it("formats date in Vietnamese", () => {
    const result = formatDate("2026-05-19T12:00:00", "Asia/Bangkok", "vi")
    expect(result).toContain("5")
  })
})

describe("formatTime", () => {
  it("formats time in Vietnamese 24h", () => {
    const result = formatTime("2026-05-19T14:30:00", "Asia/Bangkok", "vi")
    expect(result).toContain("14")
  })

    it("formats time in English 12h", () => {
      const result = formatTime("2026-05-19T14:30:00", "Asia/Bangkok", "en")
      expect(result.toLowerCase()).toContain("pm")
    })
})
