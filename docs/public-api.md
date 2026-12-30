# Public API change coordination

When a change touches the public API of any `packages/*` package, use this page as the coordination checklist, which ties together the guides that each govern one artifact type.

## What counts as a public API change

A change is public-API if it affects anything a downstream npm consumer would observe:

- Adding, removing, or renaming an exported symbol (class, function, type, constant)
- Changing a method or function signature (parameter name, type, optionality, order)
- Adding or removing an option from an options object
- Changing a default value for an option or callback
- Changing thrown error types or their properties
- Changes to `exports` map in `package.json` (new/removed entry points)

Changes that are **not** public-API: test files, CI configs, internal-only helpers not exported, `devDependencies`, lockfile, `.gitignore`.

## Coordinated artifacts checklist

For every public API change, work through the following artifacts in order:

| # | Artifact | Guide |
|---|----------|-------|
| 1 | Source (`src/`) changes + `exceptions.ts` | [Package architecture](package-architecture.md) |
| 2 | JSDoc on all changed/new symbols | [JSDoc](jsdoc.md) |
| 3 | Behavior unit tests (`*.spec.ts`) | [Unit tests](unit-tests.md) |
| 4 | Distribution tests (`output.spec.ts`): UMD global, ESM/CJS exports, `.d.ts` | [Unit tests](unit-tests.md) |
| 5 | README update (options table, usage example) | [README authoring](readme-docs.md) |
| 6 | Changeset entry | [Changelogs](changelogs.md) |
| 7 | Workspace dependency update (if new internal dep) | [Dependencies](dependencies.md) |
| 8 | Domain parity check (if `cpf-*` / `cnpj-*`) | [Domain parity](domain-parity.md) |

## Decision flow

```
src/ change?
  │
  ├─ yes → always update behavior tests (step 3)
  │
  └─ export surface change? (new/removed/renamed export, signature change)
       │
       ├─ yes → also update output.spec.ts (step 4)
       │
       └─ visible option or default change?
            │
            ├─ yes → update README (step 5)
            │
            └─ user-facing? (src/, rollup config, public README)
                 │
                 ├─ yes → add changeset (step 6)
                 │
                 └─ dev-only (tests, CI, lint) → skip changeset
```

## Before starting

1. Identify all packages affected (direct change + transitive aggregators like `cpf-utils`, `br-utils`).
2. For each affected package, run through the 8-step checklist above.
3. Do not mark a task complete until every artifact step is verified or explicitly skipped with a reason.

## `output.spec.ts` scope

Distribution tests (`packages/<pkg>/tests/output.spec.ts`) must be updated whenever the export surface changes. They verify:

- UMD global is accessible by `umdGlobalName`
- ESM default export is the expected value (facade fn or singleton)
- CJS default export matches ESM default
- Named exports include all public symbols
- `.d.ts` and `.d.cts` are present and importable

If `output.spec.ts` does not exist for the affected package, create it following the pattern in `packages/cpf-fmt/tests/output.spec.ts`.

## Aggregator cascade

When changing a sub-package public API, check whether the aggregator that wraps it needs updating:

| Changed sub-package | Check aggregator |
|--------------------|-----------------|
| `cpf-{fmt,gen,val}` | `cpf-utils` re-export module + `CpfUtils` class |
| `cnpj-{fmt,gen,val}` | `cnpj-utils` re-export module + `CnpjUtils` class |
| `cpf-utils` or `cnpj-utils` | `br-utils` |

If the aggregator re-export does not yet expose the new symbol, add it to the appropriate re-export module (see [aggregator packages](aggregator-packages.md)).

## Checklist

- [ ] All `src/` changes implemented per [package architecture](package-architecture.md)
- [ ] JSDoc updated on all changed symbols per [JSDoc](jsdoc.md)
- [ ] Behavior tests added or updated in `tests/*.spec.ts`
- [ ] `output.spec.ts` updated if export surface changed
- [ ] README updated if option, default, or public behavior changed
- [ ] Changeset added unless change is entirely dev-only
- [ ] Workspace deps updated if new internal dep added
- [ ] Domain parity check done if change is in `cpf-*` or `cnpj-*`
- [ ] Aggregator packages updated if new symbol needs to be re-exported
