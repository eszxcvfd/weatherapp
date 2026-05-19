# 0004 Stack Choice

Date: 2026-05-19

## Status

Accepted

## Context

The project spec defines a weather dashboard web app for general users with
worldwide city search, Vietnamese/English localization, and Open-Meteo as the
upstream weather provider. Implementation started with US-001 through US-004
(project scaffold, domain types, Open-Meteo client/mappers, storage helpers,
i18n skeleton, and city resolution). No formal architecture decision was
recorded for the stack that was actually chosen during those stories.

## Decision

Use the following stack:

| Concern | Choice | Rationale |
| --- | --- | --- |
| Framework | Next.js (App Router) | Single full-stack app; frontend + API routes in one process. App Router provides file-based routing with `src/app/api/*` for route handlers and `src/app/page.tsx` for the entry point. |
| Language | TypeScript | Static typing for domain models, API envelopes, and component props. All types in `src/types/` are pure type-only exports with no runtime side effects. |
| UI | React (client components) | Next.js App Router with `"use client"` for browser-side components (geolocation, localStorage, user interaction). |
| Weather provider | Open-Meteo (sole provider) | Free, no API key required. Provider layer isolated in `src/lib/open-meteo/`. |
| Reverse geocoding | Nominatim (OpenStreetMap) | Free reverse geocoding for browser geolocation to city name resolution. |
| Persistence | localStorage (browser only) | Three keys: last selected city, language preference, last successful weather payload. Client-only helpers in `src/lib/storage/`. |
| Testing | Vitest | Fast unit/component tests with path aliases (`@/` → `src/`). Config in `vitest.config.ts`. |
| Validation | TypeScript compiler (`tsc --noEmit`) + unit tests | `npm run typecheck` for type safety. `npm test` (vitest run) for unit logic. |

Code organization rules and architecture layers are recorded separately in
`0005-code-organization.md`.

## Alternatives Considered

1. **Separate frontend + backend (Next.js API routes + separate frontend)**.
   Rejected. A single Next.js app simplifies deployment and reduces coordination
   overhead for an MVP with no auth or multi-service needs.
2. **Multiple weather providers with fallback**. Rejected for MVP. Open-Meteo
   alone is sufficient. Provider isolation allows adding a second provider later
   without changing components or types.
3. **Server-side caching or Redis for weather data**. Rejected for MVP.
   Client-side localStorage cache with 10-15 minute window is adequate for the
   scale and complexity of this app.
4. **next-intl or react-i18next for i18n**. Rejected. Simple flat key-value
   dictionaries in `src/lib/i18n/messages.ts` with a `t()` lookup function are
   sufficient for two languages (en/vi) without framework overhead.

## Consequences

Positive:

- Single codebase, single deployment, no external service dependencies beyond
  Open-Meteo and Nominatim.
- TypeScript provides compile-time safety for all domain contracts.
- Provider isolation makes Open-Meteo replaceable without touching components.
- All decisions traceable to SPEC.md and product docs.

Tradeoffs:

- localStorage is browser-only; SSR cannot pre-render weather content. This is
  acceptable for an MVP with no SEO requirement.
- Open-Meteo free tier has rate limits. The app should add debounce for search
  and consider caching for forecast in future phases.
- Nominatim has a usage policy limiting request frequency. Reverse geocoding
  happens only once on first load, so risk is low for MVP.

## Follow-Up

- If Open-Meteo rate limits become a problem, consider adding a server-side
  cache or a second provider with fallback logic.
- If Vietnamese/English i18n scales beyond two languages, migrate to a proper
  i18n framework.
