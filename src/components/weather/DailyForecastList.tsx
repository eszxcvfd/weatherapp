import type { DailyForecastPoint } from "@/types/weather"
import type { Locale } from "@/lib/i18n/messages"
import { t } from "@/lib/i18n/messages"
import { getIconKey, getConditionLabel, getWeatherEmoji } from "@/lib/weather/icons"
import {
  formatTemperature,
  formatDate,
  formatTime,
  formatPercentage,
  formatPrecipitation,
  formatUvIndex,
} from "@/lib/weather/formatting"

type DailyForecastListProps = {
  daily: DailyForecastPoint[]
  isLoading: boolean
  locale: Locale
  timezone: string
}

export default function DailyForecastList({
  daily,
  isLoading,
  locale,
  timezone,
}: DailyForecastListProps) {
  if (isLoading) {
    return (
      <div 
        className="forecast-list" 
        aria-busy="true" 
        aria-label={t("weather.loading", locale)}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="forecast-row skeleton-row skeleton" style={{ height: "64px" }} />
        ))}
      </div>
    )
  }

  if (daily.length === 0) {
    return (
      <div className="empty-notice">
        <p>{t("weather.daily.unavailable", locale)}</p>
      </div>
    )
  }

    return (
      <div className="forecast-list">
        {daily.map((day) => {
          const emoji = getWeatherEmoji(day.weatherCode)
          const conditionLabel = getConditionLabel(day.weatherCode, locale)

          return (
            <div key={day.date} className="forecast-row">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                <span className="forecast-day">{formatDate(day.date, timezone, locale)}</span>
                
                <div className="forecast-condition">
                  <span 
                    aria-label={conditionLabel} 
                    style={{ fontSize: "1.25rem", color: "oklch(0.6 0.15 250)" }}
                  >
                    {emoji}
                  </span>
                </div>

              <div className="forecast-temp">
                <span className="forecast-temp-min">{formatTemperature(day.minTemperatureC)}</span>
                <span style={{ margin: "0 4px", color: "oklch(0.8 0.01 250)" }}>—</span>
                <span className="forecast-temp-max">{formatTemperature(day.maxTemperatureC)}</span>
              </div>
            </div>

            <div className="forecast-secondary">
              {day.sunrise && (
                <span>
                  {t("weather.sunrise", locale)}: {formatTime(day.sunrise, timezone, locale)}
                </span>
              )}
              {day.sunset && (
                <span>
                  {t("weather.sunset", locale)}: {formatTime(day.sunset, timezone, locale)}
                </span>
              )}
              {day.uvIndexMax !== null && (
                <span>
                  {t("weather.uvIndex", locale)}: {formatUvIndex(day.uvIndexMax)}
                </span>
              )}
              {day.precipitationProbabilityPct !== null && day.precipitationProbabilityPct > 0 && (
                <span>
                   ☔ {formatPercentage(day.precipitationProbabilityPct)}
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
