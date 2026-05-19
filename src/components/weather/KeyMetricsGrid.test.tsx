import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import KeyMetricsGrid from "./KeyMetricsGrid"
import type { CurrentWeather } from "@/types/weather"

afterEach(cleanup)

const mockCurrent: CurrentWeather = {
  observedAt: "2026-05-19T12:00:00",
  temperatureC: 31.2,
  feelsLikeC: 36.1,
  realFeelShadeC: 28.5,
  heatIndexC: 36.1,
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

describe("KeyMetricsGrid", () => {
  it("renders loading skeleton when isLoading", () => {
    const { container } = render(
      <KeyMetricsGrid
        current={null}
        isLoading={true}
        hasError={false}
        locale="en"
      />,
    )
    expect(container.querySelector('[aria-busy="true"]')).toBeTruthy()
    expect(container.querySelectorAll(".skeleton-card").length).toBe(4)
  })

  it("renders all live metric fields", () => {
    render(
      <KeyMetricsGrid
        current={mockCurrent}
        isLoading={false}
        hasError={false}
        locale="en"
      />,
    )
    expect(screen.getByText("RealFeel Shade")).toBeTruthy()
    expect(screen.getByText("29°C")).toBeTruthy()
    expect(screen.getByText("Heat Index")).toBeTruthy()
    expect(screen.getByText("36°C")).toBeTruthy()
    expect(screen.getByText("Humidity")).toBeTruthy()
    expect(screen.getByText("68%")).toBeTruthy()
    expect(screen.getByText("Precipitation")).toBeTruthy()
    expect(screen.getByText("0 mm")).toBeTruthy()
    expect(screen.getByText("Pressure")).toBeTruthy()
    expect(screen.getByText("1007 hPa")).toBeTruthy()
    expect(screen.getByText("Wind")).toBeTruthy()
    expect(screen.getByText("15 km/h SE")).toBeTruthy()
    expect(screen.getByText("Cloud cover")).toBeTruthy()
    expect(screen.getByText("45%")).toBeTruthy()
  })

  it("drops heat index card when heatIndexC is null", () => {
    const noHeat: CurrentWeather = { ...mockCurrent, heatIndexC: null }
    render(
      <KeyMetricsGrid
        current={noHeat}
        isLoading={false}
        hasError={false}
        locale="en"
      />,
    )
    expect(screen.queryByText("Heat Index")).toBeNull()
  })

  it("drops realFeelShade card when realFeelShadeC is null", () => {
    const noShade: CurrentWeather = { ...mockCurrent, realFeelShadeC: null }
    render(
      <KeyMetricsGrid
        current={noShade}
        isLoading={false}
        hasError={false}
        locale="en"
      />,
    )
    expect(screen.queryByText("RealFeel Shade")).toBeNull()
  })

  it("shows unavailable when hasError and no data", () => {
    render(
      <KeyMetricsGrid
        current={null}
        isLoading={false}
        hasError={true}
        locale="en"
      />,
    )
    expect(screen.getByText("Current weather unavailable")).toBeTruthy()
  })

  it("renders Vietnamese labels", () => {
    render(
      <KeyMetricsGrid
        current={mockCurrent}
        isLoading={false}
        hasError={false}
        locale="vi"
      />,
    )
    expect(screen.getByText("Cảm giác thực trong bóng râm")).toBeTruthy()
    expect(screen.getByText("Chỉ số nhiệt")).toBeTruthy()
    expect(screen.getByText("Độ ẩm")).toBeTruthy()
    expect(screen.getByText("Áp suất")).toBeTruthy()
    expect(screen.getByText("Mây che phủ")).toBeTruthy()
  })
})
