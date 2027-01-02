---
id: domain-parity
title: CPF ↔ CNPJ domain parity
scope: packages/cpf-*/src/, packages/cnpj-*/src/
triggers:
  - porting a CPF feature to CNPJ (or vice versa)
  - reviewing a PR that touches cpf-* and cnpj-* symmetrically
  - checking whether a CNPJ counterpart exists for a CPF change
  - deciding whether a divergence is intentional
---

# domain-parity

Use this harness when a change touches CPF packages and you need to determine whether the symmetric CNPJ package requires the same change, or when reviewing whether two domains stay in sync. The package pairing, intentional divergences table, parity workflow, and key files for comparison live in [CPF ↔ CNPJ domain parity](../docs/domain-parity.md).

## Agent instructions

- **Always check the counterpart.** When you change a `cpf-*` package, verify that the `cnpj-*` counterpart exists and whether parity applies or divergence is intentional.
- Do **not** silently skip the counterpart: either apply the symmetric change or document why it doesn't apply.
- Intentional divergences cataloged in the guide are not bugs.

## Symmetry checklist

- [ ] Same change in the main class (`{domain}-{op}.ts`) if logic is symmetric
- [ ] Same change in the options class (`{domain}-{op}-options.ts`) if a new option is added
- [ ] Same new exception class in `packages/commons/src/exceptions.ts` if a new error case is introduced
- [ ] Same `@throws` annotation in JSDoc per [jsdoc](jsdoc.md)
- [ ] Same test cases in `tests/` per [unit-tests](unit-tests.md)
- [ ] Both packages included in the changeset if user-facing per [changelogs](changelogs.md)
- [ ] Both READMEs updated per [readme-docs](readme-docs.md) if options or defaults change

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
