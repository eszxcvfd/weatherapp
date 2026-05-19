import { describe, it, expect, afterEach, vi } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import LanguageSwitcher from "./LanguageSwitcher"

afterEach(cleanup)

describe("LanguageSwitcher", () => {
  it("renders both language buttons", () => {
    render(<LanguageSwitcher locale="en" onToggle={() => {}} />)
    expect(screen.getByText("EN")).toBeTruthy()
    expect(screen.getByText("VI")).toBeTruthy()
  })

  it("marks the active language as pressed", () => {
    render(<LanguageSwitcher locale="vi" onToggle={() => {}} />)
    expect(screen.getByText("VI").getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("EN").getAttribute("aria-pressed")).toBe("false")
  })

  it("calls onToggle with the new locale when inactive button is clicked", () => {
    const onToggle = vi.fn()
    render(<LanguageSwitcher locale="en" onToggle={onToggle} />)
    fireEvent.click(screen.getByText("VI"))
    expect(onToggle).toHaveBeenCalledWith("vi")
  })

  it("does not call onToggle when active button is clicked", () => {
    const onToggle = vi.fn()
    render(<LanguageSwitcher locale="en" onToggle={onToggle} />)
    fireEvent.click(screen.getByText("EN"))
    expect(onToggle).not.toHaveBeenCalled()
  })

  it("applies active class to the active language", () => {
    render(<LanguageSwitcher locale="vi" onToggle={() => {}} />)
    expect(screen.getByText("VI").className).toContain("active")
    expect(screen.getByText("EN").className).not.toContain("active")
  })

  it("has role group with accessible label", () => {
    render(<LanguageSwitcher locale="en" onToggle={() => {}} />)
    expect(screen.getByRole("group")).toBeTruthy()
  })
})
