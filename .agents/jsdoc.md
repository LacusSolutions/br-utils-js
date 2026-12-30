---
id: jsdoc
title: JSDoc conventions
scope: packages/*/src/**/*.ts
triggers:
  - adding or updating JSDoc comments
  - documenting a new class, function, or type
  - reviewing JSDoc on a changed API
  - adding @throws, @param, or @returns annotations
---

# jsdoc

Write and maintain JSDoc for all exported and internal API symbols across br-utils-js packages. The conventions, examples (classes, errors, constants, `@typedef` imports, `@throws` style), and "what not to document" rules live in [JSDoc conventions](../docs/jsdoc.md).

## Agent instructions

- **All public and internal symbols get JSDoc**: exported classes, functions, types, constants, abstract bases, and non-obvious private members.
- Do **not** use JSDoc to narrate implementation steps or restate what the code obviously does. Document intent, constraints, and behavior the code cannot express.
- Tone: concise and user-facing, as if writing npm package documentation.

## Checklist

- [ ] Every exported symbol has a JSDoc block
- [ ] Internal non-obvious symbols have JSDoc blocks
- [ ] Abstract base classes describe inheritance + `Object.setPrototypeOf` behavior
- [ ] All `@throws` are listed with concrete class names and trigger conditions
- [ ] Aggregator classes have `@typedef` imports for cross-package errors
- [ ] Constants and static defaults have inline doc lines
- [ ] No narration of obvious code

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
