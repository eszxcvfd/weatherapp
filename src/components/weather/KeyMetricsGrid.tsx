import type { CurrentWeather } from "@/types/weather"
import type { Locale } from "@/lib/i18n/messages"
import { t } from "@/lib/i18n/messages"
import {
  formatTemperature,
  formatWind,
  formatPressure,
  formatPercentage,
  formatPrecipitation,
} from "@/lib/weather/formatting"

type KeyMetricsGridProps = {
  current: CurrentWeather | null
  isLoading: boolean
  hasError: boolean
  locale: Locale
}

export default function KeyMetricsGrid({
  current,
  isLoading,
  hasError,
  locale,
}: KeyMetricsGridProps) {
  if (isLoading) {
    return (
      <div 
        className="metrics-grid" 
        aria-busy="true" 
        aria-label={t("weather.loading", locale)}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="metric-card skeleton-card skeleton" style={{ height: "80px" }} />
        ))}
      </div>
    )
  }

  if (hasError && !current) {
    return (
      <div className="error-notice">
        <p>{t("weather.current.unavailable", locale)}</p>
      </div>
    )
  }

  if (!current) return null

  const metrics: { label: string; value: string | null }[] = [
    {
      label: t("weather.realFeelShade", locale),
      value:
        current.realFeelShadeC !== null
          ? formatTemperature(current.realFeelShadeC)
          : null,
    },
    {
      label: t("weather.heatIndex", locale),
      value:
        current.heatIndexC !== null
          ? formatTemperature(current.heatIndexC)
          : null,
    },
    {
      label: t("weather.humidity", locale),
      value: formatPercentage(current.humidityPct),
    },
    {
      label: t("weather.precipitation", locale),
      value: formatPrecipitation(current.precipitationMm),
    },
    {
      label: t("weather.pressure", locale),
      value: formatPressure(current.pressureHpa),
    },
    {
      label: t("weather.wind", locale),
      value: formatWind(current.windSpeedKph, current.windDirectionDeg),
    },
    {
      label: t("weather.cloudCover", locale),
      value: formatPercentage(current.cloudCoverPct),
    },
  ]

  const visibleMetrics = metrics.filter((m) => m.value !== null)

  return (
    <div className="metrics-grid">
      {visibleMetrics.map((metric, i) => (
        <div key={i} className="metric-card">
          <span className="metric-label">{metric.label}</span>
          <span className="metric-value">{metric.value}</span>
        </div>
      ))}
    </div>
  )
}
