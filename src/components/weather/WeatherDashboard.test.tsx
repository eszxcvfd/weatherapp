import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import WeatherDashboard from "./WeatherDashboard"
import type { WeatherDashboardPayload } from "@/types/weather"

afterEach(cleanup)

const mockLocation = {
  name: "Hanoi",
  adminArea: null,
  country: "Vietnam",
  countryCode: "VN",
  latitude: 21.0245,
  longitude: 105.8412,
  timezone: "Asia/Bangkok",
}

const mockDashboard: WeatherDashboardPayload = {
  location: mockLocation,
  current: {
    observedAt: "2026-05-19T12:00:00Z",
    temperatureC: 31,
    feelsLikeC: 36,
    realFeelShadeC: null,
    heatIndexC: null,
    humidityPct: 68,
    precipitationMm: 0,
    weatherCode: "partly-cloudy",
    iconKey: "partly-cloudy-day",
    cloudCoverPct: 45,
    pressureHpa: 1007,
    windSpeedKph: 14.8,
    windDirectionDeg: 135,
    windGustKph: 24.1,
    isDay: true,
  },
  hourly: [
    {
      time: "2026-05-19T13:00",
      temperatureC: 32,
      feelsLikeC: 37,
      humidityPct: 65,
      precipitationProbabilityPct: 10,
      precipitationMm: 0,
      weatherCode: "partly-cloudy",
      iconKey: "partly-cloudy-day",
      cloudCoverPct: 40,
      visibilityM: 10000,
      windSpeedKph: 12,
      windDirectionDeg: 135,
      uvIndex: 5,
      pressureHpa: 1006,
    },
  ],
  daily: [
    {
      date: "2026-05-19",
      weatherCode: "partly-cloudy",
      iconKey: "partly-cloudy-day",
      minTemperatureC: 25,
      maxTemperatureC: 33,
      sunrise: "2026-05-19T05:20",
      sunset: "2026-05-19T18:30",
      uvIndexMax: 6,
      precipitationSumMm: 0,
      precipitationProbabilityPct: 10,
      maxWindSpeedKph: 15,
      maxWindGustKph: 25,
      dominantWindDirectionDeg: 135,
    },
  ],
  airQuality: null,
  fetchedAt: "2026-05-19T12:00:00Z",
  isStale: false,
}

describe("WeatherDashboard", () => {
  it("renders error gate when hasError and no weather", () => {
    render(
      <WeatherDashboard
        weather={null}
        isLoading={false}
        isStale={false}
        hasError={true}
        locale="en"
        permissionDenied={false}
      />,
    )
    expect(screen.getByText("Failed to load weather data")).toBeTruthy()
  })

  it("renders all sections with data", () => {
    render(
      <WeatherDashboard
        weather={mockDashboard}
        isLoading={false}
        isStale={false}
        hasError={false}
        locale="en"
        permissionDenied={false}
      />,
    )
    expect(screen.getByTestId("temperature")).toBeTruthy()
    expect(screen.getByText("Hanoi")).toBeTruthy()
  })

  it("renders loading skeleton when isLoading and no data", () => {
    const { container } = render(
      <WeatherDashboard
        weather={null}
        isLoading={true}
        isStale={false}
        hasError={false}
        locale="en"
        permissionDenied={false}
      />,
    )
    expect(container.querySelector('[aria-busy="true"]')).toBeTruthy()
  })

  it("passes isStale to LocationHeader and CurrentWeatherHero", () => {
    render(
      <WeatherDashboard
        weather={{ ...mockDashboard, isStale: true }}
        isLoading={false}
        isStale={true}
        hasError={false}
        locale="en"
        permissionDenied={false}
      />,
    )
    expect(screen.getByTestId("stale-notice")).toBeTruthy()
  })
})
