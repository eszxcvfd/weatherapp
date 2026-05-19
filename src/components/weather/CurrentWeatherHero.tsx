import type { CurrentWeather } from "@/types/weather"
import type { Locale } from "@/lib/i18n/messages"
import { getIconKey, getConditionLabel, getWeatherEmoji } from "@/lib/weather/icons"
import { formatTemperature, formatTime } from "@/lib/weather/formatting"
import { t } from "@/lib/i18n/messages"

type CurrentWeatherHeroProps = {
  current: CurrentWeather | null
  isLoading: boolean
  isStale?: boolean
  fetchedAt?: string | null
  timezone?: string
  locale: Locale
}

export default function CurrentWeatherHero({
  current,
  isLoading,
  isStale,
  fetchedAt,
  timezone,
  locale,
}: CurrentWeatherHeroProps) {
  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label={t("weather.loading", locale)}
        style={{
          padding: "32px 16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          backgroundColor: "oklch(0.98 0.005 250)",
        }}
      >
        <div
          className="skeleton-icon"
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            backgroundColor: "oklch(0.9 0.01 250)",
          }}
        />
        <div
          className="skeleton-temp"
          style={{
            width: "120px",
            height: "48px",
            borderRadius: "8px",
            backgroundColor: "oklch(0.9 0.01 250)",
          }}
        />
        <div
          className="skeleton-label"
          style={{
            width: "80px",
            height: "20px",
            borderRadius: "4px",
            backgroundColor: "oklch(0.9 0.01 250)",
          }}
        />
      </div>
    )
  }

  if (!current) {
    return (
      <div style={{ padding: "32px 16px", textAlign: "center" }}>
        <p style={{ color: "oklch(0.5 0.01 250)" }}>
          {t("weather.current.unavailable", locale)}
        </p>
      </div>
    )
  }

    const emoji = getWeatherEmoji(current.weatherCode)
    const conditionLabel = getConditionLabel(current.weatherCode, locale)
    const feelsLike = t("weather.feelsLike", locale).replace(
      "{temp}",
      formatTemperature(current.feelsLikeC),
    )

    return (
      <section
        style={{
          padding: "40px 16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          backgroundColor: "oklch(0.98 0.005 250)",
          position: "relative",
        }}
      >
        {isStale && fetchedAt && timezone && (
          <p
            data-testid="stale-notice"
            style={{
              position: "absolute",
              top: "8px",
              fontSize: "0.75rem",
              fontFamily: "JetBrains Mono, monospace",
              color: "oklch(0.6 0.05 250)",
              margin: 0,
            }}
          >
            {t("weather.staleNotice", locale).replace(
              "{time}",
              formatTime(fetchedAt, timezone, locale),
            )}
          </p>
        )}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            data-testid="weather-icon"
            aria-label={conditionLabel}
            style={{
              fontSize: "4rem",
              lineHeight: 1,
              color: "oklch(0.6 0.15 250)",
            }}
          >
            {emoji}
          </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <p
            data-testid="temperature"
            style={{
              margin: 0,
              fontSize: "4rem",
              fontWeight: 700,
              lineHeight: 1,
              color: "oklch(0.2 0.01 250)",
              letterSpacing: "-0.02em",
            }}
          >
            {formatTemperature(current.temperatureC)}
          </p>
          <p
            data-testid="condition-label"
            style={{
              margin: 0,
              fontSize: "1.25rem",
              fontWeight: 500,
              color: "oklch(0.4 0.01 250)",
            }}
          >
            {conditionLabel}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "8px",
            fontSize: "0.875rem",
            color: "oklch(0.5 0.01 250)",
            fontWeight: 400,
          }}
        >
          <span data-testid="feels-like">{feelsLike}</span>
          <span style={{ color: "oklch(0.8 0.01 250)" }}>|</span>
          <span data-testid="day-night">
            {current.isDay ? t("weather.day", locale) : t("weather.night", locale)}
          </span>
        </div>
      </div>
    </section>
  )
}
