---
id: unit-tests
title: Package unit tests
scope: packages/*/tests/
triggers:
  - writing or updating unit tests
  - adding test coverage for new behavior
  - fixing failing tests
  - reviewing test changes
  - running package tests
---

# unit-tests

Write and maintain unit tests under `packages/<pkg>/tests/` using the established br-utils-js conventions. The runner, naming, imports, archetypes, test file roles, Better Specs structure, error-testing patterns, assertions, and running commands live in [Package unit tests](../docs/unit-tests.md).

## Agent instructions

- Tests use **Bun's built-in test runner** (`bun:test`). Do not add Jest, Vitest, or other test frameworks.
- Tests live in `tests/` (never `src/`), use the `.spec.ts` suffix, and name files after the unit under test.
- Test-only changes are **dev-only**, so do not add a changeset for test edits or coverage tooling.
- If the change adds or removes a **public export**, plan updates to `output.spec.ts`.

## Checklist

- [ ] New behavior has at least one focused `it` in the appropriate `*.spec.ts`; tests in unrelated files do not count.
- [ ] Error paths and invalid inputs are covered (types, lengths, option validation).
- [ ] Helper-function specs use `spyOn` when testing delegation to a class.
- [ ] Public API changes are reflected in `output.spec.ts` (exports, globals, declarations).
- [ ] Style matches sibling specs: nested `describe`, Better Specs naming, `bun:test` imports.
- [ ] `bun run test:<pkg>` (or `test:ci` from root) passes after `bun run build` when `output.spec.ts` is involved.
- [ ] No new test dependencies or frameworks without developer approval.

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
