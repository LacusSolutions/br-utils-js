---
id: build-config
title: Build configuration
scope: build/rollup/, packages/*/rollup.config.mjs, packages/*/tsconfig.json
triggers:
  - changing a package's rollup configuration
  - changing a package's tsconfig.json
  - adding a new entry point or build output format
  - modifying the shared build helpers in build/rollup/
  - investigating build artifacts in dist/
---

# build-config

Manage the Rollup and TypeScript build setup for br-utils-js packages. The full build setup (`makeRollupConfig` parameters, `umdGlobalName` conventions, TypeScript setup, output artifacts, when to extend the shared build) lives in [Build configuration](../docs/build.md).

## Agent instructions

- Changes to `rollup.config.mjs` or `tsconfig.json` are user-facing and require a changeset; see [changelogs](changelogs.md).
- Do not emit build artifacts outside `dist/`; source must stay in `src/`.

## Checklist

- [ ] `rollup.config.mjs` uses `makeRollupConfig`, with no custom Rollup config
- [ ] `bannerTitle`, `creationYear`, `umdGlobalName`, `umdDistFileName` set correctly
- [ ] `packageMeta` imported with `{ type: 'json' }` assertion
- [ ] `tsconfig.json` extends `../../build/tsconfig.json`
- [ ] `dist/` artifacts built and validated via `bun run test:<pkg>`
- [ ] Changeset added if `rollup.config.mjs` or `tsconfig.json` changed

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
