import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import CurrentWeatherHero from "./CurrentWeatherHero"
import type { CurrentWeather } from "@/types/weather"

afterEach(cleanup)

const mockCurrent: CurrentWeather = {
  observedAt: "2026-05-19T12:00:00",
  temperatureC: 31.2,
  feelsLikeC: 36.1,
  realFeelShadeC: null,
  heatIndexC: null,
  humidityPct: 68,
  precipitationMm: 0,
  weatherCode: 2,
  iconKey: "partly-cloudy-day",
  cloudCoverPct: 45,
  pressureHpa: 1007,
  windSpeedKph: 14.8,
  windDirectionDeg: 135,
  windGustKph: 24.1,
  isDay: true,
}

describe("CurrentWeatherHero", () => {
  it("renders loading skeleton when isLoading", () => {
    const { container } = render(
      <CurrentWeatherHero current={null} isLoading={true} locale="en" />,
    )
    expect(container.querySelector('[aria-busy="true"]')).toBeTruthy()
    expect(screen.getByLabelText("Loading weather data...")).toBeTruthy()
  })

  it("renders unavailable message when no data and not loading", () => {
    render(
      <CurrentWeatherHero current={null} isLoading={false} locale="en" />,
    )
    expect(screen.getByText("Current weather unavailable")).toBeTruthy()
  })

  it("renders live weather data", () => {
    render(
      <CurrentWeatherHero current={mockCurrent} isLoading={false} locale="en" />,
    )
    expect(screen.getByTestId("temperature").textContent).toBe("31°C")
    expect(screen.getByTestId("condition-label").textContent).toBe("Partly cloudy")
    expect(screen.getByTestId("feels-like").textContent).toContain("36°C")
    expect(screen.getByTestId("day-night").textContent).toBe("Day")
  })

  it("renders weather icon with aria label", () => {
    render(
      <CurrentWeatherHero current={mockCurrent} isLoading={false} locale="en" />,
    )
    const icon = screen.getByTestId("weather-icon")
    expect(icon.getAttribute("aria-label")).toBe("Partly cloudy")
    expect(icon.textContent).toBe("⛅")
  })

  it("renders Vietnamese labels when locale is vi", () => {
    render(
      <CurrentWeatherHero
        current={{ ...mockCurrent, weatherCode: 0 }}
        isLoading={false}
        locale="vi"
      />,
    )
    expect(screen.getByTestId("condition-label").textContent).toBe("Trời quang")
  })

  it("shows stale notice when isStale is true", () => {
    render(
      <CurrentWeatherHero
        current={mockCurrent}
        isLoading={false}
        isStale={true}
        fetchedAt="2026-05-19T12:00:00Z"
        timezone="Asia/Bangkok"
        locale="en"
      />,
    )
    expect(screen.getByTestId("stale-notice")).toBeTruthy()
    expect(screen.getByTestId("stale-notice").textContent).toContain("cached")
  })

  it("does not show stale notice when isStale is false", () => {
    render(
      <CurrentWeatherHero
        current={mockCurrent}
        isLoading={false}
        locale="en"
      />,
    )
    expect(screen.queryByTestId("stale-notice")).toBeNull()
  })

  it("does not show stale notice when fetchedAt is missing", () => {
    render(
      <CurrentWeatherHero
        current={mockCurrent}
        isLoading={false}
        isStale={true}
        locale="en"
      />,
    )
    expect(screen.queryByTestId("stale-notice")).toBeNull()
  })
})
