import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"

afterEach(cleanup)
import LocationHeader from "./LocationHeader"
import type { WeatherLocation } from "@/types/weather"

const hanoi: WeatherLocation = {
  name: "Hanoi",
  adminArea: null,
  country: "Vietnam",
  countryCode: "VN",
  latitude: 21.0245,
  longitude: 105.8412,
  timezone: "Asia/Bangkok",
}

describe("LocationHeader", () => {
  it("renders city name and country", () => {
    render(
      <LocationHeader
        location={hanoi}
        permissionDenied={false}
        locale="en"
        fetchedAt={null}
        isStale={false}
      />,
    )
    expect(screen.getByText("Hanoi")).toBeTruthy()
    expect(screen.getByText("Vietnam")).toBeTruthy()
  })

  it("renders admin area when present", () => {
    const locationWithAdmin: WeatherLocation = {
      ...hanoi,
      adminArea: "Hanoi Capital Region",
    }
    render(
      <LocationHeader
        location={locationWithAdmin}
        permissionDenied={false}
        locale="en"
        fetchedAt={null}
        isStale={false}
      />,
    )
    expect(screen.getByText("Hanoi")).toBeTruthy()
    expect(screen.getByText(/Hanoi Capital Region/)).toBeTruthy()
    expect(screen.getByText(/Vietnam/)).toBeTruthy()
  })

  it("renders stale notice when isStale is true", () => {
    render(
      <LocationHeader
        location={hanoi}
        permissionDenied={false}
        locale="en"
        fetchedAt="2026-05-19T12:00:00"
        isStale={true}
      />,
    )
    expect(screen.getByText(/Showing cached weather from/)).toBeTruthy()
  })

  it("renders permission denied notice", () => {
    render(
      <LocationHeader
        location={hanoi}
        permissionDenied={true}
        locale="en"
        fetchedAt={null}
        isStale={false}
      />,
    )
    expect(
      screen.getByText("Location access denied. You can search for a city manually"),
    ).toBeTruthy()
  })

  it("does not render refresh info when fetchedAt is null", () => {
    render(
      <LocationHeader
        location={hanoi}
        permissionDenied={false}
        locale="en"
        fetchedAt={null}
        isStale={false}
      />,
    )
    expect(screen.queryByText(/Updated/)).toBeNull()
  })
})
