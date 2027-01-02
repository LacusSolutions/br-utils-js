---
id: package-arch
title: Package implementation architecture
scope: packages/*/src/**/*.ts
triggers:
  - implementing or changing package source code
  - adding a new class, facade function, or option
  - designing or reviewing src/ layout
  - adding error handling (throwing vs onFail)
  - changing index entry points
---

# package-arch

Follow the repeatable implementation architecture when adding or changing source code in any `packages/*` package. The archetypes, canonical `src/` layouts, facade/error/options patterns, index entry points, and reference packages live in [Package architecture](../docs/package-architecture.md).

## Agent instructions

- Match the archetype layout in the guide exactly; do not invent new structures.
- Type errors `throw`; length/business-rule failures call `onFail`.
- `Object.setPrototypeOf(this, new.target.prototype)` is required in every shared exception root constructor in `commons/src/exceptions.ts`.
- Follow the dependency direction (`utils → dv → fmt/gen/val → aggs → br-utils`).

## Checklist

- [ ] `src/` layout matches the archetype (DV / Val / Fmt / Gen / Foundation / Aggregator)
- [ ] Facade function present for Val/Fmt/Gen; class is the default export for DV
- [ ] Type errors throw; length/business-rule failures call `onFail`
- [ ] Package `exceptions.ts` re-exports its classes from `@lacussoft/br-utils-commons`; definitions live in `packages/commons/src/exceptions.ts`
- [ ] `index.esm.ts`, `index.cjs.ts`, `index.umd.ts` follow the pattern for this archetype
- [ ] Options class uses `static readonly` defaults; constructor validates and throws
- [ ] JSDoc on all exported symbols per [jsdoc](jsdoc.md)
- [ ] Tests per [unit-tests](unit-tests.md)

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
