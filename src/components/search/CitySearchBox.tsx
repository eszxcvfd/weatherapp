"use client"

import { useState, useEffect, useRef } from "react"
import { t } from "@/lib/i18n/messages"
import type { Locale } from "@/lib/i18n/messages"

type CitySearchBoxProps = {
  locale: Locale
  isLoading: boolean
  onChange: (query: string) => void
}

export default function CitySearchBox({ locale, isLoading, onChange }: CitySearchBoxProps) {
  const [value, setValue] = useState("")
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value
    setValue(next)

    if (timerRef.current) clearTimeout(timerRef.current)

    if (next.trim().length >= 3) {
      timerRef.current = setTimeout(() => {
        onChange(next.trim())
      }, 350)
    } else {
      onChange(next.trim())
    }
  }

  return (
    <div className="search-input-wrapper">
      <span className="search-icon-left" aria-hidden="true">🔍</span>
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={handleChange}
        placeholder={t("search.placeholder", locale)}
        aria-label={t("search.placeholder", locale)}
      />
      {isLoading && <div className="search-spinner" role="status" aria-label="Searching..." />}
    </div>
  )
}
