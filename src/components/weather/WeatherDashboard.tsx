import type { WeatherDashboardPayload, AirQualitySnapshot } from "@/types/weather"
import type { Locale } from "@/lib/i18n/messages"
import LocationHeader from "@/components/location/LocationHeader"
import CurrentWeatherHero from "./CurrentWeatherHero"
import KeyMetricsGrid from "./KeyMetricsGrid"
import DailyForecastList from "./DailyForecastList"
import HourlyForecastCards from "./HourlyForecastCards"
import AqiCard from "@/components/aqi/AqiCard"

type WeatherDashboardProps = {
  weather: WeatherDashboardPayload | null
  isLoading: boolean
  isStale: boolean
  hasError: boolean
  locale: Locale
  permissionDenied: boolean
  aqiData?: AirQualitySnapshot | null
  aqiLoading?: boolean
  aqiError?: boolean
}

export default function WeatherDashboard({
  weather,
  isLoading,
  isStale,
  hasError,
  locale,
  permissionDenied,
  aqiData = null,
  aqiLoading = false,
  aqiError = false,
}: WeatherDashboardProps) {
  if (hasError && !weather) {
    return (
      <div role="alert">
        <p>Failed to load weather data</p>
      </div>
    )
  }

  return (
    <div
      style={{
        maxWidth: "1024px",
        margin: "0 auto",
        backgroundColor: "oklch(0.98 0.005 250)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          borderBottom: "1px solid oklch(0.9 0.01 250)",
        }}
        className="hero-row"
      >
        <LocationHeader
          location={
            weather?.location ?? {
              name: "",
              adminArea: null,
              country: "",
              countryCode: null,
              latitude: 0,
              longitude: 0,
              timezone: "UTC",
            }
          }
          permissionDenied={permissionDenied}
          locale={locale}
          fetchedAt={weather?.fetchedAt ?? null}
          isStale={isStale}
        />
        <CurrentWeatherHero
          current={weather?.current ?? null}
          isLoading={isLoading}
          isStale={isStale}
          fetchedAt={weather?.fetchedAt ?? null}
          timezone={weather?.location?.timezone ?? "UTC"}
          locale={locale}
        />
      </div>

      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "24px" }}>
        <HourlyForecastCards
          hourly={weather?.hourly ?? []}
          isLoading={isLoading}
          locale={locale}
          timezone={weather?.location?.timezone ?? "UTC"}
        />
        <KeyMetricsGrid
          current={weather?.current ?? null}
          isLoading={isLoading}
          hasError={hasError}
          locale={locale}
        />
        <DailyForecastList
          daily={weather?.daily ?? []}
          isLoading={isLoading}
          locale={locale}
          timezone={weather?.location?.timezone ?? "UTC"}
        />
        <AqiCard
          data={aqiData}
          isLoading={aqiLoading}
          hasError={aqiError}
          locale={locale}
        />
      </div>
    </div>
  )
}
