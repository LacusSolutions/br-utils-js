---
id: aggregator-package
title: Aggregator package implementation
scope: packages/cpf-utils/src/, packages/cnpj-utils/src/, packages/br-utils/src/
triggers:
  - implementing or changing an aggregator package
  - adding a new sub-package re-export to cpf-utils, cnpj-utils, or br-utils
  - changing the CpfUtils, CnpjUtils, or BrUtils class API
  - reviewing aggregator src/ structure
---

# aggregator-package

Implement and maintain the three aggregator packages (`cpf-utils`, `cnpj-utils`, `br-utils`) that bundle sub-packages into a unified API. Read the architecture, layout, re-export and entry-point patterns, and reference files in [Aggregator packages](../docs/aggregator-packages.md).

## Agent instructions

- Aggregators are thin wrappers: re-export from sub-packages and never add business logic.
- Follow [unit-tests](unit-tests.md) and [jsdoc](jsdoc.md) for the accompanying tests and docs.

## Checklist

- [ ] `src/` contains one re-export module per sub-package + `{domain}-utils.ts` + `types.ts` + three index files
- [ ] Re-export modules use workspace npm package names (`@lacussoft/<pkg>`), not relative paths
- [ ] Aggregator class constructor accepts instances **or** options objects for each sub-package
- [ ] `@typedef` imports cover all cross-package error types
- [ ] ESM default is a singleton; CJS/UMD attaches named exports to it
- [ ] `types.ts` defines the settings input type
- [ ] JSDoc per [jsdoc](jsdoc.md)
- [ ] Tests import via workspace name; behavior and output tests per [unit-tests](unit-tests.md)

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
