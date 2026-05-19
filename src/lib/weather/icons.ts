type WeatherCodeEntry = {
  condition: string
  dayIcon: string
  nightIcon: string
  emoji: string
  labelEn: string
}

const WEATHER_CODE_MAP: [number[], WeatherCodeEntry][] = [
  [[0], { condition: "clear", dayIcon: "clear-day", nightIcon: "clear-night", emoji: "☀️", labelEn: "Clear" }],
  [[1], { condition: "mostly-clear", dayIcon: "mostly-clear-day", nightIcon: "mostly-clear-night", emoji: "🌤️", labelEn: "Mostly clear" }],
  [[2], { condition: "partly-cloudy", dayIcon: "partly-cloudy-day", nightIcon: "partly-cloudy-night", emoji: "⛅", labelEn: "Partly cloudy" }],
  [[3], { condition: "cloudy", dayIcon: "cloudy", nightIcon: "cloudy", emoji: "☁️", labelEn: "Cloudy" }],
  [[45, 48], { condition: "fog", dayIcon: "fog", nightIcon: "fog", emoji: "🌫️", labelEn: "Fog" }],
  [[51, 53, 55], { condition: "drizzle", dayIcon: "drizzle", nightIcon: "drizzle", emoji: "🌦️", labelEn: "Drizzle" }],
  [[56, 57], { condition: "freezing-drizzle", dayIcon: "freezing-drizzle", nightIcon: "freezing-drizzle", emoji: "❄️", labelEn: "Freezing drizzle" }],
  [[61, 63, 65], { condition: "rain", dayIcon: "rain", nightIcon: "rain", emoji: "🌧️", labelEn: "Rain" }],
  [[66, 67], { condition: "freezing-rain", dayIcon: "freezing-rain", nightIcon: "freezing-rain", emoji: "🧊", labelEn: "Freezing rain" }],
  [[71, 73, 75, 77], { condition: "snow", dayIcon: "snow", nightIcon: "snow", emoji: "❄️", labelEn: "Snow" }],
  [[80, 81, 82], { condition: "rain-showers", dayIcon: "rain-showers", nightIcon: "rain-showers", emoji: "🌦️", labelEn: "Rain showers" }],
  [[85, 86], { condition: "snow-showers", dayIcon: "snow-showers", nightIcon: "snow-showers", emoji: "🌨️", labelEn: "Snow showers" }],
  [[95], { condition: "thunderstorm", dayIcon: "thunderstorm", nightIcon: "thunderstorm", emoji: "⛈️", labelEn: "Thunderstorm" }],
  [[96, 99], { condition: "thunderstorm-hail", dayIcon: "thunderstorm-hail", nightIcon: "thunderstorm-hail", emoji: "⛈️", labelEn: "Thunderstorm with hail" }],
]

const UNKNOWN: WeatherCodeEntry = {
  condition: "unknown",
  dayIcon: "unknown",
  nightIcon: "unknown",
  emoji: "❓",
  labelEn: "Unavailable",
}

const CONDITION_TO_ENTRY: Record<string, WeatherCodeEntry> = {}
for (const [, entry] of WEATHER_CODE_MAP) {
  CONDITION_TO_ENTRY[entry.condition] = entry
}

const DAY_NIGHT_CONDITIONS = new Set(["clear", "mostly-clear", "partly-cloudy"])

function findEntry(code: number): WeatherCodeEntry {
  for (const [codes, entry] of WEATHER_CODE_MAP) {
    if (codes.includes(code)) return entry
  }
  return UNKNOWN
}

const CONDITION_LABELS: Record<string, { vi: string; en: string }> = {
  "clear": { vi: "Trời quang", en: "Clear" },
  "mostly-clear": { vi: "Trời quang mây", en: "Mostly clear" },
  "partly-cloudy": { vi: "Có mây", en: "Partly cloudy" },
  "cloudy": { vi: "Nhiều mây", en: "Cloudy" },
  "fog": { vi: "Sương mù", en: "Fog" },
  "drizzle": { vi: "Mưa phùn", en: "Drizzle" },
  "freezing-drizzle": { vi: "Mưa phùn đóng băng", en: "Freezing drizzle" },
  "rain": { vi: "Mưa", en: "Rain" },
  "freezing-rain": { vi: "Mưa đóng băng", en: "Freezing rain" },
  "snow": { vi: "Tuyết", en: "Snow" },
  "rain-showers": { vi: "Mưa rào", en: "Rain showers" },
  "snow-showers": { vi: "Mưa tuyết", en: "Snow showers" },
  "thunderstorm": { vi: "Dông", en: "Thunderstorm" },
  "thunderstorm-hail": { vi: "Dông kèm mưa đá", en: "Thunderstorm with hail" },
  "unknown": { vi: "Không xác định", en: "Unavailable" },
}

function resolveEntry(weatherCode: number | string): WeatherCodeEntry {
  if (typeof weatherCode === "number") {
    return findEntry(weatherCode)
  }
  return CONDITION_TO_ENTRY[weatherCode] ?? UNKNOWN
}

export function getIconKey(
  weatherCode: number | string,
  isDay?: boolean,
): string {
  const entry = resolveEntry(weatherCode)
  if (
    isDay !== undefined &&
    DAY_NIGHT_CONDITIONS.has(entry.condition)
  ) {
    return isDay ? entry.dayIcon : entry.nightIcon
  }
  return entry.dayIcon
}

export function getWeatherEmoji(weatherCode: number | string): string {
  const entry = resolveEntry(weatherCode)
  return entry.emoji
}

export function getConditionLabel(
  weatherCode: number | string,
  locale: "vi" | "en",
): string {
  const entry = resolveEntry(weatherCode)
  return CONDITION_LABELS[entry.condition]?.[locale] ?? entry.labelEn
}
