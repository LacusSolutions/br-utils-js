---
id: dependencies
title: Dependency policy
scope: package.json, packages/*/package.json, bun.lock
triggers:
  - adding a new npm dependency
  - adding a devDependency or peerDependency
  - declaring a workspace dependency between packages
  - changing dependency versions
  - asking whether a dependency is allowed
---

# dependencies

Manage dependencies in the br-utils-js monorepo. The full policy (hard rules, approval exceptions, workspace dependency syntax, dependency direction table, and changeset impact) lives in [Dependency policy](../docs/dependencies.md).

## Agent instructions

- **Always ask the developer** before adding any new dependency (root or package): an npm package, `devDependency`, or `peerDependency`. Do not assume approval is implied by any task description.
- Internal monorepo deps must use `workspace:*`, and `bun install` must be run afterward to update `bun.lock`.
- Never create reverse dependency edges; `commons` is a leaf and upstream packages must not import downstream ones.
- Adding or bumping a runtime `dependency` or `peerDependency` requires a changeset; see [changelogs](changelogs.md).

## Before changing dependencies

1. Check `packages/<pkg>/package.json` `"dependencies"` and `"peerDependencies"` fields.
2. Check `package.json` root `"devDependencies"` to confirm the tool is not already available.
3. Identify downstream packages that will be affected by a new internal dep (add `bun install` to the task checklist).
4. If approval is needed, stop and ask; do not speculatively add the dependency.

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
