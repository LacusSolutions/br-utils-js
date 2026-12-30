---
id: demo-pages
title: Demo pages
scope: packages/cpf-utils/demo/, packages/cnpj-utils/demo/
triggers:
  - updating a demo page
  - adding a new UI section to a demo
  - keeping CPF and CNPJ demos in sync
  - updating demo after a public option or default changes
---

# demo-pages

Maintain the static HTML demo pages for `cpf-utils` and `cnpj-utils`. The directory layout, when to update a demo, `scripts/index.js` structure, section workflow, and CPF ↔ CNPJ sync rules live in [Demo pages](../docs/demo-pages.md).

## Agent instructions

- Demo pages are **not published to npm** and use static HTML + vanilla JS, with no build step, framework, or runtime npm imports.
- Do not add new CDN dependencies without developer approval.
- Demo-only changes do **not** require a changeset. If the same task also changes `src/`, include a changeset for those `src/` changes per [changelogs](changelogs.md).
- Mirror shared UX patterns in both CPF and CNPJ demos; note intentional divergences.

## Checklist

- [ ] HTML section added to `index.html` following the existing structure
- [ ] `setup<Section>()` function added in `scripts/index.js` and called at the top level
- [ ] CPF/CNPJ demo synced (or divergence noted)
