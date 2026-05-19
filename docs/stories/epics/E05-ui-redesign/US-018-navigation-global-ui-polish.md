# US-018 Navigation + Global UI + Polish

## Status

implemented

## Lane

normal

## Product Contract

Redesign the remaining interaction surfaces: City Search Box, Search Results
List, and Language Switcher. Then perform a global polish pass covering all
state variants (loading skeleton, error, empty, stale cache), responsive
behavior, accessibility, and motion.

Use `impeccable craft` (shape then build) on each section. Generate Stitch
screens for the search flow and language switcher.

## Relevant Product Docs

- `docs/product/ui-sections.md` (Navigation & Global UI section)
- `docs/product/app-flow.md` (search flow, language switch flow, state
  boundaries)
- `DESIGN.md` (colors, typography, motion)

## Acceptance Criteria

- `impeccable shape` completed for CitySearchBox, SearchResultsList, and
  LanguageSwitcher.
- Stitch screens generated and approved for search flow and language switcher.
- `src/components/search/CitySearchBox.tsx` updated:
  - Input visually inviting, clear affordance.
  - Loading state shown during debounce → fetch.
- `src/components/search/SearchResultsList.tsx` updated:
  - Results scannable, selection clear.
  - Empty state ("no results") handled.
- `src/components/layout/AppShell.tsx` updated:
  - Loading skeleton for full dashboard (consistent with per-section skeletons).
  - Main weather error state distinct and actionable.
  - Stale cache notice visually integrated, not jarring.
  - Geolocation-denied notice compact and calm.
- `impeccable audit` completed:
  - Color contrast passes WCAG AA for all text.
  - Touch targets >= 44px on mobile.
  - Focus indicators visible.
  - Responsive: all sections usable at 320px width.
- `impeccable polish` completed:
  - Spacing rhythm consistent across all sections.
  - Typography hierarchy clear (>= 1.25 ratio between steps).
  - Motion purposeful (no animation of layout properties).
  - No banned patterns (side-stripe borders, gradient text, glassmorphism,
    hero-metric template, identical card grids).
- All 260+ existing tests pass.
- `npm run typecheck` clean.

## Design Notes

- Components: `CitySearchBox`, `SearchResultsList`, `LanguageSwitcher`,
  `AppShell`
- Colors: `oklch(0.98 0.005 250)` background, `oklch(0.6 0.15 250)` accents.
- Layout: Sticky top-nav, search-dropdown overlay.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | All 261 existing tests pass |
| Integration | WeatherDashboard integration, search flow, language switch flow all pass |
| E2E | Manual browser verification of all state variants |
| Platform | Responsive check at 320px, 768px, 1440px widths |
| Release | `npm run typecheck` + `npm test` all pass. Accessible (WCAG AA). |

## Harness Delta

- Update `docs/product/ui-sections.md` with final visual design notes.

## Evidence

- `npm run typecheck` passed.
- `npm test` passed (261/261).
- Stitch Project: `16306677796199978707`, Screen: `7427bc950546436884ed25f046c2b1ce` (Weather Dashboard Search Redesign).
- Global layout and navigation bar implemented in `AppShell.tsx` and `layout.tsx`.
- Refined CitySearchBox with loading spinner and SearchResultsList with dropdown behavior.
- Updated all relevant tests to match the new UI structure and text.

