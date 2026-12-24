# @lacussoft/cpf-dv

## 1.0.2

### Patch Changes

- f36cd17: Move npm publishing to the `publish.yml` GitHub Actions workflow.
- Updated dependencies [f36cd17]
  - @lacussoft/utils@1.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [bc48b83]
  - @lacussoft/utils@1.0.1

## 1.0.0

### 🚀 Stable Version Released!

Utility class to calculate check digits on CPF (Brazilian Individual's Taxpayer ID). Main features:

- **Flexible input**: Accepts string or array of strings (formatted or raw).
- **Format agnostic**: Automatically strips non-numeric characters from input.
- **Lazy evaluation & caching**: Check digits are calculated only when accessed for the first time.
- **Minimal dependencies**: No external dependencies; only the internal package `@lacussoft/utils`.
- **Error handling**: Specific exceptions for type, length, and invalid input scenarios.

For detailed usage and API reference, see the [README](./README.md).
