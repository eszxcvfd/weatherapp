export const LOCALE_VI = "vi" as const
export const LOCALE_EN = "en" as const
export const SUPPORTED_LOCALES = [LOCALE_VI, LOCALE_EN] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export type MessageDictionary = Record<string, string>

export const en: MessageDictionary = {
  "language.en": "English",
  "language.vi": "Tiếng Việt",
  "language.switchTo": "Switch to {lang}",
  "common.loading": "Loading...",
  "common.unavailable": "Unavailable",
  "common.error": "Error",
  "common.retry": "Retry",
  "common.updatedAt": "Updated {time}",

  "status.staleData": "Showing cached data — last updated {time}",
  "status.lastUpdated": "Last updated {time}",
  "status.usingFallbackLocation": "Using {city} as fallback location",
  "status.usingCachedWeather": "Using cached weather data",

  "location.permissionPromptContext": "Allow location access to see weather for your current city",
  "location.permissionDeniedNotice": "Location access denied. You can search for a city manually",
  "location.usingRecentCity": "Showing weather for your recent city",
  "location.usingDefaultCity": "Showing weather for Hanoi",
  "location.unresolvedError": "Could not resolve your location. Try searching for a city",

  "search.placeholder": "Search for a city...",
  "search.loading": "Searching...",
  "search.empty": "No cities found",
  "search.refineHint": "Try a different search term",
  "search.validationTooShort": "Type at least {count} characters to search",
  "search.upstreamError": "Search is temporarily unavailable. Please try again",

  "weather.loading": "Loading weather data...",
  "weather.error": "Failed to load weather data",
  "weather.staleNotice": "Showing cached weather from {time}",
  "weather.current.unavailable": "Current weather unavailable",
  "weather.hourly.unavailable": "Hourly forecast unavailable",
  "weather.daily.unavailable": "Daily forecast unavailable",
  "weather.feelsLike": "Feels like {temp}",
    "weather.realFeelShade": "RealFeel Shade",
    "weather.heatIndex": "Heat Index",
    "weather.humidity": "Humidity",
    "weather.precipitation": "Precipitation",
    "weather.wind": "Wind",
  "weather.pressure": "Pressure",
  "weather.cloudCover": "Cloud cover",
  "weather.uvIndex": "UV Index",
  "weather.visibility": "Visibility",
  "weather.sunrise": "Sunrise",
  "weather.sunset": "Sunset",
    "weather.minTemp": "Min {temp}",
    "weather.maxTemp": "Max {temp}",
    "weather.day": "Day",
    "weather.night": "Night",
  
    "aqi.loading": "Loading air quality...",

  "aqi.unavailable": "Air quality data unavailable",
  "aqi.error": "Failed to load air quality",
  "aqi.unavailableForLocation": "Air quality data not available for this location",
  "aqi.title": "Air Quality Index",
  "aqi.pm2_5": "PM2.5",
  "aqi.pm10": "PM10",
  "aqi.no2": "NO₂",
  "aqi.o3": "O₃",
}

export const vi: MessageDictionary = {
  "language.en": "Tiếng Anh",
  "language.vi": "Tiếng Việt",
  "language.switchTo": "Chuyển sang {lang}",
  "common.loading": "Đang tải...",
  "common.unavailable": "Không khả dụng",
  "common.error": "Lỗi",
  "common.retry": "Thử lại",
  "common.updatedAt": "Cập nhật lúc {time}",

  "status.staleData": "Hiển thị dữ liệu đã lưu — cập nhật lần cuối {time}",
  "status.lastUpdated": "Cập nhật lần cuối {time}",
  "status.usingFallbackLocation": "Đang sử dụng {city} làm vị trí mặc định",
  "status.usingCachedWeather": "Đang sử dụng dữ liệu thời tiết đã lưu",

  "location.permissionPromptContext": "Cho phép truy cập vị trí để xem thời tiết tại thành phố của bạn",
  "location.permissionDeniedNotice": "Quyền truy cập vị trí bị từ chối. Bạn có thể tìm kiếm thành phố thủ công",
  "location.usingRecentCity": "Đang hiển thị thời tiết cho thành phố gần đây",
  "location.usingDefaultCity": "Đang hiển thị thời tiết cho Hà Nội",
  "location.unresolvedError": "Không thể xác định vị trí của bạn. Hãy thử tìm kiếm thành phố",

  "search.placeholder": "Tìm kiếm thành phố...",
  "search.loading": "Đang tìm kiếm...",
  "search.empty": "Không tìm thấy thành phố nào",
  "search.refineHint": "Thử với từ khóa khác",
  "search.validationTooShort": "Nhập ít nhất {count} ký tự để tìm kiếm",
  "search.upstreamError": "Tính năng tìm kiếm tạm thời không khả dụng. Vui lòng thử lại",

  "weather.loading": "Đang tải dữ liệu thời tiết...",
  "weather.error": "Không thể tải dữ liệu thời tiết",
  "weather.staleNotice": "Hiển thị dữ liệu thời tiết đã lưu từ {time}",
  "weather.current.unavailable": "Thời tiết hiện tại không khả dụng",
  "weather.hourly.unavailable": "Dự báo theo giờ không khả dụng",
  "weather.daily.unavailable": "Dự báo theo ngày không khả dụng",
  "weather.feelsLike": "Cảm giác như {temp}",
    "weather.realFeelShade": "Cảm giác thực trong bóng râm",
    "weather.heatIndex": "Chỉ số nhiệt",
    "weather.humidity": "Độ ẩm",
    "weather.precipitation": "Lượng mưa",
    "weather.wind": "Gió",
  "weather.pressure": "Áp suất",
  "weather.cloudCover": "Mây che phủ",
  "weather.uvIndex": "Chỉ số UV",
  "weather.visibility": "Tầm nhìn",
  "weather.sunrise": "Bình minh",
  "weather.sunset": "Hoàng hôn",
    "weather.minTemp": "Thấp nhất {temp}",
    "weather.maxTemp": "Cao nhất {temp}",
    "weather.day": "Ngày",
    "weather.night": "Đêm",
  
    "aqi.loading": "Đang tải chất lượng không khí...",

  "aqi.unavailable": "Dữ liệu chất lượng không khí không khả dụng",
  "aqi.error": "Không thể tải chất lượng không khí",
  "aqi.unavailableForLocation": "Dữ liệu chất lượng không khí không khả dụng cho vị trí này",
  "aqi.title": "Chỉ số chất lượng không khí",
  "aqi.pm2_5": "PM2.5",
  "aqi.pm10": "PM10",
  "aqi.no2": "NO₂",
  "aqi.o3": "O₃",
}

export const weatherConditionLabels: Record<string, { vi: string; en: string }> = {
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

export const aqiLabels: Record<string, { vi: string; en: string }> = {
  "Good": { vi: "Tốt", en: "Good" },
  "Moderate": { vi: "Trung bình", en: "Moderate" },
  "Unhealthy for Sensitive Groups": { vi: "Kém — Nhóm nhạy cảm", en: "Unhealthy for Sensitive Groups" },
  "Unhealthy": { vi: "Kém", en: "Unhealthy" },
  "Very Unhealthy": { vi: "Rất kém", en: "Very Unhealthy" },
  "Hazardous": { vi: "Nguy hại", en: "Hazardous" },
}

const LOCALE_MAP: Record<Locale, MessageDictionary> = { vi, en }

export function t(key: string, locale: Locale): string {
  const dict = LOCALE_MAP[locale]
  if (dict && key in dict) return dict[key]
  const fallback = en[key]
  if (fallback !== undefined) return fallback
  return key
}

export function conditionLabel(condition: string, locale: Locale): string {
  return weatherConditionLabels[condition]?.[locale] ?? condition
}
