import type { WeatherLocation } from "@/types/weather"
import { t, type Locale } from "@/lib/i18n/messages"
import { formatTime } from "@/lib/weather/formatting"

type LocationHeaderProps = {
  location: WeatherLocation
  permissionDenied: boolean
  locale: Locale
  fetchedAt: string | null
  isStale: boolean
}

export default function LocationHeader({
  location,
  permissionDenied,
  locale,
  fetchedAt,
  isStale,
}: LocationHeaderProps) {
  const city = location.name || "---"
  const region = location.adminArea ? `${location.adminArea}, ` : ""
  const country = location.country || ""

  return (
    <header
      style={{
        padding: "24px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        borderBottom: "1px solid oklch(0.9 0.01 250)",
        backgroundColor: "oklch(0.98 0.005 250)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "oklch(0.2 0.01 250)",
            lineHeight: 1.2,
          }}
        >
          {city}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: "0.875rem",
            color: "oklch(0.5 0.01 250)",
            fontWeight: 400,
          }}
        >
          {region}
          {country}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2px",
          marginTop: "4px",
        }}
      >
        {fetchedAt && !isStale && (
          <p
            style={{
              margin: 0,
              fontSize: "0.75rem",
              fontFamily: "JetBrains Mono, monospace",
              color: "oklch(0.6 0.01 250)",
            }}
          >
            {t("common.updatedAt", locale).replace(
              "{time}",
              formatTime(fetchedAt, location.timezone, locale),
            )}
          </p>
        )}
        {isStale && fetchedAt && (
          <p
            style={{
              margin: 0,
              fontSize: "0.75rem",
              fontFamily: "JetBrains Mono, monospace",
              color: "oklch(0.6 0.05 250)",
              padding: "2px 6px",
              backgroundColor: "oklch(0.95 0.01 250)",
              borderRadius: "4px",
              alignSelf: "start",
            }}
          >
            {t("weather.staleNotice", locale).replace(
              "{time}",
              formatTime(fetchedAt, location.timezone, locale),
            )}
          </p>
        )}
        {permissionDenied && (
          <p
            style={{
              margin: 0,
              fontSize: "0.75rem",
              fontFamily: "JetBrains Mono, monospace",
              color: "oklch(0.6 0.05 30)",
              padding: "2px 6px",
              backgroundColor: "oklch(0.95 0.01 30)",
              borderRadius: "4px",
              alignSelf: "start",
            }}
          >
            {t("location.permissionDeniedNotice", locale)}
          </p>
        )}
      </div>
    </header>
  )
}
