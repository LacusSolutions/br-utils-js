---
id: readme-js
title: Package README authoring
scope: packages/*/README.md, packages/*/README.pt.md, packages/br-utils/README.md (root sync)
triggers:
  - creating or updating a package README
  - rewriting or reviewing README.md or README.pt.md
  - editing repository-root README.md or README.pt.md (via packages/br-utils/)
  - npm or package documentation
  - translating README to Portuguese (README.pt.md)
---

# readme-js

Author and maintain `README.md` files under `packages/<pkg>/` following the established br-utils-js conventions. The archetypes, mandatory section order, header/usage/API patterns, footer boilerplate, writing style, and reference packages live in [Package README authoring](../docs/readme-docs.md).

## Agent instructions

- Do **not** edit repository-root `README.md` or `README.pt.md` directly. Edit `packages/br-utils/README.md` and `packages/br-utils/README.pt.md` instead; lint-staged keeps the root copies in sync on commit.
- English `README.md` is the source of truth; every change must be mirrored faithfully in the package's `README.pt.md` (except `commons`, which has no `README.pt.md`).
- Do not edit `CHANGELOG.md` files manually; READMEs link to the changelog in the footer only.

## Workflow checklist

```
- [ ] Archetype identified (foundation / single-purpose / aggregator)
- [ ] npm name and dist filename match package.json
- [ ] All public exports documented under ## API
- [ ] Quick Start covers ESM, CJS, basic usage, and UMD
- [ ] Options table defaults match source code
- [ ] Error behavior (throw vs return) is explicit
- [ ] Sub-package README links present (aggregators)
- [ ] CHANGELOG footer links to packages/<pkg>/CHANGELOG.md (file not edited manually)
- [ ] README.pt.md link present (except commons)
- [ ] README.pt.md updated when README.md changes
- [ ] br-utils README edits go to packages/br-utils/ only (never repository root)
- [ ] Footer boilerplate unchanged
```

## Package-level overrides

Before applying this harness, check whether the target package defines `packages/<pkg>/AGENTS.md` or `packages/<pkg>/.agents/`. If either exists and contradicts this file on the same topic, **follow the package-level instruction** (see [`README.md`](README.md#instruction-precedence)).
