![br-utils-commons for JavaScript](https://br-utils.vercel.app/img/cover_commons.jpg)

# Lacus Solutions' BR Utils Commons

[![NPM Latest Version](https://img.shields.io/npm/v/@lacussoft/br-utils-commons)](https://npmjs.com/package/@lacussoft/br-utils-commons)
[![Bundle Size](https://img.shields.io/bundlephobia/min/@lacussoft/br-utils-commons?label=bundle%20size)](https://bundlephobia.com/package/@lacussoft/br-utils-commons)
[![Downloads Count](https://img.shields.io/npm/dm/@lacussoft/br-utils-commons.svg)](https://npmjs.com/package/@lacussoft/br-utils-commons)
[![Test Status](https://img.shields.io/github/actions/workflow/status/LacusSolutions/br-utils-js/ci.yml?label=ci/cd)](https://github.com/LacusSolutions/br-utils-js/actions)
[![Last Update Date](https://img.shields.io/github/last-commit/LacusSolutions/br-utils-js)](https://github.com/LacusSolutions/br-utils-js)
[![Project License](https://img.shields.io/github/license/LacusSolutions/br-utils-js)](https://github.com/LacusSolutions/br-utils-js/blob/main/LICENSE)

A JavaScript/TypeScript reusable utilities library for Lacus Solutions' packages.

## Platform Support

| ![Node.js](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg) | ![Bun](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bun/bun-original.svg) | ![Deno](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/denojs/denojs-original.svg) | ![Chrome](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg) | ![Edge](https://raw.github.com/alrra/browser-logos/master/src/edge/edge_48x48.png) | ![Firefox](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firefox/firefox-original.svg) | ![Safari](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/safari/safari-original.svg) | ![Opera](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opera/opera-original.svg) | ![IE](https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ie10/ie10-original.svg) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v16+ ✔ | v1.0+ ✔ | ⚠️ untested | Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ | 11 ✔ |

## Features

- ✅ **Type description**: Human-readable type strings for error messages (primitives, arrays, `NaN`, `Infinity`)
- ✅ **HTML escaping**: Escape `&`, `<`, `>`, `"`, `'` for safe output and XSS mitigation
- ✅ **Random sequences**: Generate numeric, alphabetic, or alphanumeric sequences of any length
- ✅ **Error hierarchy**: Shared abstract exception and type-error bases for the `cnpj-*` and `cpf-*` packages
- ✅ **Zero dependencies**: No external dependencies

## Installation

```bash
# using NPM
$ npm install --save @lacussoft/br-utils-commons

# using Bun
$ bun add @lacussoft/br-utils-commons
```

## Quick Start

```ts
// ES Modules — named exports
import { describeType, escapeHTML, generateRandomSequence } from '@lacussoft/br-utils-commons'

// Or import everything within a single variable
import * as brUtilsCommons from '@lacussoft/br-utils-commons'
brUtilsCommons.describeType(42)        // 'integer number'
brUtilsCommons.escapeHTML('<br>')      // '&lt;br&gt;'
brUtilsCommons.generateRandomSequence(10, 'numeric')  // e.g. '9956000611'
```

```ts
// CommonJS
const { describeType, escapeHTML, generateRandomSequence } = require('@lacussoft/br-utils-commons')
// or
const brUtilsCommons = require('@lacussoft/br-utils-commons')
```

Basic usage:

```ts
describeType(null)           // 'null'
describeType(undefined)      // 'undefined'
describeType('hello')        // 'string'
describeType(42)              // 'integer number'
describeType(3.14)            // 'float number'
describeType(NaN)             // 'NaN'
describeType([1, 2, 3])      // 'number[]'
describeType([1, 'a', 2])    // '(number | string)[]'

escapeHTML('Tom & Jerry')    // 'Tom &amp; Jerry'
escapeHTML('<script>alert("XSS")</script>')
// '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'

generateRandomSequence(10, 'numeric')       // e.g. '9956000611'
generateRandomSequence(6, 'alphabetic')    // e.g. 'AXQMZB'
generateRandomSequence(8, 'alphanumeric')  // e.g. '8ZFB2K09'
```

For legacy frontends, include the UMD build in a `<script>` tag; utilities are exposed on the global `brUtilsCommons`:

```html
<script src="https://cdn.jsdelivr.net/npm/@lacussoft/br-utils-commons@latest/dist/commons.min.js"></script>
<script>
  brUtilsCommons.describeType(42)                    // 'integer number'
  brUtilsCommons.escapeHTML('<script>...</script>')  // escaped string
  brUtilsCommons.generateRandomSequence(10, 'numeric')
</script>
```

## API

All utilities and exception classes are implemented in [`src/`](src/) and covered by tests in [`tests/`](tests/).

### `describeType(value: unknown): string`

Describes the type of a value for error messages.

| Input | Result |
|--------|--------|
| `null` | `'null'` |
| `undefined` | `'undefined'` |
| string | `'string'` |
| boolean | `'boolean'` |
| integer number | `'integer number'` |
| float number | `'float number'` |
| `NaN` | `'NaN'` |
| `Infinity` / `-Infinity` | `'Infinity'` |
| bigint, symbol, function | `'bigint'`, `'symbol'`, `'function'` |
| non-array object (Date, RegExp, etc.) | `'object'` |
| `[]` | `'Array (empty)'` |
| `[1, 2, 3]` | `'number[]'` |
| `[1, 'a', 2]` | `'(number \| string)[]'` |

See [`src/describe-type.ts`](src/describe-type.ts) and [`tests/describe-type.spec.ts`](tests/describe-type.spec.ts).

### `escapeHTML(value: string): string`

Escapes HTML special characters: `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;`, `'` → `&#039;`. Useful for safe insertion into HTML and mitigating XSS.

See [`src/escape-html.ts`](src/escape-html.ts) and [`tests/escape-html.spec.ts`](tests/escape-html.spec.ts).

### `generateRandomSequence(size: number, type: SequenceType): string`

Generates a random character sequence of the given length and type.

- **`size`**: Length of the sequence (e.g. `10`).
- **`type`**: One of:
  - **`'numeric'`**: digits `0-9`
  - **`'alphabetic'`**: uppercase letters `A-Z`
  - **`'alphanumeric'`**: digits and uppercase letters `0-9A-Z`

See [`src/generate-random-sequence.ts`](src/generate-random-sequence.ts), [`src/types.ts`](src/types.ts), and [`tests/generate-random-sequence.spec.ts`](tests/generate-random-sequence.spec.ts).

### Exceptions and error hierarchy

All custom error and exception classes are defined in [`src/exceptions.ts`](src/exceptions.ts). They form two parallel abstract hierarchies rooted at `BrUtilsException` and `BrUtilsTypeError`. Every class calls `Object.setPrototypeOf` in its constructor and takes its `name` from the concrete constructor.

#### `BrUtilsException` hierarchy (business rule and flow exceptions)

- **`BrUtilsException`** (_abstract_) extends `Error`
  - **`CnpjUtilsException`** (_abstract_)
    - **`CnpjCheckDigitsException`** (_abstract_)
      - `CnpjCheckDigitsInputLengthException`
      - `CnpjCheckDigitsInputInvalidException`
    - **`CnpjFormatterException`** (_abstract_)
      - `CnpjFormatterInputLengthException`
      - `CnpjFormatterOptionsHiddenRangeInvalidException`
      - `CnpjFormatterOptionsForbiddenKeyCharacterException`
    - **`CnpjGeneratorException`** (_abstract_)
      - `CnpjGeneratorOptionPrefixInvalidException`
      - `CnpjGeneratorOptionTypeInvalidException`
    - **`CnpjValidatorException`** (_abstract_)
      - `CnpjValidatorOptionTypeInvalidException`
  - **`CpfUtilsException`** (_abstract_)
    - **`CpfCheckDigitsException`** (_abstract_)
      - `CpfCheckDigitsInputLengthException`
      - `CpfCheckDigitsInputInvalidException`
    - **`CpfFormatterException`** (_abstract_)
      - `CpfFormatterInputLengthException`
      - `CpfFormatterOptionsHiddenRangeInvalidException`
      - `CpfFormatterOptionsForbiddenKeyCharacterException`
    - **`CpfGeneratorException`** (_abstract_)
      - `CpfGeneratorOptionPrefixInvalidException`
    - **`CpfValidatorException`** (_abstract_)

#### `BrUtilsTypeError` hierarchy (invalid types)

- **`BrUtilsTypeError`** (_abstract_) extends `TypeError` and stores `actualInput`, `actualType`, and `expectedType`
  - **`CnpjUtilsTypeError`** (_abstract_)
    - **`CnpjCheckDigitsTypeError`** (_abstract_)
      - `CnpjCheckDigitsInputTypeError`
    - **`CnpjFormatterTypeError`** (_abstract_)
      - `CnpjFormatterInputTypeError`
      - `CnpjFormatterOptionsTypeError`
    - **`CnpjGeneratorTypeError`** (_abstract_)
      - `CnpjGeneratorOptionsTypeError`
    - **`CnpjValidatorTypeError`** (_abstract_)
      - `CnpjValidatorInputTypeError`
      - `CnpjValidatorOptionsTypeError`
  - **`CpfUtilsTypeError`** (_abstract_)
    - **`CpfCheckDigitsTypeError`** (_abstract_)
      - `CpfCheckDigitsInputTypeError`
    - **`CpfFormatterTypeError`** (_abstract_)
      - `CpfFormatterInputTypeError`
      - `CpfFormatterOptionsTypeError`
    - **`CpfGeneratorTypeError`** (_abstract_)
      - `CpfGeneratorOptionsTypeError`
    - **`CpfValidatorTypeError`** (_abstract_)
      - `CpfValidatorInputTypeError`

```ts
import {
  BrUtilsTypeError,
  CnpjFormatterInputTypeError,
  CnpjUtilsTypeError,
} from '@lacussoft/br-utils-commons'

try {
  throw new CnpjFormatterInputTypeError(123, 'string')
} catch (error) {
  error instanceof CnpjFormatterInputTypeError // true
  error instanceof CnpjUtilsTypeError          // true
  error instanceof BrUtilsTypeError            // true
}
```

The `cnpj-*` and `cpf-*` packages re-export their own exception classes from their existing entry points, so current imports keep working.

See [`src/exceptions.ts`](src/exceptions.ts) and [`tests/exceptions.spec.ts`](tests/exceptions.spec.ts).

### Exports summary

| Export | Type | Description |
|--------|------|-------------|
| `describeType` | `(value: unknown) => string` | Type description for error messages |
| `escapeHTML` | `(value: string) => string` | HTML entity escaping |
| `generateRandomSequence` | `(size: number, type: SequenceType) => string` | Random sequence generation |
| `BrUtilsException`, `BrUtilsTypeError` | abstract classes | Root exception and type error bases |
| `CnpjUtilsException`, `CnpjUtilsTypeError`, `CpfUtilsException`, `CpfUtilsTypeError` | abstract classes | CNPJ and CPF domain bases |
| Package exception classes | classes | CNPJ/CPF package bases and concrete errors; see the hierarchy above |
| `SequenceType` | `'alphabetic' \| 'alphanumeric' \| 'numeric'` | Type for sequence kind |

Default export: frozen object containing all runtime named exports (`describeType`, `escapeHTML`, `generateRandomSequence`, and all exception classes).

## TypeScript Support

- Written in TypeScript
- Declarations in `dist/index.d.ts`
- Compatible with `strict: true`

## Contribution & Support

We welcome contributions! Please see our [Contributing Guidelines](https://github.com/LacusSolutions/br-utils-js/blob/main/CONTRIBUTING.md) for details. If you find this project helpful, please consider:

- ⭐ Starring the repository
- 🤝 Contributing to the codebase
- 💡 [Suggesting new features](https://github.com/LacusSolutions/br-utils-js/issues)
- 🐛 [Reporting bugs](https://github.com/LacusSolutions/br-utils-js/issues)

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/LacusSolutions/br-utils-js/blob/main/LICENSE) file for details.

## Changelog

See [CHANGELOG](https://github.com/LacusSolutions/br-utils-js/blob/main/packages/commons/CHANGELOG.md) for a list of changes and version history.

---

Made with ❤️ by [Lacus Solutions](https://github.com/LacusSolutions)
