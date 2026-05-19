# Story Backlog

## Candidate Epics

| Epic | Description | Phase | Status |
| --- | --- | --- | --- |
| E01-foundation | Next.js scaffold, types, Open-Meteo client & mappers, storage helpers, i18n skeleton | 1 | done |
| E02-core-weather | City resolution, forecast route + normalization, Location Header, Current Hero, Metrics Grid, Daily Forecast | 2 | in_progress |
| E03-search-hourly-i18n | Geocoding search, autocomplete, Hourly Cards, language detection + switcher | 3 | unsliced |
| E04-aqi-resilience | Optional AQI route + card, unavailable states, stale cache fallback, test coverage, polish | 4 | unsliced |

## Active Stories

| Story | Epic | Title | Status |
| --- | --- | --- | --- |
| US-001 | E01-foundation | Project scaffold + domain types | implemented |
| US-002 | E01-foundation | Open-Meteo client, forecast/geocoding/AQI helpers + mappers | implemented |
| US-003 | E01-foundation | Storage helpers + i18n skeleton | implemented |
| US-004 | E02-core-weather | City resolution (geolocation → saved → Hanoi) | implemented |
| US-005 | E02-core-weather | Weather route + Location Header + Current Hero | planned |
| US-006 | E02-core-weather | Key Metrics Grid + Daily Forecast | planned |
| US-007 | E03-search-hourly-i18n | Geocoding search route + autocomplete UI | planned |
| US-008 | E03-search-hourly-i18n | Hourly Forecast Cards | planned |
| US-009 | E03-search-hourly-i18n | Language detection + manual switcher | planned |
| US-010 | E04-aqi-resilience | AQI route + AQI card | planned |
| US-011 | E04-aqi-resilience | Stale cache fallback + error states | planned |
| US-012 | E04-aqi-resilience | Test coverage + performance tuning | planned |

## Creation Rule

Create individual story packet files from `docs/templates/story.md` when a story
enters `in_progress`. Do not create all packets up front.
