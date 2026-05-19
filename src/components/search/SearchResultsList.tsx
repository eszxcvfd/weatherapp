"use client"

import type { WeatherLocation } from "@/types/weather"
import { t } from "@/lib/i18n/messages"
import type { Locale } from "@/lib/i18n/messages"

type SearchResultsListProps = {
  results: WeatherLocation[]
  isLoading: boolean
  hasError: boolean
  isTooShort: boolean
  hasQuery: boolean
  locale: Locale
  onSelect: (location: WeatherLocation) => void
}

export default function SearchResultsList({
  results,
  isLoading,
  hasError,
  isTooShort,
  hasQuery,
  locale,
  onSelect,
}: SearchResultsListProps) {
  if (!hasQuery) return null

  let content

  if (isTooShort) {
    content = (
      <div style={{ padding: "12px 16px", fontSize: "0.875rem", color: "oklch(0.5 0.01 250)" }}>
        {t("search.validationTooShort", locale).replace("{count}", "3")}
      </div>
    )
  } else if (isLoading) {
    // Spinner is already in the input box, so we can just show a subtle text or nothing
    content = (
      <div style={{ padding: "12px 16px", fontSize: "0.875rem", color: "oklch(0.5 0.01 250)" }}>
        {t("search.loading", locale)}
      </div>
    )
  } else if (hasError) {
    content = (
      <div style={{ padding: "12px 16px", fontSize: "0.875rem", color: "oklch(0.4 0.2 20)" }}>
        {t("search.upstreamError", locale)}
      </div>
    )
  } else if (results.length === 0) {
    content = (
      <div style={{ padding: "12px 16px", textAlign: "center" }}>
        <p style={{ fontWeight: 600, color: "oklch(0.2 0.01 250)" }}>{t("search.empty", locale)}</p>
        <p style={{ fontSize: "0.75rem", color: "oklch(0.5 0.01 250)", marginTop: "4px" }}>
          {t("search.refineHint", locale)}
        </p>
      </div>
    )
  } else {
    content = (
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {results.map((loc, i) => (
          <li key={`${loc.latitude}-${loc.longitude}-${i}`}>
            <button
              className="search-result-item"
              type="button"
              onClick={() => onSelect(loc)}
            >
              <div style={{ fontWeight: 600 }}>
                {loc.name}{loc.adminArea ? `, ${loc.adminArea}` : ""}
              </div>
              <div style={{ fontSize: "0.75rem", color: "oklch(0.5 0.01 250)" }}>
                {loc.country} ({loc.countryCode})
              </div>
            </button>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="search-dropdown">
      {content}
    </div>
  )
}
