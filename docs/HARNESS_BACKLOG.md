# Harness Backlog

Use this file when an agent discovers a missing harness capability but should
not change the operating model immediately.

## Template

```md
## Missing Harness Capability

### Title

Short name.

### Discovered While

Task or story that exposed the gap.

### Current Pain

What was hard, repeated, ambiguous, or unsafe?

### Suggested Improvement

What should be added or changed?

### Risk

Tiny, normal, or high-risk.

### Status

proposed | accepted | implemented | rejected
```

## Items

### Missing jsdom/happy-dom

#### Title

Add jsdom or happy-dom for React component render tests.

#### Discovered While

US-004 — LocationHeader render tests require component mounting.

#### Current Pain

React components like `LocationHeader` cannot be tested in unit tests. Only pure logic tests are possible. This limits validation of UI behavior.

#### Suggested Improvement

Install `@testing-library/react` + `jsdom`, configure `environment: "jsdom"` in vitest config, and add a `vitest.setup.ts`.

#### Risk

tiny

#### Status

proposed

### next.config.ts not supported by Next.js 14

#### Title

Rename next.config.ts to next.config.mjs for lint compatibility.

#### Discovered While

Running `npm run lint` during US-004 validation.

#### Current Pain

`next lint` crashes because Next.js 14 requires `.js` or `.mjs` config files.

#### Suggested Improvement

Rename `next.config.ts` to `next.config.mjs` to enable lint.

#### Risk

tiny

#### Status

proposed

