# US-003 Storage Helpers + i18n Skeleton

## Status

implemented

## Lane

normal

## Epic

E01-foundation (Phase 1: Product and domain foundation)

## Product Contract

Implement the browser storage helpers (preferences + weather cache) and
i18n skeleton (message dictionaries + locale resolution). No UI components
or route handlers are in scope for this story. Storage modules are
client-only; they must not be imported by route handlers.

## Relevant Product Docs

- `docs/product/overview.md`
- `docs/product/data-models.md` (Browser Storage, i18n Message Contract)
- `docs/product/app-flow.md` (File Responsibility Matrix, Import Rules)

## Acceptance Criteria

- `src/lib/storage/preferences.ts` provides client-safe helpers:
  - `readLanguage(): "vi" | "en"` — reads `weather.language` from
    localStorage, defaults to `"en"`.
  - `writeLanguage(lang: "vi" | "en"): void` — writes to
    `weather.language`.
  - `readLastSelectedCity(): WeatherLocation | null` — reads
    `weather.lastSelectedCity`.
  - `writeLastSelectedCity(city: WeatherLocation): void` — writes to
    `weather.lastSelectedCity`.
  - All helpers guard against SSR (`typeof window === "undefined"` return
    fallback/no-op).
- `src/lib/storage/weather-cache.ts` provides client-safe helpers:
  - `readCachedWeather(): WeatherDashboardPayload | null` — reads
    `weather.lastSuccessfulWeatherPayload`.
  - `writeCachedWeather(payload: WeatherDashboardPayload): void` — writes
    payload to `weather.lastSuccessfulWeatherPayload`.
  - `isCacheStale(cachedAt: string): boolean` — pure function, returns
    `true` when cache is older than 15 minutes.
  - Cache window constant `CACHE_WINDOW_MS = 15 * 60 * 1000`.
- `src/lib/i18n/messages.ts` exports:
  - `en` dictionary: all message keys from the i18n contract in
    `docs/product/data-models.md` translated to English.
  - `vi` dictionary: all message keys translated to Vietnamese.
  - `weatherConditionLabels`: `Record<string, { vi: string; en: string }>`
    for all 15 weather conditions.
  - `aqiLabels`: `Record<string, { vi: string; en: string }>` for 6 AQI
    levels.
  - `t(key: string, locale: "vi" | "en"): string` — type-safe translation
    lookup with EN fallback for missing VI keys.
- `src/lib/i18n/locale.ts` exports:
  - `SUPPORTED_LOCALES = ["vi", "en"]` and `type Locale = "vi" | "en"`.
  - `detectBrowserLocale(): "vi" | "en"` — reads `navigator.language`,
    returns `"vi"` on `vi*` prefix match, otherwise `"en"`.
  - `resolveLocale(): "vi" | "en"` — checks saved `weather.language`
    preference first, falls back to browser detection, defaults to
    `"en"`.
- Storage modules must NOT import React components or route handlers.
- Imports follow ownership rules in `docs/product/app-flow.md`.

## Design Notes

- Storage helpers use `localStorage` API directly, gated by
  `typeof window === "undefined"` check for SSR safety.
- `isCacheStale` is a pure function with no DOM dependency — testable
  without browser mocks.
- All storage keys must match the contract:
  `weather.language`, `weather.lastSelectedCity`,
  `weather.lastSuccessfulWeatherPayload`.
- Translation function `t()` uses a flat key lookup + fallback chain.
  Nested key families (e.g. `common.loading`) use dot-delimited strings.
- `detectBrowserLocale` uses `navigator.language` with prefix matching
  (`vi-VN` → `vi`).
- `resolveLocale` is client-only (reads localStorage). For SSR it
  returns `"en"`.
- Messages file is a data module (no side effects, pure lookups).

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | `npm run typecheck` passes; unit tests for storage helpers and locale resolution |
| Integration | N/A (no routes in this story) |
| E2E | N/A |
| Platform | N/A |

## Harness Delta

None.

## Evidence

- Unit: `npm run typecheck` (tsc --noEmit) — 0 errors
- Unit: `npm test` (vitest run) — 76/76 tests pass (including US-002 mappers 25/25)
- Created files:
  - `src/lib/storage/preferences.ts` — read/write language + last city
  - `src/lib/storage/weather-cache.ts` — read/write cached weather + stale check
  - `src/lib/i18n/messages.ts` — en/vi dictionaries, condition labels, AQI labels, `t()` function
  - `src/lib/i18n/locale.ts` — `detectBrowserLocale()`, `resolveLocale()`
- Test files:
  - `src/lib/storage/preferences.test.ts` — 8 tests
  - `src/lib/storage/weather-cache.test.ts` — 6 tests
  - `src/lib/i18n/messages.test.ts` — 19 tests
  - `src/lib/i18n/locale.test.ts` — 8 tests
