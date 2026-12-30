---
id: changelogs
title: Changelog entries (Changesets)
scope: .changeset/*.md
triggers:
  - adding a changeset entry
  - deciding whether a change needs a changeset
  - choosing a SemVer bump level
  - writing or editing .changeset/*.md files
  - reviewing changelog entries before release
---

# changelogs

Maintain `.changeset/*.md` files that feed `packages/*/CHANGELOG.md` at release. The user-facing vs dev-only classification, file naming, format, bump levels, conciseness rules, and examples live in [Changelog entries](../docs/changelogs.md).

Naming note: the harness is called `changelogs` because agents interact with the changelog workflow. The underlying tool is **Changesets**. Never run `changeset version` or `changeset publish`; only the developer does that.

## Agent instructions

- `.changeset/*.md` files are the **only** files agents create or edit in this workflow.
- Do **not** edit `packages/*/CHANGELOG.md` or any `package.json` `"version"` field; Changesets owns them.
- Do **not** run `bun run changeset version`, `bun run changeset publish`, or `bun run release`.
- Do not delete or rename a changeset you did not create this turn unless explicitly merging entries.

## Before writing a changeset

1. List all files you changed this turn.
2. Classify each file as **user-facing** or **dev-only** (see the table in [Changelog entries](../docs/changelogs.md#user-facing-vs-dev-only)).
3. If every change is dev-only → skip the changeset entirely.
4. If any change is user-facing → create (or edit) a changeset describing only the user-facing parts.
5. Check `.changeset/` for an existing entry for the same logical change; edit it instead of creating a duplicate.

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
