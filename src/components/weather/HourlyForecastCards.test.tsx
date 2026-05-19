import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import HourlyForecastCards from "./HourlyForecastCards"
import type { HourlyForecastPoint } from "@/types/weather"

afterEach(cleanup)

const mockHourly: HourlyForecastPoint[] = [
  {
    time: "2026-05-19T10:00:00",
    temperatureC: 30,
    feelsLikeC: 32,
    humidityPct: 65,
    precipitationProbabilityPct: 20,
    precipitationMm: 0.1,
    weatherCode: 2,
    iconKey: "partly-cloudy-day",
    cloudCoverPct: 40,
    visibilityM: 10000,
    windSpeedKph: 12,
    windDirectionDeg: 180,
    uvIndex: 6,
    pressureHpa: 1013,
  },
  {
    time: "2026-05-19T11:00:00",
    temperatureC: 31,
    feelsLikeC: 33,
    humidityPct: 60,
    precipitationProbabilityPct: 15,
    precipitationMm: 0,
    weatherCode: 1,
    iconKey: "mostly-clear-day",
    cloudCoverPct: 20,
    visibilityM: null,
    windSpeedKph: 10,
    windDirectionDeg: 200,
    uvIndex: null,
    pressureHpa: null,
  },
  {
    time: "2026-05-19T12:00:00",
    temperatureC: 32,
    feelsLikeC: 34,
    humidityPct: 55,
    precipitationProbabilityPct: 10,
    precipitationMm: 0,
    weatherCode: 0,
    iconKey: "clear-day",
    cloudCoverPct: 10,
    visibilityM: 15000,
    windSpeedKph: 8,
    windDirectionDeg: 160,
    uvIndex: 7.5,
    pressureHpa: 1012,
  },
]

describe("HourlyForecastCards", () => {
  it("renders loading skeletons when isLoading", () => {
    const { container } = render(
      <HourlyForecastCards
        hourly={[]}
        isLoading={true}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(container.querySelector('[aria-busy="true"]')).toBeTruthy()
    expect(container.querySelectorAll(".skeleton-card").length).toBe(5)
  })

  it("renders unavailable message when empty and not loading", () => {
    render(
      <HourlyForecastCards
        hourly={[]}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getByText("Hourly forecast unavailable")).toBeTruthy()
  })

  it("renders Vietnamese unavailable message", () => {
    render(
      <HourlyForecastCards
        hourly={[]}
        isLoading={false}
        locale="vi"
        timezone="Asia/Ho_Chi_Minh"
      />,
    )
    expect(screen.getByText("Dự báo theo giờ không khả dụng")).toBeTruthy()
  })

  it("renders hourly forecast entries", () => {
    render(
      <HourlyForecastCards
        hourly={mockHourly}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getByText(/10:00/)).toBeTruthy()
    expect(screen.getByText(/11:00/)).toBeTruthy()
    expect(screen.getByText(/12:00/)).toBeTruthy()
    expect(screen.getAllByText(/°C/).length).toBeGreaterThanOrEqual(3)
  })

  it("renders feels like temperature", () => {
    render(
      <HourlyForecastCards
        hourly={mockHourly}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    const feelsLike = screen.getAllByText(/Feels like/)
    expect(feelsLike.length).toBeGreaterThanOrEqual(1)
  })

  it("renders humidity and wind icons", () => {
    render(
      <HourlyForecastCards
        hourly={mockHourly}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getAllByText(/💧/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/💨/).length).toBeGreaterThanOrEqual(1)
  })

  it("renders precipitation icon and percentage", () => {
    render(
      <HourlyForecastCards
        hourly={mockHourly}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getByText(/☔\s+20%/)).toBeTruthy()
    expect(screen.getByText(/☔\s+10%/)).toBeTruthy()
  })

  it("renders UV index icon when present", () => {
    render(
      <HourlyForecastCards
        hourly={mockHourly}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.getAllByText(/☀️/).length).toBeGreaterThanOrEqual(1)
  })

  it("omits UV index icon when null", () => {
    render(
      <HourlyForecastCards
        hourly={[mockHourly[1]]}
        isLoading={false}
        locale="en"
        timezone="Asia/Bangkok"
      />,
    )
    expect(screen.queryByText(/☀️/)).toBeNull()
  })

  it("renders icons across locales", () => {
    render(
      <HourlyForecastCards
        hourly={mockHourly}
        isLoading={false}
        locale="vi"
        timezone="Asia/Ho_Chi_Minh"
      />,
    )
    expect(screen.getAllByText(/💧/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/💨/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/☀️/).length).toBeGreaterThanOrEqual(1)
  })
})
