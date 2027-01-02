# @lacussoft/cnpj-dv

## 2.0.0

### Major Changes

- 5c88021: Replace `@lacussoft/utils` with `@lacussoft/br-utils-commons` across the workspace. To migrate, update imports, type references, and dependencies to `@lacussoft/br-utils-commons`.

### Patch Changes

- Updated dependencies [5c88021]
  - @lacussoft/br-utils-commons@1.0.0

## 1.1.1

### Patch Changes

- f36cd17: Move npm publishing to the `publish.yml` GitHub Actions workflow.
- Updated dependencies [f36cd17]
  - @lacussoft/utils@1.0.2

## 1.1.0

### Minor Changes

- 170f797: `CnpjCheckDigitsInputLengthException` now refers to "characters" instead of "digits" to match alphanumeric input support.

### Patch Changes

- Updated dependencies [bc48b83]
  - @lacussoft/utils@1.0.1

## 1.0.0

### 🚀 Stable Version Released!

Utility class to calculate check digits on CNPJ (Brazilian Business Tax ID). Main features:

- **Flexible input**: Accepts string or array of strings (formatted or raw).
- **Format agnostic**: Automatically strips non-alphanumeric characters and uppercases before processing.
- **Lazy evaluation & caching**: Check digits are calculated only when accessed for the first time.
- **Minimal dependencies**: No external dependencies; only the internal package `@lacussoft/utils`.
- **Error handling**: Specific exceptions for type, length, and invalid input scenarios.

For detailed usage and API reference, see the [README](./README.md).
