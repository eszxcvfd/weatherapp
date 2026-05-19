# US-009 Language Detection + Manual Switcher

## Status

completed

## Lane

normal

## Epic

E03-search-hourly-i18n (Phase 3: Search + hourly + i18n)

## Product Contract

Implement the language detection and manual switcher UI. Detect browser language on first load and resolve locale via the existing `resolveLocale()` helper. Provide a language toggle UI element (e.g., EN/VI switch) that updates locale state, persists the choice to localStorage via `writeLanguage()`, and triggers re-render of all translated UI elements.

## Relevant Product Docs

- `docs/product/app-flow.md` — Language Switch Flow, file responsibility matrix
- `docs/product/data-models.md` — i18n Message Contract, UserPreferences
- `docs/product/ui-sections.md` — Language Switcher

## Acceptance Criteria

- [x] `src/components/i18n/LanguageSwitcher.tsx` renders a toggle between Vietnamese and English.
- [x] On toggle, `writeLanguage()` persists the new locale to localStorage.
- [x] Toggle updates active locale in AppShell state, causing re-render with translated messages.
- [x] LanguageSwitcher shows the current active language visually.
- [x] On first load, `resolveLocale()` checks saved preference, falls back to `detectBrowserLocale()`, defaults to `"en"`.
- [x] LanguageSwitcher is render-only: receives current locale + onToggle callback as props.
- [x] All existing tests pass. `npm run typecheck` passes.

## Design Notes

- Components:
  - `LanguageSwitcher.tsx` — simple toggle button or segmented control.
  - Existing `src/lib/i18n/locale.ts` provides `detectBrowserLocale()` and `resolveLocale()`.
  - Existing `src/lib/storage/preferences.ts` provides `readLanguage()` and `writeLanguage()`.
- Domain rules:
  - Language switch is immediate; no full page reload.
  - Preference persists across sessions via localStorage.
  - No SSR considerations — first render uses `"en"`, then client-side detection runs.

### New/Modified Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/i18n/LanguageSwitcher.tsx` | CREATE | Toggle between VI/EN. Receives locale + onToggle callback. |
| `src/components/layout/AppShell.tsx` | MODIFY | Wire language state, pass locale + toggle to LanguageSwitcher. |

### Test Files

| File | Action | Responsibility |
| --- | --- | --- |
| `src/components/i18n/LanguageSwitcher.test.tsx` | CREATE | Render tests: toggle rendering, click toggles callback, active state highlight. |

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | LanguageSwitcher render tests: shows current locale, click fires onToggle, visual active state. |
| Integration | Toggle persists to localStorage via `writeLanguage()`. Re-render shows translated messages. |
| E2E | no |
| Platform | no |

## Harness Delta

- N/A

## Evidence

- `src/components/i18n/LanguageSwitcher.tsx` created: render-only EN/VI toggle with aria-pressed, bold active state.
- `src/components/layout/AppShell.tsx` modified: `handleLanguageToggle` calls `writeLanguage()` and `setLocale()`, passes locale + toggle to LanguageSwitcher.
- `src/lib/i18n/messages.ts` extended: added `language.en`, `language.vi`, `language.switchTo` keys in both locales.
- First-load detection: existing `resolveLocale()` reads localStorage → `detectBrowserLocale()` → `"en"` default.
- Validation: `npm run typecheck` passes, `npm test` 204/204 pass (6 new: LanguageSwitcher render tests).
