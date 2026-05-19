# 0005 Code Organization & Architecture Layers

Date: 2026-05-19

## Status

Accepted

## Context

The stack choice (0004) established which technologies to use, but did not
define how source code should be organized within the project. During initial
stories (US-001 through US-004), a consistent directory structure and import
boundary rules emerged. These rules must be recorded as a decision to keep the
codebase predictable as more stories are implemented.

## Decision

Organize source code into the following layers with strict import boundaries:

### Directory Structure

```text
src/types/                 Domain types (side-effect free)
src/lib/open-meteo/        Provider isolation (client + mappers)
src/lib/weather/           Formatting, icons, stale policy
src/lib/i18n/              Messages, locale detection
src/lib/storage/           Client-only localStorage helpers
src/lib/location/          City resolution (geolocation → saved → Hanoi)
src/app/api/*/             Route handlers (validate → fetch → normalize → respond)
src/components/            React render components (no provider imports)
src/app/page.tsx → AppShell → WeatherDashboard → leaf components
```

### Import & Ownership Rules

- `src/app/api/*` imports only from `src/lib/*` and `src/types/*`.
- `src/components/*` must not import from `src/lib/open-meteo/*`.
- `WeatherDashboard` is render-only (no fetch, no storage, no provider helpers).
- `src/lib/open-meteo/mappers.ts` is the sole raw-provider normalization point.
- `src/lib/storage/*` is client-only; must not be used in route handlers.

## Alternatives Considered

1. **Feature-first directory grouping** (e.g., `src/features/weather/`,
   `src/features/location/`). Rejected for MVP. Layer-first grouping keeps
   cross-cutting concerns (types, i18n, storage) visible in one place and
   avoids premature feature boundaries that may change as the app grows.

2. **Monolithic `src/lib/` with no sub-package boundaries**. Rejected. Each
   `src/lib/*` sub-package has a single responsibility and explicit imports.
   This prevents circular dependencies and makes the provider boundary
   enforceable by convention.

## Consequences

Positive:

- Every file's role is predictable from its directory path.
- Import rules prevent route handlers from depending on browser APIs and vice
  versa.
- Provider isolation is physically enforced by directory boundaries.

Tradeoffs:

- Some components may need utility helpers from multiple `src/lib/*`
  sub-packages, increasing import boilerplate.
- The layer structure is not enforced by tooling; it relies on code review and
  team discipline.

## Follow-Up

- If the layer structure grows complex, consider adding an ESLint plugin or
  custom rule (`import/no-restricted-paths`) to enforce import boundaries.
- If a new provider is added, verify that its isolation follows the same
  pattern as `src/lib/open-meteo/`.
