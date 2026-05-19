# Test Matrix

This file maps product behavior to proof.

US-001 through US-004 are implemented with typecheck and unit test evidence.
US-005 through US-012 are planned with story packets and validation expectations.
Do not mark a row implemented until tests or validation evidence exist.

## Status Values

| Status | Meaning |
| --- | --- |
| planned | Accepted as intended behavior, not implemented |
| in_progress | Actively being built |
| implemented | Implemented and proof exists |
| changed | Contract changed after earlier implementation |
| retired | No longer part of the product contract |

## Matrix

| Story | Contract | Unit | Integration | E2E | Platform | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| US-001 | Project scaffold + domain types | tsc --noEmit | no | no | dev server | implemented | `npm run typecheck` passes, `npx next` 0 errors |
| US-002 | Open-Meteo client + mappers | mappers + helpers | provider normalization | no | no | implemented | `npm run typecheck` passes, `npm test` 25/25 mapper tests pass |
| US-003 | Storage helpers + i18n skeleton | storage + i18n unit | no | no | no | implemented | `npm run typecheck` passes, `npm test` 41/41 US-003 tests pass |
| US-004 | City resolution flow | resolution logic | geolocation fallback | no | no | implemented | `npm run typecheck` passes, `npm test` 16/16 US-004 tests pass |
| US-005 | Weather route + Location Header + Current Hero | formatting + icons | /api/weather live response | no | no | planned | none |
| US-006 | Key Metrics Grid + Daily Forecast | formatting + rendering | daily integration with route | no | no | planned | none |
| US-007 | Search route + autocomplete UI | validation + formatting | /api/search response | no | no | planned | none |
| US-008 | Hourly Forecast Cards | formatting + rendering | hourly integration with route | no | no | planned | none |
| US-009 | Language detection + switcher | locale resolution | language persistence | no | no | planned | none |
| US-010 | AQI route + AQI card | AQI normalization | /api/air-quality response | no | no | planned | none |
| US-011 | Stale cache fallback + error states | stale-policy unit | cache fallback flow | no | no | planned | none |
| US-012 | Test coverage + performance | all unit suites | integration test suite | E2E flows | platform smoke | planned | none |

## Evidence Rules

- Unit proof covers pure domain and application rules.
- Integration proof covers backend enforcement, data integrity, provider
  behavior, jobs, or service contracts.
- E2E proof covers user-visible browser flows.
- Platform proof covers only shell, deployment, mobile, desktop, or runtime
  behavior that cannot be proven in lower layers.
- A story can be implemented without every proof column if the story packet
  explains why.
