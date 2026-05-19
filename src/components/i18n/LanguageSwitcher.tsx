"use client"

import type { Locale } from "@/lib/i18n/messages"
import { SUPPORTED_LOCALES } from "@/lib/i18n/messages"

type LanguageSwitcherProps = {
  locale: Locale
  onToggle: (locale: Locale) => void
}

const LANG_LABELS: Record<Locale, string> = {
  en: "EN",
  vi: "VI",
}

export default function LanguageSwitcher({ locale, onToggle }: LanguageSwitcherProps) {
  return (
    <div className="lang-pill" role="group" aria-label="Language switcher">
      {SUPPORTED_LOCALES.map((lang) => {
        const isActive = locale === lang
        return (
          <button
            key={lang}
            className={`lang-btn ${isActive ? "active" : ""}`}
            type="button"
            onClick={() => {
              if (!isActive) onToggle(lang)
            }}
            aria-pressed={isActive}
          >
            {LANG_LABELS[lang]}
          </button>
        )
      })}
    </div>
  )
}
