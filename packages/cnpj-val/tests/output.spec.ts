import Bun, { $ } from 'bun';
import { beforeAll, describe, expect, it } from 'bun:test';

describe('package distributions', () => {
  beforeAll(
    async () => {
      const packageDir = import.meta.dir.replace('/tests', '');

      await $`bun run --cwd ${packageDir} build --silent`;
    },
    { timeout: 60000 },
  );

  describe('UMD', () => {
    describe.each(['cnpj-val.js', 'cnpj-val.min.js'])('file `%s`', (fileName) => {
      const filePath = Bun.resolveSync(`../dist/${fileName}`, import.meta.dir);
      const file = Bun.file(filePath);

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      describe('when evaluated', () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let cnpjVal: any;

        beforeAll(async () => {
          const fileContent = await file.text();
          const makeGlobalInstance = new Function(`${fileContent}\nreturn cnpjVal;`);

          cnpjVal = makeGlobalInstance();
        });

        it('follows the API', () => {
          const api = { ...cnpjVal };

          expect(api).toEqual({
            CnpjValidator: expect.anything(),
            CnpjValidatorOptions: expect.anything(),
            CnpjValidatorTypeError: expect.anything(),
            CnpjValidatorInputTypeError: expect.anything(),
            CnpjValidatorOptionsTypeError: expect.anything(),
            CnpjValidatorException: expect.anything(),
            CnpjValidatorOptionTypeInvalidException: expect.anything(),
            CNPJ_LENGTH: expect.any(Number),
          });
        });

        it('exposes a global `cnpjVal` helper function', async () => {
          expect(cnpjVal).toBeFunction();
          expect(cnpjVal.name).toBe('cnpjVal');
        });

        it('exposes other resources through the global `cnpjVal` variable', async () => {
          expect(cnpjVal.CnpjValidator?.name).toBe('CnpjValidator');
          expect(cnpjVal.CnpjValidatorOptions?.name).toBe('CnpjValidatorOptions');
          expect(cnpjVal.CnpjValidatorTypeError?.name).toBe('CnpjValidatorTypeError');
          expect(cnpjVal.CnpjValidatorInputTypeError?.name).toBe('CnpjValidatorInputTypeError');
          expect(cnpjVal.CnpjValidatorOptionsTypeError?.name).toBe('CnpjValidatorOptionsTypeError');
          expect(cnpjVal.CnpjValidatorException?.name).toBe('CnpjValidatorException');
          expect(cnpjVal.CnpjValidatorOptionTypeInvalidException?.name).toBe(
            'CnpjValidatorOptionTypeInvalidException',
          );
          expect(cnpjVal.CNPJ_LENGTH).toBe(14);
        });

        it('exposes a working `cnpjVal` helper function', async () => {
          expect(cnpjVal('9JN7MGLJZXIO50')).toBe(true);
          expect(cnpjVal('9JN7MGLJZXIO51')).toBe(false);
        });

        it('exposes an instantiable `CnpjValidator` class', async () => {
          const validator = new cnpjVal.CnpjValidator({ type: 'numeric' });
          const result = validator.isValid('12651319934215');

          expect(result).toBe(true);
        });

        it('exposes an instantiable `CnpjValidatorOptions` class', async () => {
          const options = new cnpjVal.CnpjValidatorOptions({
            caseSensitive: false,
            type: 'numeric',
          });

          expect(options.caseSensitive).toBe(false);
          expect(options.type).toBe('numeric');
        });

        it('exposes an instantiable `CnpjValidatorInputTypeError` class', async () => {
          const error = new cnpjVal.CnpjValidatorInputTypeError(123, 'string');

          expect(error.actualInput).toBe(123);
          expect(error.actualType).toBe('integer number');
          expect(error.expectedType).toBe('string');
          expect(error.message).toBe('CNPJ input must be of type string. Got integer number.');
        });

        it('exposes an instantiable `CnpjValidatorOptionsTypeError` class', async () => {
          const error = new cnpjVal.CnpjValidatorOptionsTypeError('prefix', 123, 'string');

          expect(error.actualInput).toBe(123);
          expect(error.optionName).toBe('prefix');
          expect(error.actualType).toBe('integer number');
          expect(error.expectedType).toBe('string');
          expect(error.message).toBe(
            'CNPJ validator option "prefix" must be of type string. Got integer number.',
          );
        });

        it('exposes an instantiable `CnpjValidatorOptionTypeInvalidException` class', async () => {
          const exception = new cnpjVal.CnpjValidatorOptionTypeInvalidException('string', [
            'numeric',
          ]);

          expect(exception.actualInput).toBe('string');
          expect(exception.expectedValues).toEqual(['numeric']);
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
        const content = await file.text();

        expect(content).toContain('index_cjs = Object.assign(cnpjVal');
        expect(content).toContain('module.exports = index_cjs');
      });
    });

    describe('file `index.d.ts`', () => {
      const filePath = Bun.resolveSync('../dist/index.d.ts', import.meta.dir);
      const file = Bun.file(filePath);
      let content: string;

      beforeAll(async () => {
        content = await file.text();
      });

      it('exists', async () => {
        await expect(file.exists()).resolves.toBe(true);
      });

      it('declares `cnpjVal` function', () => {
        expect(content).toContain('declare function cnpjVal');
      });

      it('declares `CnpjValidator` class', () => {
        expect(content).toContain('declare class CnpjValidator');
      });

      it('declares `CnpjValidatorOptions` class', () => {
        expect(content).toContain('declare class CnpjValidatorOptions');
      });

      it('re-exports `CnpjValidatorTypeError` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorTypeError\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('re-exports `CnpjValidatorInputTypeError` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorInputTypeError\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('re-exports `CnpjValidatorOptionsTypeError` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorOptionsTypeError\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('re-exports `CnpjValidatorException` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorException\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('re-exports `CnpjValidatorOptionTypeInvalidException` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorOptionTypeInvalidException\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('declares `CnpjInput` type', () => {
        expect(content).toContain('type CnpjInput');
      });

      it('declares `CnpjType` type', () => {
        expect(content).toContain('type CnpjType');
      });

      it('declares `CnpjValidatorOptionsInput` type', () => {
        expect(content).toContain('type CnpjValidatorOptionsInput');
      });

      it('declares `CnpjValidatorOptionsType` type', () => {
        expect(content).toContain('interface CnpjValidatorOptionsType');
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

      it('exports `cnpjVal` as default', () => {
        expect(exportedResources).toContain('cnpjVal as default');
      });

      it('exports `cnpjVal` as named', () => {
        expect(exportedResources).toContain('cnpjVal');
      });

      it('exports `CnpjValidator` as named', () => {
        expect(exportedResources).toContain('CnpjValidator');
      });

      it('exports `CnpjValidatorOptions` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptions');
      });

      it('exports `CnpjValidatorTypeError` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorTypeError');
      });

      it('exports `CnpjValidatorInputTypeError` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorInputTypeError');
      });

      it('exports `CnpjValidatorOptionsTypeError` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptionsTypeError');
      });

      it('exports `CnpjValidatorException` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorException');
      });

      it('exports `CnpjValidatorOptionTypeInvalidException` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptionTypeInvalidException');
      });

      it('exports `CNPJ_LENGTH` as named', () => {
        expect(exportedResources).toContain('CNPJ_LENGTH');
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

      it('declares `cnpjVal` function', () => {
        expect(content).toContain('declare function cnpjVal');
      });

      it('exports `cnpjVal` as default', () => {
        expect(exportedResources).toContain('cnpjVal as default');
      });

      it('exports `cnpjVal` as named', () => {
        expect(exportedResources).toContain('cnpjVal');
      });

      it('declares `CnpjValidator` class', () => {
        expect(content).toContain('declare class CnpjValidator');
      });

      it('exports `CnpjValidator` as named', () => {
        expect(exportedResources).toContain('CnpjValidator');
      });

      it('declares `CnpjValidatorOptions` class', () => {
        expect(content).toContain('declare class CnpjValidatorOptions');
      });

      it('exports `CnpjValidatorOptions` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptions');
      });

      it('re-exports `CnpjValidatorTypeError` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorTypeError\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('exports `CnpjValidatorTypeError` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorTypeError');
      });

      it('re-exports `CnpjValidatorInputTypeError` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorInputTypeError\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('exports `CnpjValidatorInputTypeError` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorInputTypeError');
      });

      it('re-exports `CnpjValidatorOptionsTypeError` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorOptionsTypeError\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('exports `CnpjValidatorOptionsTypeError` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptionsTypeError');
      });

      it('re-exports `CnpjValidatorException` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorException\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('exports `CnpjValidatorException` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorException');
      });

      it('re-exports `CnpjValidatorOptionTypeInvalidException` from `@lacussoft/br-utils-commons`', () => {
        expect(content).toMatch(
          /(?:import|export)\s*\{[^}]*\bCnpjValidatorOptionTypeInvalidException\b[^}]*\}\s*from '@lacussoft\/br-utils-commons'/,
        );
      });

      it('exports `CnpjValidatorOptionTypeInvalidException` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptionTypeInvalidException');
      });

      it('declares `CNPJ_LENGTH` constant', () => {
        expect(content).toContain('declare const CNPJ_LENGTH');
      });

      it('exports `CNPJ_LENGTH` as named', () => {
        expect(exportedResources).toContain('CNPJ_LENGTH');
      });

      it('declares `CnpjInput` type', () => {
        expect(content).toContain('type CnpjInput');
      });

      it('exports `CnpjInput` as named', () => {
        expect(exportedResources).toContain('CnpjInput');
      });

      it('declares `CnpjType` type', () => {
        expect(content).toContain('type CnpjType');
      });

      it('exports `CnpjType` as named', () => {
        expect(exportedResources).toContain('CnpjType');
      });

      it('declares `CnpjValidatorOptionsInput` type', () => {
        expect(content).toContain('type CnpjValidatorOptionsInput');
      });

      it('exports `CnpjValidatorOptionsInput` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptionsInput');
      });

      it('declares `CnpjValidatorOptionsType` type', () => {
        expect(content).toContain('interface CnpjValidatorOptionsType');
      });

      it('exports `CnpjValidatorOptionsType` as named', () => {
        expect(exportedResources).toContain('CnpjValidatorOptionsType');
      });
    });
  });
});
