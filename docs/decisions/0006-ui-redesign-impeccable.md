# 0006 UI Redesign with Impeccable + Stitch

Date: 2026-05-19

## Status

Proposed

## Context

All 12 MVP user stories across 4 epics are implemented. The dashboard renders
all 6 sections (Location Header, Current Hero, Key Metrics Grid, Hourly Cards,
Daily Forecast, AQI Card) with functional correctness as the primary concern.
The UI was built for behavior first, not aesthetic coherence.

The product now needs a complete visual design pass that:

- Improves visual hierarchy and mobile readability.
- Applies a consistent design system (colors, typography, spacing, motion).
- Addresses loading, error, empty, and stale states with visual polish.
- Maintains all existing behavior and API contracts.
- Provides design reasoning trace via the `impeccable` methodology.
- Prototypes screens in Stitch before implementation.

No backend, API, or data model changes are in scope. This is a UI-surface-only
initiative.

## Decision

1. **Use `impeccable` as the design methodology** with the `product` register
   (design SERVES the product dashboard, not vice versa).

2. **Use Stitch MCP for screen generation and design system management.**
   Screens are generated per-US during implementation, not all up front.

3. **Split into 6 story packets** (US-013 through US-018) following the epic
   structure: context setup, design system in Stitch, then section-by-section
   redesign with a final global polish pass.

4. **Gate each story on existing test suite.** All 260 existing tests must
   continue passing. Component tests are updated when visual expectations
   change, not when backend contracts change (they do not).

5. **Do not change API routes, types, mappers, or provider clients.**
   Only `src/components/*` files are modified.

## Alternatives Considered

1. **Manual CSS rewrite without methodology.** Rejected. No design reasoning
   trace. `impeccable` provides structured critique, polish, and audit steps
   that produce better, more consistent output.

2. **Figma for design then manual implementation.** Rejected. Stitch is
   MCP-native and integrates directly with the agent workflow. No external
   tool chain.

3. **Redesign all sections in one large story.** Rejected. Section-by-section
   stories allow incremental validation and reduce blast radius per change.

## Consequences

Positive:

- Visual hierarchy and mobile readability improve across all 6 dashboard
  sections and 4 interaction states per section.
- Design decisions are traceable through `impeccable` methodology, `PRODUCT.md`,
  `DESIGN.md`, and Stitch screens.
- All existing behavior and tests remain intact.
- Each story is independently verifiable.

Tradeoffs:

- Stitch screen generation is deferred to implementation, not done up front.
  Visual direction emerges incrementally rather than being fully pre-planned.
- `PRODUCT.md` and `DESIGN.md` files are new harness-level artifacts that must
  be maintained as the product evolves.

## Follow-Up

- After US-018 completes, consider adding a visual regression testing layer
  (e.g., screenshot diffing) to `docs/TEST_MATRIX.md`.
- If the design system stabilizes, extract reusable design tokens to a shared
  CSS-in-JS or Tailwind theme.
