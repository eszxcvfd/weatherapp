# US-013 Impeccable Context Setup (PRODUCT.md + DESIGN.md)

## Status

completed

## Lane

normal

## Product Contract

The `impeccable` skill requires two context files before any design work:
`PRODUCT.md` (users, brand, tone, anti-references, register) and `DESIGN.md`
(colors, typography, elevation, components). This story creates both files from
the existing product documentation and the current codebase.

Run `impeccable teach` to build `PRODUCT.md` from product docs, then run
`impeccable document` to extract `DESIGN.md` from the current codebase's visual
patterns.

## Relevant Product Docs

- `docs/product/overview.md`
- `docs/product/ui-sections.md`
- `docs/product/app-flow.md`

## Acceptance Criteria

- `PRODUCT.md` exists at project root with non-placeholder content (>200 chars).
- `PRODUCT.md` defines: target users (general users, vi/en, mobile-first,
  no login), brand voice, anti-references, and register (`product`).
- `DESIGN.md` exists at project root with non-placeholder content (>200 chars).
- `DESIGN.md` captures: color palette from current codebase, typography scale,
  component patterns, existing visual conventions.
- Register is confirmed as `product` (weather dashboard where design SERVES
  the product).

## Design Notes

- Commands: none
- Queries: none
- API: none
- Tables: none
- Domain rules: none
- UI surfaces: editorial (context files only, no code changes)

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Not applicable |
| Integration | Not applicable |
| E2E | Not applicable |
| Platform | Not applicable |
| Release | `PRODUCT.md` and `DESIGN.md` exist with >200 chars each. Files are valid markdown. |

## Harness Delta

- New harness artifacts: `PRODUCT.md` and `DESIGN.md` at project root.
- These become part of the source-of-truth hierarchy for future design work.

## Evidence

- `PRODUCT.md` created at project root (2316 chars).
- `DESIGN.md` created at project root (3627 chars) with "Restrained" OKLCH color strategy and typographic hierarchy.
- Context verified with `impeccable` loader script.
- Register confirmed as `product`.

