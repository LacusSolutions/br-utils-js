---
id: ci-release
title: CI and release awareness
scope: .github/workflows/
triggers:
  - editing CI or release workflow files
  - understanding the build and test pipeline
  - verifying local changes before claiming done
  - investigating a CI failure
---

# ci-release

CI and release workflow documentation (pipeline steps, release flow, and when to edit workflows) lives in [CI and release](../docs/ci-release.md).

## Agent instructions

- **Do not run** `bun run release`, `bun run changeset version`, `bun run changeset publish`, or `npm publish`. Only the developer (via the release workflow) does that.
- CI workflow edits must stay within `.github/workflows/`.
- Do not add secrets, tokens, or credentials to workflow files.
- Before claiming any implementation task is done, validate locally with the commands below.

## Local validation commands

```bash
# Full pipeline (mirrors CI exactly)
bun run build && bun run type-check && bun run lint:ci && bun run test:ci

# Faster targeted check for a single package
bun run build:<pkg> && bun run type-check:<pkg> && bun run lint:<pkg> && bun run test:<pkg>
```

If any command fails, fix the issue before marking the task done.

## Reference

| Concern | Path |
|---------|------|
| CI workflow | `.github/workflows/ci.yml` |
| Release workflow | `.github/workflows/publish.yml` |
| Changesets config | `.changeset/config.json` |
| Changelog harness | [`changelogs.md`](changelogs.md) |
