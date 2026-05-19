import { describe, it, expect, afterEach, vi } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import SearchResultsList from "./SearchResultsList"
import type { WeatherLocation } from "@/types/weather"

afterEach(cleanup)

const mockResults: WeatherLocation[] = [
  {
    name: "Hanoi",
    adminArea: null,
    country: "Vietnam",
    countryCode: "VN",
    latitude: 21.0245,
    longitude: 105.8412,
    timezone: "Asia/Bangkok",
  },
  {
    name: "Ho Chi Minh City",
    adminArea: "Southeast",
    country: "Vietnam",
    countryCode: "VN",
    latitude: 10.8231,
    longitude: 106.6297,
    timezone: "Asia/Ho_Chi_Minh",
  },
]

describe("SearchResultsList", () => {
  it("renders nothing when hasQuery is false", () => {
    const { container } = render(
      <SearchResultsList
        results={[]}
        isLoading={false}
        hasError={false}
        isTooShort={false}
        hasQuery={false}
        locale="en"
        onSelect={() => {}}
      />,
    )
    expect(container.innerHTML).toBe("")
  })

  it("renders validation hint when isTooShort", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={false}
        hasError={false}
        isTooShort={true}
        hasQuery={true}
        locale="en"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("Type at least 3 characters to search")).toBeTruthy()
  })

  it("renders Vietnamese validation hint", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={false}
        hasError={false}
        isTooShort={true}
        hasQuery={true}
        locale="vi"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("Nhập ít nhất 3 ký tự để tìm kiếm")).toBeTruthy()
  })

  it("renders loading state", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={true}
        hasError={false}
        isTooShort={false}
        hasQuery={true}
        locale="en"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("Searching...")).toBeTruthy()
  })

  it("renders Vietnamese loading state", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={true}
        hasError={false}
        isTooShort={false}
        hasQuery={true}
        locale="vi"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("Đang tìm kiếm...")).toBeTruthy()
  })

  it("renders error state", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={false}
        hasError={true}
        isTooShort={false}
        hasQuery={true}
        locale="en"
        onSelect={() => {}}
      />,
    )
    expect(
      screen.getByText("Search is temporarily unavailable. Please try again"),
    ).toBeTruthy()
  })

  it("renders empty state", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={false}
        hasError={false}
        isTooShort={false}
        hasQuery={true}
        locale="en"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("No cities found")).toBeTruthy()
    expect(screen.getByText("Try a different search term")).toBeTruthy()
  })

  it("renders Vietnamese empty state", () => {
    render(
      <SearchResultsList
        results={[]}
        isLoading={false}
        hasError={false}
        isTooShort={false}
        hasQuery={true}
        locale="vi"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("Không tìm thấy thành phố nào")).toBeTruthy()
    expect(screen.getByText("Thử với từ khóa khác")).toBeTruthy()
  })

  it("renders result list", () => {
    render(
      <SearchResultsList
        results={mockResults}
        isLoading={false}
        hasError={false}
        isTooShort={false}
        hasQuery={true}
        locale="en"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText("Hanoi")).toBeTruthy()
    expect(screen.getAllByText("Vietnam (VN)").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText("Ho Chi Minh City, Southeast")).toBeTruthy()
  })

  it("calls onSelect when a result is clicked", () => {
    const onSelect = vi.fn()
    render(
      <SearchResultsList
        results={mockResults}
        isLoading={false}
        hasError={false}
        isTooShort={false}
        hasQuery={true}
        locale="en"
        onSelect={onSelect}
      />,
    )
    fireEvent.click(screen.getByText("Hanoi"))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith(mockResults[0])
  })
})
