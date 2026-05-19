import type { AirQualitySnapshot } from "@/types/weather"
import type { Locale } from "@/lib/i18n/messages"
import { t, aqiLabels } from "@/lib/i18n/messages"

type AqiCardProps = {
  data: AirQualitySnapshot | null
  isLoading: boolean
  hasError: boolean
  locale: Locale
}

function formatPollutant(value: number | null): string {
  if (value === null || value === undefined) return "—"
  return `${Math.round(value)}`
}

export default function AqiCard({ data, isLoading, hasError, locale }: AqiCardProps) {
  if (hasError) {
    return (
      <div className="aqi-card" role="alert" style={{ border: "1px solid oklch(0.7 0.2 20)" }}>
        <p style={{ color: "oklch(0.4 0.2 20)" }}>{t("aqi.error", locale)}</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="aqi-card skeleton" aria-busy="true" style={{ height: "180px" }}>
        <p className="sr-only">{t("aqi.loading", locale)}</p>
      </div>
    )
  }

  if (!data || data.unavailableReason) {
    return (
      <div className="aqi-card">
        <p style={{ color: "oklch(0.5 0.01 250)", textAlign: "center" }}>{t("aqi.unavailable", locale)}</p>
      </div>
    )
  }

  const labelKey = data.aqiLabel ?? ""
  const localizedLabel = aqiLabels[labelKey]?.[locale] ?? labelKey

  return (
    <div className="aqi-card">
      <div className="aqi-header">
        <h3 className="aqi-title">{t("aqi.title", locale)}</h3>
        <span className="aqi-pill">{localizedLabel}</span>
      </div>

      <div className="aqi-value-display">
        <span className="aqi-value">{data.aqiValue !== null ? data.aqiValue : "—"}</span>
      </div>

      <div className="aqi-grid">
        <div className="aqi-item">
          <span className="aqi-label">{t("aqi.pm2_5", locale)}</span>
          <span className="aqi-stat">{formatPollutant(data.pm2_5)}</span>
        </div>
        <div className="aqi-item">
          <span className="aqi-label">{t("aqi.pm10", locale)}</span>
          <span className="aqi-stat">{formatPollutant(data.pm10)}</span>
        </div>
        <div className="aqi-item">
          <span className="aqi-label">{t("aqi.no2", locale)}</span>
          <span className="aqi-stat">{formatPollutant(data.no2)}</span>
        </div>
        <div className="aqi-item">
          <span className="aqi-label">{t("aqi.o3", locale)}</span>
          <span className="aqi-stat">{formatPollutant(data.o3)}</span>
        </div>
      </div>
    </div>
  )
}
