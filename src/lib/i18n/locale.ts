import { readLanguage } from "@/lib/storage/preferences"
import type { Locale } from "./messages"
import { SUPPORTED_LOCALES } from "./messages"

export type { Locale } from "./messages"
export { SUPPORTED_LOCALES } from "./messages"

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "en"
  try {
    const lang = navigator.language
    if (lang.startsWith("vi")) return "vi"
    return "en"
  } catch {
    return "en"
  }
}

export function resolveLocale(): Locale {
  if (typeof localStorage !== "undefined") {
    try {
      const raw = localStorage.getItem("weather.language")
      if (raw === "vi") return "vi"
      if (raw === "en") return "en"
    } catch {
      // storage unavailable — fall through
    }
  }
  return detectBrowserLocale()
}
