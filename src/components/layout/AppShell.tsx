"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import { resolveCity, getBrowserTimezone } from "@/lib/location/resolve-city"
import type { CityResolutionResult } from "@/lib/location/resolve-city"
import type { WeatherLocation, WeatherDashboardPayload, AirQualitySnapshot } from "@/types/weather"
import { readLanguage, writeLanguage, writeLastSelectedCity } from "@/lib/storage/preferences"
import { readCachedWeather, writeCachedWeather } from "@/lib/storage/weather-cache"
import { shouldUseCache } from "@/lib/weather/stale-policy"
import type { Locale } from "@/lib/i18n/messages"
import type { AirQualityResponse, SearchResponse } from "@/types/api"
import WeatherDashboard from "@/components/weather/WeatherDashboard"
import CitySearchBox from "@/components/search/CitySearchBox"
import SearchResultsList from "@/components/search/SearchResultsList"
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher"

export default function AppShell() {
  const [result, setResult] = useState<CityResolutionResult | null>(null)
  const [weather, setWeather] = useState<WeatherDashboardPayload | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)

  const [aqiData, setAqiData] = useState<AirQualitySnapshot | null>(null)
  const [aqiLoading, setAqiLoading] = useState(false)
  const [aqiError, setAqiError] = useState(false)
  const fetchedAqiRef = useRef(false)

  const [locale, setLocale] = useState<Locale>("en")

  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<WeatherLocation[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState(false)
  const [searchKey, setSearchKey] = useState(0)

  const isTooShort = searchQuery.length > 0 && searchQuery.length < 3

  useEffect(() => {
    setLocale(readLanguage())
  }, [])

  useEffect(() => {
    resolveCity().then(setResult)
  }, [])

  const fetchWeather = useCallback((location: WeatherLocation) => {
    const timezone = location.timezone || getBrowserTimezone()

    setIsLoading(true)
    setHasError(false)

    fetch(
      `/api/weather?lat=${location.latitude}&lon=${location.longitude}&timezone=${encodeURIComponent(timezone)}`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("Weather fetch failed")
        return res.json()
      })
      .then((body: { data: WeatherDashboardPayload }) => {
        const fresh = body.data
        fresh.location = location
        setWeather(fresh)
        writeCachedWeather(fresh)
        setIsLoading(false)
      })
      .catch(() => {
        const cached = readCachedWeather()
        if (shouldUseCache(true, cached)) {
          setWeather({ ...cached!, isStale: true })
        } else {
          setHasError(true)
        }
        setIsLoading(false)
      })
  }, [])

  useEffect(() => {
    if (!result) return
    fetchWeather(result.location)
  }, [result, fetchWeather])

  useEffect(() => {
    if (!weather || fetchedAqiRef.current) return
    fetchedAqiRef.current = true

    const { latitude, longitude, timezone } = weather.location
    const tz = timezone || getBrowserTimezone()

    setAqiLoading(true)
    setAqiError(false)

    fetch(
      `/api/air-quality?lat=${latitude}&lon=${longitude}&timezone=${encodeURIComponent(tz)}`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("AQI fetch failed")
        return res.json()
      })
      .then((body: AirQualityResponse) => {
        setAqiData(body.data)
        setAqiLoading(false)
      })
      .catch(() => {
        setAqiError(true)
        setAqiLoading(false)
      })
  }, [weather])

  function handleSearchChange(query: string) {
    setSearchQuery(query)

    if (query.length < 3) {
      setSearchResults([])
      setSearchError(false)
      setSearchLoading(false)
      return
    }

    setSearchLoading(true)
    setSearchError(false)

    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Search failed")
        return res.json()
      })
      .then((body: SearchResponse) => {
        setSearchResults(body.results)
        setSearchLoading(false)
      })
      .catch(() => {
        setSearchError(true)
        setSearchLoading(false)
      })
  }

  function handleSelectCity(location: WeatherLocation) {
    writeLastSelectedCity(location)
    setSearchQuery("")
    setSearchResults([])
    setSearchKey((k) => k + 1)
    setAqiData(null)
    setAqiError(false)
    fetchedAqiRef.current = false
    fetchWeather(location)
  }

  function handleLanguageToggle(lang: Locale) {
    writeLanguage(lang)
    setLocale(lang)
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "oklch(0.98 0.005 250)" }}>
      <header className="top-nav">
        <div className="brand-logo">Weather</div>
        <div className="nav-actions">
          <LanguageSwitcher locale={locale} onToggle={handleLanguageToggle} />
        </div>
      </header>

      <main>
        <div className="search-container">
          <CitySearchBox
            key={searchKey}
            locale={locale}
            isLoading={searchLoading}
            onChange={handleSearchChange}
          />
          <SearchResultsList
            results={searchResults}
            isLoading={searchLoading}
            hasError={searchError}
            isTooShort={isTooShort}
            hasQuery={searchQuery.length > 0}
            locale={locale}
            onSelect={handleSelectCity}
          />
        </div>

        {!result ? (
          <div style={{ padding: "48px 24px", textAlign: "center", color: "oklch(0.5 0.01 250)" }}>
            <div className="search-spinner" style={{ position: "relative", margin: "0 auto 16px", right: "auto" }} />
            <p aria-live="polite">Detecting your location...</p>
          </div>
        ) : (
          <WeatherDashboard
            weather={weather}
            isLoading={isLoading}
            isStale={weather?.isStale ?? false}
            hasError={hasError}
            locale={locale}
            permissionDenied={result.permissionDenied}
            aqiData={aqiData}
            aqiLoading={aqiLoading}
            aqiError={aqiError}
          />
        )}
      </main>
    </div>
  )
}
