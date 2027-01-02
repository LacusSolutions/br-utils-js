import Bun, { $ } from 'bun';
import { beforeAll, describe, expect, it } from 'bun:test';

const EXCEPTION_CLASSES = [
  'BrUtilsException',
  'BrUtilsTypeError',
  'CnpjCheckDigitsException',
  'CnpjCheckDigitsInputInvalidException',
  'CnpjCheckDigitsInputLengthException',
  'CnpjCheckDigitsInputTypeError',
  'CnpjCheckDigitsTypeError',
  'CnpjFormatterException',
  'CnpjFormatterInputLengthException',
  'CnpjFormatterInputTypeError',
  'CnpjFormatterOptionsForbiddenKeyCharacterException',
  'CnpjFormatterOptionsHiddenRangeInvalidException',
  'CnpjFormatterOptionsTypeError',
  'CnpjFormatterTypeError',
  'CnpjGeneratorException',
  'CnpjGeneratorOptionPrefixInvalidException',
  'CnpjGeneratorOptionsTypeError',
  'CnpjGeneratorOptionTypeInvalidException',
  'CnpjGeneratorTypeError',
  'CnpjUtilsException',
  'CnpjUtilsTypeError',
  'CnpjValidatorException',
  'CnpjValidatorInputTypeError',
  'CnpjValidatorOptionsTypeError',
  'CnpjValidatorOptionTypeInvalidException',
  'CnpjValidatorTypeError',
  'CpfCheckDigitsException',
  'CpfCheckDigitsInputInvalidException',
  'CpfCheckDigitsInputLengthException',
  'CpfCheckDigitsInputTypeError',
  'CpfCheckDigitsTypeError',
  'CpfFormatterException',
  'CpfFormatterInputLengthException',
  'CpfFormatterInputTypeError',
  'CpfFormatterOptionsForbiddenKeyCharacterException',
  'CpfFormatterOptionsHiddenRangeInvalidException',
  'CpfFormatterOptionsTypeError',
  'CpfFormatterTypeError',
  'CpfGeneratorException',
  'CpfGeneratorOptionPrefixInvalidException',
  'CpfGeneratorOptionsTypeError',
  'CpfGeneratorTypeError',
  'CpfUtilsException',
  'CpfUtilsTypeError',
  'CpfValidatorException',
  'CpfValidatorInputTypeError',
  'CpfValidatorTypeError',
] as const;

describe('package distributions', () => {
  beforeAll(
    async () => {
      const packageDir = import.meta.dir.replace('/tests', '');

      await $`bun run --cwd ${packageDir} build --silent`;
    },
    { timeout: 60000 },
  );

  describe('UMD', () => {
    describe.each(['commons.js', 'commons.min.js'])('file `%s`', (fileName) => {
      const filePath = Bun.resolveSync(`../dist/${fileName}`, import.meta.dir);
      const file = Bun.file(filePath);

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      describe('when evaluated', () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let brUtilsCommons: any;

        beforeAll(async () => {
          const fileContent = await file.text();
          const makeGlobalInstance = new Function(`${fileContent}\nreturn brUtilsCommons;`);

          brUtilsCommons = makeGlobalInstance();
        });

        it('follows the API', () => {
          const api = { ...brUtilsCommons };

          expect(api).toEqual({
            ...Object.fromEntries(
              EXCEPTION_CLASSES.map((className) => [className, expect.anything()]),
            ),
            describeType: expect.anything(),
            escapeHTML: expect.anything(),
            generateRandomSequence: expect.anything(),
          });
        });

        it('exposes a global `brUtilsCommons` variable', async () => {
          expect(brUtilsCommons).toBeTypeOf('object');
        });

        it('exposes other resources through the global `brUtilsCommons` variable', async () => {
          expect(brUtilsCommons.describeType?.name).toBe('describeType');
          expect(brUtilsCommons.escapeHTML?.name).toBe('escapeHTML');
          expect(brUtilsCommons.generateRandomSequence?.name).toBe('generateRandomSequence');

          for (const className of EXCEPTION_CLASSES) {
            expect(brUtilsCommons[className]?.name).toBe(className);
          }
        });

        it('exposes a `describeType` function', async () => {
          const { describeType } = brUtilsCommons;
          const result = describeType(42);

          expect(result).toBe('integer number');
        });

        it('exposes an `escapeHTML` function', async () => {
          const { escapeHTML } = brUtilsCommons;
          const result = escapeHTML('<script>alert("Hello, world!");</script>');

          expect(result).toBe('&lt;script&gt;alert(&quot;Hello, world!&quot;);&lt;/script&gt;');
        });

        it('exposes a `generateRandomSequence` function', async () => {
          const { generateRandomSequence } = brUtilsCommons;
          const result = generateRandomSequence(10, 'numeric');

          expect(result).toHaveLength(10);
          expect(result).toMatch(/^\d+$/);
        });

        it('exposes an exception hierarchy with shared roots', () => {
          const {
            BrUtilsException,
            BrUtilsTypeError,
            CnpjFormatterInputTypeError,
            CnpjFormatterTypeError,
            CnpjUtilsTypeError,
            CpfCheckDigitsInputInvalidException,
            CpfCheckDigitsException,
            CpfUtilsException,
          } = brUtilsCommons;

          const typeError = new CnpjFormatterInputTypeError(123, 'string');
          const exception = new CpfCheckDigitsInputInvalidException('111', 'repeated digits');

          expect(typeError).toBeInstanceOf(TypeError);
          expect(typeError).toBeInstanceOf(BrUtilsTypeError);
          expect(typeError).toBeInstanceOf(CnpjUtilsTypeError);
          expect(typeError).toBeInstanceOf(CnpjFormatterTypeError);
          expect(exception).toBeInstanceOf(Error);
          expect(exception).toBeInstanceOf(BrUtilsException);
          expect(exception).toBeInstanceOf(CpfUtilsException);
          expect(exception).toBeInstanceOf(CpfCheckDigitsException);
        });
      });
    });
  });

  describe('CommonJS', () => {
    describe('file `index.cjs`', () => {
      const filePath = Bun.resolveSync('../dist/index.cjs', import.meta.dir);
      const file = Bun.file(filePath);

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      it('exports using module.exports', async () => {
        await expect(file.text()).resolves.toContain('module.exports = brUtilsCommons');
      });
    });

    describe('file `index.d.cts`', () => {
      const filePath = Bun.resolveSync('../dist/index.d.cts', import.meta.dir);
      const file = Bun.file(filePath);
      let content: string;

      beforeAll(async () => {
        content = await file.text();
      });

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      it('declares `brUtilsCommons` object', () => {
        expect(content).toContain('declare const brUtilsCommons');
      });

      it.skip('declares `Nullable` type', () => {
        // This should not be included, because it's not used by the actual codebase
        expect(content).toContain('type Nullable');
      });

      it('declares `SequenceType` type', () => {
        expect(content).toContain('type SequenceType');
      });

      it('declares the exception hierarchy', () => {
        expect(content).toContain('declare abstract class BrUtilsException extends Error');
        expect(content).toContain('declare abstract class BrUtilsTypeError extends TypeError');
        expect(content).toContain(
          'declare abstract class CnpjUtilsException extends BrUtilsException',
        );
        expect(content).toContain(
          'declare abstract class CnpjUtilsTypeError extends BrUtilsTypeError',
        );
        expect(content).toContain(
          'declare abstract class CpfUtilsException extends BrUtilsException',
        );
        expect(content).toContain(
          'declare abstract class CpfUtilsTypeError extends BrUtilsTypeError',
        );

        for (const className of EXCEPTION_CLASSES) {
          expect(content).toMatch(new RegExp(`declare (?:abstract )?class ${className} extends`));
        }
      });
    });
  });

  describe('ES Module', () => {
    function extractExportedResources(content: string): string[] {
      const regex = /export\s+(?:type\s+)?\{([^}]+)\}/g;
      const exported: string[] = [];
      let match: null | RegExpExecArray;

      while ((match = regex.exec(content)) !== null) {
        const parts =
          match
            .at(1)
            ?.split(',')
            ?.map((part) => part.trim())
            ?.filter(Boolean) ?? [];

        exported.push(...parts);
      }

      return exported;
    }

    describe('file `index.mjs`', () => {
      const filePath = Bun.resolveSync('../dist/index.mjs', import.meta.dir);
      const file = Bun.file(filePath);
      let content: string;
      let exportedResources: string[];

      beforeAll(async () => {
        content = await file.text();
        exportedResources = extractExportedResources(content);
      });

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      it('exports `describeType` function as named', () => {
        expect(exportedResources).toContain('describeType');
      });

      it('exports `escapeHTML` function as named', () => {
        expect(exportedResources).toContain('escapeHTML');
      });

      it('exports `generateRandomSequence` function as named', () => {
        expect(exportedResources).toContain('generateRandomSequence');
      });

      it('exports exception classes as named', () => {
        for (const className of EXCEPTION_CLASSES) {
          expect(exportedResources).toContain(className);
        }
      });
    });

    describe('file `index.d.ts`', () => {
      const filePath = Bun.resolveSync('../dist/index.d.ts', import.meta.dir);
      const file = Bun.file(filePath);
      let content: string;
      let exportedResources: string[];

      beforeAll(async () => {
        content = await file.text();
        exportedResources = extractExportedResources(content);
      });

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      it('declares `describeType` function', () => {
        expect(content).toContain('declare function describeType');
      });

      it('exports `describeType` function as named', () => {
        expect(exportedResources).toContain('describeType');
      });

      it('declares `escapeHTML` function', () => {
        expect(content).toContain('declare function escapeHTML');
      });

      it('exports `escapeHTML` function as named', () => {
        expect(exportedResources).toContain('escapeHTML');
      });

      it('declares `generateRandomSequence` function', () => {
        expect(content).toContain('declare function generateRandomSequence');
      });

      it('exports `generateRandomSequence` function as named', () => {
        expect(exportedResources).toContain('generateRandomSequence');
      });

      it('declares `SequenceType` type', () => {
        expect(content).toContain('type SequenceType');
      });

      it('exports `SequenceType` type as named', () => {
        expect(exportedResources).toContain('SequenceType');
      });

      it('declares `Nullable` type', () => {
        expect(content).toContain('type Nullable');
      });

      it('exports `Nullable` type as named', () => {
        expect(exportedResources).toContain('Nullable');
      });

      it('declares the exception hierarchy', () => {
        expect(content).toContain('declare abstract class BrUtilsException extends Error');
        expect(content).toContain('declare abstract class BrUtilsTypeError extends TypeError');
        expect(content).toContain(
          'declare abstract class CnpjUtilsException extends BrUtilsException',
        );
        expect(content).toContain(
          'declare abstract class CnpjUtilsTypeError extends BrUtilsTypeError',
        );
        expect(content).toContain(
          'declare abstract class CpfUtilsException extends BrUtilsException',
        );
        expect(content).toContain(
          'declare abstract class CpfUtilsTypeError extends BrUtilsTypeError',
        );

        for (const className of EXCEPTION_CLASSES) {
          expect(content).toMatch(new RegExp(`declare (?:abstract )?class ${className} extends`));
        }
      });

      it('exports exception classes as named', () => {
        for (const className of EXCEPTION_CLASSES) {
          expect(exportedResources).toContain(className);
        }
      });
    });
  });
});
