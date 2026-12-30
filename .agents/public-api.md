---
id: public-api
title: Public API change coordination
scope: packages/*/src/, packages/*/tests/, packages/*/README.md, .changeset/*.md
triggers:
  - adding, removing, or renaming a public export
  - changing a function or class method signature
  - adding or changing options or defaults
  - behavior changes visible to npm consumers
  - reviewing a PR that modifies the public API
---

# public-api

This is a meta-checklist harness. When a change touches the public API of any `packages/*` package, use the coordination checklist, decision flow, `output.spec.ts` scope, and aggregator cascade in [Public API change coordination](../docs/public-api.md).

## Agent instructions

- Identify all affected packages (direct change + transitive aggregators like `cpf-utils`, `br-utils`).
- Work through the 8-step artifact checklist in the linked guide for each affected package.
- Do not mark a task complete until every artifact step is verified or explicitly skipped with a reason.

## Checklist

- [ ] All `src/` changes implemented per [package-arch](package-arch.md)
- [ ] JSDoc updated on all changed symbols per [jsdoc](jsdoc.md)
- [ ] Behavior tests added or updated in `tests/*.spec.ts`
- [ ] `output.spec.ts` updated if export surface changed
- [ ] README updated if option, default, or public behavior changed
- [ ] Changeset added unless change is entirely dev-only
- [ ] Workspace deps updated if new internal dep added
- [ ] Domain parity check done if change is in `cpf-*` or `cnpj-*`
- [ ] Aggregator packages updated if new symbol needs to be re-exported

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
