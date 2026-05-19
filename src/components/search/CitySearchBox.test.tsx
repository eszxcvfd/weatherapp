import { describe, it, expect, afterEach, vi } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import CitySearchBox from "./CitySearchBox"

afterEach(cleanup)

describe("CitySearchBox", () => {
  it("renders input with placeholder from i18n", () => {
    render(<CitySearchBox locale="en" isLoading={false} onChange={() => {}} />)
    const input = screen.getByPlaceholderText("Search for a city...")
    expect(input).toBeTruthy()
  })

  it("renders Vietnamese placeholder", () => {
    render(<CitySearchBox locale="vi" isLoading={false} onChange={() => {}} />)
    const input = screen.getByPlaceholderText("Tìm kiếm thành phố...")
    expect(input).toBeTruthy()
  })

  it("calls onChange on input change", () => {
    const onChange = vi.fn()
    render(<CitySearchBox locale="en" isLoading={false} onChange={onChange} />)
    const input = screen.getByPlaceholderText("Search for a city...")
    fireEvent.change(input, { target: { value: "ha" } })
    expect(onChange).toHaveBeenCalledWith("ha")
  })

  it("calls onChange with trimmed value", () => {
    const onChange = vi.fn()
    render(<CitySearchBox locale="en" isLoading={false} onChange={onChange} />)
    const input = screen.getByPlaceholderText("Search for a city...")
    fireEvent.change(input, { target: { value: "  ha  " } })
    expect(onChange).toHaveBeenCalledWith("ha")
  })

  it("renders loading spinner when isLoading is true", () => {
    render(<CitySearchBox locale="en" isLoading={true} onChange={() => {}} />)
    expect(screen.getByRole("status")).toBeTruthy()
  })
})
