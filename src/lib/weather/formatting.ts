export function formatTemperature(celsius: number): string {
  return `${Math.round(celsius)}°C`
}

export function windDirectionToCompass(
  deg: number,
): "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW" {
  const directions: ("N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW")[] = [
    "N", "NE", "E", "SE", "S", "SW", "W", "NW",
  ]
  const index = Math.round(deg / 45) % 8
  return directions[index]
}

export function formatWind(kph: number, degrees: number): string {
  const compass = windDirectionToCompass(degrees)
  return `${Math.round(kph)} km/h ${compass}`
}

export function formatPressure(hpa: number): string {
  return `${Math.round(hpa)} hPa`
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`
}

export function formatPrecipitation(mm: number): string {
  if (Number.isInteger(mm)) return `${mm} mm`
  return `${mm.toFixed(1)} mm`
}

export function formatVisibility(meters: number | null): string {
  if (meters === null || meters === undefined) return "Unavailable"
  const km = meters / 1000
  if (Number.isInteger(km)) return `${km} km`
  return `${km.toFixed(1)} km`
}

export function formatUvIndex(value: number | null): string {
  if (value === null || value === undefined) return "Unavailable"
  return value.toFixed(1)
}

export function formatDate(
  isoString: string,
  timezone: string,
  locale: "vi" | "en",
): string {
  const date = new Date(isoString)
  const formatter = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: timezone,
  })
  return formatter.format(date)
}

export function formatTime(
  isoString: string,
  timezone: string,
  locale: "vi" | "en",
): string {
  const date = new Date(isoString)
  const hourCycle: "h23" | "h12" = locale === "vi" ? "h23" : "h12"
  const formatter = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    hourCycle,
    timeZone: timezone,
  })
  return formatter.format(date)
}
