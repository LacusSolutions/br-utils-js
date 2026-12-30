---
id: new-package
title: Scaffold a new workspace package
scope: packages/
triggers:
  - adding a new package to the monorepo
  - scaffolding a new cpf-*, cnpj-*, or br-* package
  - creating a new workspace member
---

# new-package

Step-by-step checklist for adding a new package to the br-utils-js workspace. Adding a package is a rare, high-blast-radius operation. The full scaffold guide (clone-from table, `package.json`/`tsconfig.json`/`rollup.config.mjs` templates, root script wiring, README and changeset steps) lives in [Scaffolding a new workspace package](../docs/new-package.md).

## Agent instructions

- **Developer approval is required** before adding any new package or dependency. Stop and confirm before starting. See [dependencies](dependencies.md).
- Identify the archetype (DV / Val / Fmt / Gen / Foundation / Aggregator) before writing files; see [package-arch](package-arch.md).

## Final checklist

- [ ] Directory structure matches the archetype
- [ ] `package.json`: `@lacussoft/<pkg>` name, `exports` map, `files`, all scripts
- [ ] `tsconfig.json` extends `../../build/tsconfig.json`; `include: ["src/"]`
- [ ] `rollup.config.mjs` uses `makeRollupConfig` with required params
- [ ] `src/` implemented per [package-arch](package-arch.md)
- [ ] `tests/` implemented per [unit-tests](unit-tests.md)
- [ ] Root `package.json` scripts added
- [ ] Workspace deps declared; `bun install` run
- [ ] `bun run build` succeeds
- [ ] `bun run test:<pkg>` passes
- [ ] `bun run lint:<pkg>` passes
- [ ] `bun run type-check:<pkg>` passes
- [ ] `README.md` and `README.pt.md` written
- [ ] Changeset added if shipping user-facing code

## Package-level overrides

Before applying this harness, check whether a package-level `AGENTS.md` or `.agents/` directory was created for this package. If so, follow it over this file for any conflicting instructions (see [`README.md`](README.md#instruction-precedence)).
