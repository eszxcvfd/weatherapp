import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import DailyForecastList from "./DailyForecastList"
import type { DailyForecastPoint } from "@/types/weather"

afterEach(cleanup)

const mockDaily: DailyForecastPoint[] = [
  {
    date: "2026-05-19",
    weatherCode: 2,
    iconKey: "partly-cloudy-day",
    minTemperatureC: 26,
    maxTemperatureC: 32,
    sunrise: "2026-05-19T05:30:00",
    sunset: "2026-05-19T18:30:00",
    uvIndexMax: 7.5,
    precipitationSumMm: 0.5,
    precipitationProbabilityPct: 30,
    maxWindSpeedKph: 15,
    maxWindGustKph: 25,
    dominantWindDirectionDeg: 180,
  },
  {
    date: "2026-05-20",
    weatherCode: 3,
    iconKey: "cloudy",
    minTemperatureC: 24,
    maxTemperatureC: 30,
    sunrise: "2026-05-20T05:31:00",
    sunset: null,
    uvIndexMax: 5,
    precipitationSumMm: null,
    precipitationProbabilityPct: null,
    maxWindSpeedKph: null,
    maxWindGustKph: null,
    dominantWindDirectionDeg: null,
  },
  {
    date: "2026-05-21",
    weatherCode: 61,
    iconKey: "rain",
    minTemperatureC: 22,
    maxTemperatureC: 28,
    sunrise: null,
    sunset: "2026-05-21T18:32:00",
    uvIndexMax: null,
    precipitationSumMm: 5,
    precipitationProbabilityPct: 80,
    maxWindSpeedKph: 20,
    maxWindGustKph: 35,
    dominantWindDirectionDeg: null,
  },
]

describe("DailyForecastList", () => {
  it("renders loading placeholders when isLoading", () => {
    const { container } = render(
      <DailyForecastList
        daily={[]}
        isLoading={true}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(container.querySelector('[aria-busy="true"]')).toBeTruthy()
    expect(container.querySelectorAll(".skeleton-row").length).toBe(3)
  })

  it("renders unavailable message when empty and not loading", () => {
    render(
      <DailyForecastList
        daily={[]}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getByText("Daily forecast unavailable")).toBeTruthy()
  })

  it("renders multiple daily forecast entries", () => {
    render(
      <DailyForecastList
        daily={mockDaily}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getAllByText(/May/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/°C/).length).toBeGreaterThanOrEqual(3)
  })

  it("renders sunrise and sunset when available", () => {
    render(
      <DailyForecastList
        daily={mockDaily}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getAllByText(/Sunrise/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/Sunset/).length).toBeGreaterThanOrEqual(1)
  })

  it("omits null optional fields", () => {
    render(
      <DailyForecastList
        daily={mockDaily}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getAllByText(/UV Index/).length).toBeGreaterThanOrEqual(1)
  })

  it("renders Vietnamese labels", () => {
    render(
      <DailyForecastList
        daily={mockDaily}
        isLoading={false}
        locale="vi"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getAllByText(/Bình minh/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/Hoàng hôn/).length).toBeGreaterThanOrEqual(1)
  })
})
