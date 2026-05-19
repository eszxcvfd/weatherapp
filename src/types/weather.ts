export type WeatherLocation = {
  name: string
  adminArea: string | null
  country: string
  countryCode: string | null
  latitude: number
  longitude: number
  timezone: string
}

export type CurrentWeather = {
  observedAt: string
  temperatureC: number
  feelsLikeC: number
  realFeelShadeC: number | null
  heatIndexC: number | null
  humidityPct: number
  precipitationMm: number
  weatherCode: number | string
  iconKey: string
  cloudCoverPct: number
  pressureHpa: number
  windSpeedKph: number
  windDirectionDeg: number
  windGustKph: number
  isDay: boolean
}

export type HourlyForecastPoint = {
  time: string
  temperatureC: number
  feelsLikeC: number
  humidityPct: number
  precipitationProbabilityPct: number
  precipitationMm: number
  weatherCode: number | string
  iconKey: string
  cloudCoverPct: number
  visibilityM: number | null
  windSpeedKph: number
  windDirectionDeg: number
  uvIndex: number | null
  pressureHpa: number | null
}

export type DailyForecastPoint = {
  date: string
  weatherCode: number | string
  iconKey: string
  minTemperatureC: number
  maxTemperatureC: number
  sunrise: string | null
  sunset: string | null
  uvIndexMax: number | null
  precipitationSumMm: number | null
  precipitationProbabilityPct: number | null
  maxWindSpeedKph: number | null
  maxWindGustKph: number | null
  dominantWindDirectionDeg: number | null
}

export type AirQualitySnapshot = {
  observedAt: string
  aqiValue: number | null
  aqiLabel: string | null
  pm2_5: number | null
  pm10: number | null
  no2: number | null
  o3: number | null
  additionalPollutants?: Record<string, number | null>
  unavailableReason: string | null
}

export type WeatherDashboardPayload = {
  location: WeatherLocation
  current: CurrentWeather
  hourly: HourlyForecastPoint[]
  daily: DailyForecastPoint[]
  airQuality: AirQualitySnapshot | null
  fetchedAt: string
  isStale: boolean
}

export type UserPreferences = {
  language: "vi" | "en"
  lastSelectedCity: WeatherLocation
  lastWeatherUpdatedAt: string
}
