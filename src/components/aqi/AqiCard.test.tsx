import { describe, it, expect, afterEach } from "vitest"
import { render, cleanup } from "@testing-library/react"
import AqiCard from "./AqiCard"
import type { AirQualitySnapshot } from "@/types/weather"

afterEach(cleanup)

const mockSnapshot: AirQualitySnapshot = {
  observedAt: "2026-05-19T10:00:00Z",
  aqiValue: 74,
  aqiLabel: "Moderate",
  pm2_5: 28.4,
  pm10: 42.1,
  no2: 14.2,
  o3: 36.7,
  additionalPollutants: {},
  unavailableReason: null,
}

describe("AqiCard", () => {
  it("renders loading placeholder when isLoading is true", () => {
    const { getByText } = render(
      <AqiCard data={null} isLoading={true} hasError={false} locale="en" />,
    )
    expect(getByText("Loading air quality...")).toBeDefined()
  })

  it("renders AQI data when snapshot is provided", () => {
    const { getByText } = render(
      <AqiCard data={mockSnapshot} isLoading={false} hasError={false} locale="en" />,
    )
    expect(getByText("Air Quality Index")).toBeDefined()
    expect(getByText("74")).toBeDefined()
    expect(getByText("Moderate")).toBeDefined()
    expect(getByText("28")).toBeDefined()
    expect(getByText("42")).toBeDefined()
    expect(getByText("14")).toBeDefined()
    expect(getByText("37")).toBeDefined()
  })

  it("renders unavailable message when data is null", () => {
    const { getByText } = render(
      <AqiCard data={null} isLoading={false} hasError={false} locale="en" />,
    )
    expect(getByText("Air quality data unavailable")).toBeDefined()
  })

  it("renders unavailable message when unavailableReason is set", () => {
    const unavailable: AirQualitySnapshot = {
      ...mockSnapshot,
      aqiValue: null,
      aqiLabel: null,
      unavailableReason: "AQI data not available for this location",
    }
    const { getByText } = render(
      <AqiCard data={unavailable} isLoading={false} hasError={false} locale="en" />,
    )
    expect(getByText("Air quality data unavailable")).toBeDefined()
  })

  it("renders error state when hasError is true", () => {
    const { getByText } = render(
      <AqiCard data={null} isLoading={false} hasError={true} locale="en" />,
    )
    expect(getByText("Failed to load air quality")).toBeDefined()
  })

  it("shows Vietnamese labels when locale is vi", () => {
    const { getByText } = render(
      <AqiCard data={mockSnapshot} isLoading={false} hasError={false} locale="vi" />,
    )
    expect(getByText("Chỉ số chất lượng không khí")).toBeDefined()
    expect(getByText("Trung bình")).toBeDefined()
  })
})
