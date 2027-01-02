# Scaffolding a new workspace package

Step-by-step guide for adding a new package to the br-utils-js workspace. Adding a package is a rare, high-blast-radius operation.

## Prerequisites

- **Developer approval is required** before adding any new package or dependency. Stop and confirm before starting. See [dependencies](dependencies.md).
- Identify the archetype (DV / Val / Fmt / Gen / Foundation / Aggregator), which determines the `src/` layout and export patterns. See [package architecture](package-architecture.md).
- Identify the canonical sibling package to clone from (table below).

## Clone-from table

| New package type | Clone from |
|-----------------|-----------|
| `{domain}-fmt` | `cpf-fmt` |
| `{domain}-val` | `cpf-val` |
| `{domain}-gen` | `cpf-gen` |
| `{domain}-dv` | `cpf-dv` |
| `{domain}-utils` (aggregator) | `cpf-utils` |
| `br-*` (multi-domain aggregator) | `br-utils` |
| Foundation utility | `commons` |

## Step 1: Create the package directory

```bash
mkdir -p packages/<pkg>/src packages/<pkg>/tests
```

Create these files (copy from sibling and adapt):

```
packages/<pkg>/
  src/
    index.esm.ts
    index.cjs.ts
    index.umd.ts
    (domain source files per archetype)
  tests/
    (test files per the unit-tests guide)
  rollup.config.mjs
  tsconfig.json
  package.json
```

## Step 2: `package.json`

Copy from the sibling package of the same archetype and update all package-specific fields:

```json
{
  "name": "@lacussoft/<pkg>",
  "version": "0.0.0",
  "description": "<one-line description>",
  "license": "MIT",
  "author": {
    "name": "Julio L. Muller",
    "url": "https://github.com/juliolmuller"
  },
  "files": ["dist/**/*", "README.md", "README.pt.md", "CHANGELOG.md", "LICENSE"],
  "publishConfig": { "access": "public", "provenance": true },
  "sideEffects": false,
  "types": "./dist/index.d.ts",
  "module": "./dist/index.mjs",
  "main": "./dist/index.cjs",
  "exports": {
    ".": {
      "import": { "types": "./dist/index.d.ts", "default": "./dist/index.mjs" },
      "require": { "types": "./dist/index.d.cts", "default": "./dist/index.cjs" }
    }
  },
  "scripts": {
    "build": "rollup --config",
    "type-check": "tsc",
    "lint": "bun run lint:ci --fix",
    "lint:ci": "eslint src/ tests/ rollup.config.mjs",
    "test": "bun run test:ci --coverage --coverage-reporter=lcov --coverage-dir=tests/__coverage__",
    "test:ci": "bun test --only-failures"
  },
  "dependencies": {
    "@lacussoft/br-utils-commons": "workspace:*"
  }
}
```

Set `"version": "0.0.0"`; Changesets will manage the version from the first release.

## Step 3: `tsconfig.json`

```json
{
  "extends": "../../build/tsconfig.json",
  "include": ["src/"]
}
```

No other overrides unless genuinely required.

## Step 4: `rollup.config.mjs`

```js
import { makeRollupConfig } from '../../build/rollup/config.mjs';
import packageMeta from './package.json' with { type: 'json' };

export default makeRollupConfig({
  bannerTitle: 'Lacus Solutions :: <pkg-display-name>',
  creationYear: <year>,
  umdGlobalName: '<camelOrPascalName>',
  umdDistFileName: '<pkg>',
  packageMeta,
});
```

See [build configuration](build.md) for `umdGlobalName` conventions and parameter details.

## Step 5: Implement `src/`

Follow [package architecture](package-architecture.md):

- Choose the layout for the archetype (DV / Val / Fmt / Gen / Foundation / Aggregator).
- Implement the facade function (Val/Fmt/Gen) or main class (DV) or re-export modules (Aggregator).
- Add any new error classes to `packages/commons/src/exceptions.ts` under the shared hierarchy, then re-export the package's class names from `src/exceptions.ts` as explicit named exports.
- Write `types.ts` for all TypeScript types and input shapes.
- Write `index.esm.ts`, `index.cjs.ts`, `index.umd.ts` per archetype pattern.
- Add JSDoc per [JSDoc conventions](jsdoc.md).

## Step 6: Add `tests/`

Follow [unit tests](unit-tests.md):

- `tests/<pkg>.spec.ts`: behavior tests (happy path, edge cases, error cases)
- `tests/exceptions.spec.ts`: error class instantiation and prototype chain
- `tests/output.spec.ts`: ESM/CJS/UMD exports, `.d.ts` presence

## Step 7: Wire root scripts

Add filtered scripts to root `package.json` following the existing naming pattern:

```json
{
  "scripts": {
    "build:<domain>": "bun run --filter \"@lacussoft/{domain}-*\" build",
    "build:<pkg>": "bun run --filter \"@lacussoft/<pkg>\" build",
    "test:<pkg>": "bun run --filter \"@lacussoft/<pkg>\" test",
    "lint:<pkg>": "bun run --filter \"@lacussoft/<pkg>\" lint",
    "type-check:<pkg>": "bun run --filter \"@lacussoft/<pkg>\" type-check"
  }
}
```

If a domain group (`cpf`, `cnpj`) already has a wildcard script (`build:cpf`), the new package is picked up automatically, so only add the individual `build:<pkg>` script.

## Step 8: Declare workspace dependencies

If the package depends on other internal packages, declare them with `workspace:*`:

```json
{
  "dependencies": {
    "@lacussoft/br-utils-commons": "workspace:*",
    "@lacussoft/<sibling>": "workspace:*"
  }
}
```

Then run from the project root:

```bash
bun install
```

See [dependencies](dependencies.md) for direction rules (e.g. `commons` must not depend on `cpf-fmt`).

## Step 9: README and initial changeset

- Write `README.md` and `README.pt.md` per [README authoring](readme-docs.md).
- If the package ships user-facing code from the first commit, create a changeset per [changelogs](changelogs.md).

## Final checklist

- [ ] Directory structure matches the archetype
- [ ] `package.json`: `@lacussoft/<pkg>` name, `exports` map, `files`, all scripts
- [ ] `tsconfig.json` extends `../../build/tsconfig.json`; `include: ["src/"]`
- [ ] `rollup.config.mjs` uses `makeRollupConfig` with required params
- [ ] `src/` implemented per [package architecture](package-architecture.md)
- [ ] `tests/` implemented per [unit tests](unit-tests.md)
- [ ] Root `package.json` scripts added
- [ ] Workspace deps declared; `bun install` run
- [ ] `bun run build` succeeds
- [ ] `bun run test:<pkg>` passes
- [ ] `bun run lint:<pkg>` passes
- [ ] `bun run type-check:<pkg>` passes
- [ ] `README.md` and `README.pt.md` written
- [ ] Changeset added if shipping user-facing code
