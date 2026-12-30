# CI and release

This page documents the CI and release workflows for awareness. Releases are maintainer/CI-owned.

## Repository constraints

- **Do not run** `bun run release`, `bun run changeset version`, `bun run changeset publish`, or `npm publish`. Only the developer (via the release workflow) does that.
- CI workflow edits must stay within `.github/workflows/`.
- Do not add secrets, tokens, or credentials to workflow files.
- Before opening a pull request, validate locally with the commands in the "Local validation" section below.

## CI workflow (`.github/workflows/ci.yml`)

Triggered on every push to any branch and on `workflow_dispatch`.

| Step | Command |
|------|---------|
| Install | `bun install --frozen-lockfile` |
| Build | `bun run build` |
| Type check | `bun run type-check` |
| Lint | `bun run lint:ci` |
| Tests | `bun run test:ci` |
| Publication dry run | `bun x npm pack --dry-run --workspaces` |

All jobs run in parallel after the build step. A PR must pass all jobs to be mergeable.

## Release workflow (`.github/workflows/publish.yml`)

Triggered on push to `main` only. Runs the same build/check/test sequence, then uses the [Changesets action](https://github.com/changesets/action) to:

1. Open a "New Packages Release" PR if pending changesets exist (`bun run version`).
2. Publish packages to npm when that PR is merged (`bun run release`), authenticated through npm Trusted Publishing (OIDC), so no npm token is used.

## Local validation commands

Run these from the project root before opening a PR:

```bash
# Full pipeline (mirrors CI exactly)
bun run build && bun run type-check && bun run lint:ci && bun run test:ci

# Faster targeted check for a single package
bun run build:<pkg> && bun run type-check:<pkg> && bun run lint:<pkg> && bun run test:<pkg>
```

If any command fails, fix the issue before marking the task done.

## When to edit workflow files

Edit `.github/workflows/ci.yml` or `publish.yml` only when:
- Adding a new job or check required by a new tooling decision.
- Bumping a pinned action version after developer approval.
- Fixing a broken workflow step.

Workflow file changes are dev-only and do **not** require a changeset.

## Reference

| Concern | Path |
|---------|------|
| CI workflow | `.github/workflows/ci.yml` |
| Release workflow | `.github/workflows/publish.yml` |
| Changesets config | `.changeset/config.json` |
| Changelog workflow | [changelogs](changelogs.md) |
