import type { HourlyForecastPoint } from "@/types/weather"
import type { Locale } from "@/lib/i18n/messages"
import { t } from "@/lib/i18n/messages"
import { getIconKey, getConditionLabel, getWeatherEmoji } from "@/lib/weather/icons"
import {
  formatTemperature,
  formatTime,
  formatPercentage,
  formatPrecipitation,
  formatWind,
  formatUvIndex,
} from "@/lib/weather/formatting"

type HourlyForecastCardsProps = {
  hourly: HourlyForecastPoint[]
  isLoading: boolean
  locale: Locale
  timezone: string
}

export default function HourlyForecastCards({
  hourly,
  isLoading,
  locale,
  timezone,
}: HourlyForecastCardsProps) {
  if (isLoading) {
    return (
      <div 
        className="hourly-container" 
        aria-busy="true" 
        aria-label={t("weather.loading", locale)}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton-card skeleton" style={{ minWidth: "120px", height: "180px", borderRadius: "8px" }} />
        ))}
      </div>
    )
  }

  if (hourly.length === 0) {
    return (
      <div className="empty-notice">
        <p>{t("weather.hourly.unavailable", locale)}</p>
      </div>
    )
  }

  return (
    <div className="hourly-container">
        {hourly.map((h, i) => {
          const emoji = getWeatherEmoji(h.weatherCode)
          const conditionLabel = getConditionLabel(h.weatherCode, locale)

          return (
            <div key={i} className="hourly-card">
              <span className="hourly-time">{formatTime(h.time, timezone, locale)}</span>
              
              <div 
                aria-label={conditionLabel}
                style={{ fontSize: "1.5rem", color: "oklch(0.6 0.15 250)", margin: "4px 0" }}
              >
                {emoji}
              </div>

              <span className="hourly-temp">{formatTemperature(h.temperatureC)}</span>

            <div style={{ fontSize: "0.75rem", color: "oklch(0.5 0.01 250)", marginBottom: "4px" }}>
              {t("weather.feelsLike", locale).replace(
                "{temp}",
                formatTemperature(h.feelsLikeC),
              )}
            </div>

              <div className="hourly-metrics">
                <div title={t("weather.precipitation", locale)}>
                  ☔ {formatPercentage(h.precipitationProbabilityPct)}
                </div>
                {h.humidityPct !== null && (
                  <div title={t("weather.humidity", locale)}>💧 {formatPercentage(h.humidityPct)}</div>
                )}
                <div title={t("weather.wind", locale)}>💨 {formatWind(h.windSpeedKph, h.windDirectionDeg)}</div>
                {h.uvIndex !== null && (
                  <div title={t("weather.uvIndex", locale)}>☀️ {formatUvIndex(h.uvIndex)}</div>
                )}
              </div>
          </div>
        )
      })}
    </div>
  )
}
