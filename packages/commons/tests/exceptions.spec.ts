import { describe, expect, it } from 'bun:test';

import {
  BrUtilsException,
  BrUtilsTypeError,
  CnpjCheckDigitsException,
  CnpjCheckDigitsInputInvalidException,
  CnpjCheckDigitsInputLengthException,
  CnpjCheckDigitsInputTypeError,
  CnpjCheckDigitsTypeError,
  CnpjFormatterException,
  CnpjFormatterInputLengthException,
  CnpjFormatterInputTypeError,
  CnpjFormatterOptionsForbiddenKeyCharacterException,
  CnpjFormatterOptionsHiddenRangeInvalidException,
  CnpjFormatterOptionsTypeError,
  CnpjFormatterTypeError,
  CnpjGeneratorException,
  CnpjGeneratorOptionPrefixInvalidException,
  CnpjGeneratorOptionsTypeError,
  CnpjGeneratorOptionTypeInvalidException,
  CnpjGeneratorTypeError,
  CnpjUtilsException,
  CnpjUtilsTypeError,
  CnpjValidatorException,
  CnpjValidatorInputTypeError,
  CnpjValidatorOptionsTypeError,
  CnpjValidatorOptionTypeInvalidException,
  CnpjValidatorTypeError,
  CpfCheckDigitsException,
  CpfCheckDigitsInputInvalidException,
  CpfCheckDigitsInputLengthException,
  CpfCheckDigitsInputTypeError,
  CpfCheckDigitsTypeError,
  CpfFormatterException,
  CpfFormatterInputLengthException,
  CpfFormatterInputTypeError,
  CpfFormatterOptionsForbiddenKeyCharacterException,
  CpfFormatterOptionsHiddenRangeInvalidException,
  CpfFormatterOptionsTypeError,
  CpfFormatterTypeError,
  CpfGeneratorException,
  CpfGeneratorOptionPrefixInvalidException,
  CpfGeneratorOptionsTypeError,
  CpfGeneratorTypeError,
  CpfUtilsException,
  CpfUtilsTypeError,
  CpfValidatorException,
  CpfValidatorInputTypeError,
  CpfValidatorTypeError,
} from '../src/exceptions';

describe('BrUtilsException', () => {
  describe('when instantiated through a subclass', () => {
    class TestClass extends BrUtilsException {}

    it('is an instance of Error', () => {
      const exception = new TestClass('some error');

      expect(exception).toBeInstanceOf(Error);
    });

    it('is an instance of BrUtilsException', () => {
      const exception = new TestClass('some error');

      expect(exception).toBeInstanceOf(BrUtilsException);
    });

    it('is not an instance of BrUtilsTypeError', () => {
      const exception = new TestClass('some error');

      expect(exception).not.toBeInstanceOf(BrUtilsTypeError);
    });

    it('has the correct name', () => {
      const exception = new TestClass('some error');

      expect(exception.name).toBe('TestClass');
    });

    it('has a `message` property', () => {
      const exception = new TestClass('some error');

      expect(exception.message).toBe('some error');
    });
  });
});

describe('BrUtilsTypeError', () => {
  describe('when instantiated through a subclass', () => {
    class TestClass extends BrUtilsTypeError {}

    it('is an instance of TypeError', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error).toBeInstanceOf(TypeError);
    });

    it('is an instance of BrUtilsTypeError', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error).toBeInstanceOf(BrUtilsTypeError);
    });

    it('is not an instance of BrUtilsException', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error).not.toBeInstanceOf(BrUtilsException);
    });

    it('has the correct name', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error.name).toBe('TestClass');
    });

    it('sets the `actualInput` property', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error.actualInput).toBe(123);
    });

    it('sets the `actualType` property', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error.actualType).toBe('number');
    });

    it('sets the `expectedType` property', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error.expectedType).toBe('string');
    });

    it('has a `message` property', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error.message).toBe('some error');
    });
  });
});

describe('domain exception bases', () => {
  describe('CnpjUtilsException', () => {
    describe('when instantiated through a subclass', () => {
      class TestClass extends CnpjUtilsException {}

      it('is an instance of Error', () => {
        const exception = new TestClass('some error');

        expect(exception).toBeInstanceOf(Error);
      });

      it('is an instance of BrUtilsException', () => {
        const exception = new TestClass('some error');

        expect(exception).toBeInstanceOf(BrUtilsException);
      });

      it('is an instance of CnpjUtilsException', () => {
        const exception = new TestClass('some error');

        expect(exception).toBeInstanceOf(CnpjUtilsException);
      });

      it('is not an instance of CpfUtilsException', () => {
        const exception = new TestClass('some error');

        expect(exception).not.toBeInstanceOf(CpfUtilsException);
      });

      it('has the correct name', () => {
        const exception = new TestClass('some error');

        expect(exception.name).toBe('TestClass');
      });

      it('has a `message` property', () => {
        const exception = new TestClass('some error');

        expect(exception.message).toBe('some error');
      });
    });
  });

  describe('CpfUtilsException', () => {
    describe('when instantiated through a subclass', () => {
      class TestClass extends CpfUtilsException {}

      it('is an instance of Error', () => {
        const exception = new TestClass('some error');

        expect(exception).toBeInstanceOf(Error);
      });

      it('is an instance of BrUtilsException', () => {
        const exception = new TestClass('some error');

        expect(exception).toBeInstanceOf(BrUtilsException);
      });

      it('is an instance of CpfUtilsException', () => {
        const exception = new TestClass('some error');

        expect(exception).toBeInstanceOf(CpfUtilsException);
      });

      it('is not an instance of CnpjUtilsException', () => {
        const exception = new TestClass('some error');

        expect(exception).not.toBeInstanceOf(CnpjUtilsException);
      });

      it('has the correct name', () => {
        const exception = new TestClass('some error');

        expect(exception.name).toBe('TestClass');
      });

      it('has a `message` property', () => {
        const exception = new TestClass('some error');

        expect(exception.message).toBe('some error');
      });
    });
  });

  describe('CnpjUtilsTypeError', () => {
    describe('when instantiated through a subclass', () => {
      class TestClass extends CnpjUtilsTypeError {}

      it('is an instance of TypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).toBeInstanceOf(TypeError);
      });

      it('is an instance of BrUtilsTypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).toBeInstanceOf(BrUtilsTypeError);
      });

      it('is an instance of CnpjUtilsTypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).toBeInstanceOf(CnpjUtilsTypeError);
      });

      it('is not an instance of CpfUtilsTypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).not.toBeInstanceOf(CpfUtilsTypeError);
      });

      it('has the correct name', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error.name).toBe('TestClass');
      });

      it('sets the `actualInput`, `actualType`, and `expectedType` properties', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error.actualInput).toBe(123);
        expect(error.actualType).toBe('number');
        expect(error.expectedType).toBe('string');
      });

      it('has a `message` property', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error.message).toBe('some error');
      });
    });
  });

  describe('CpfUtilsTypeError', () => {
    describe('when instantiated through a subclass', () => {
      class TestClass extends CpfUtilsTypeError {}

      it('is an instance of TypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).toBeInstanceOf(TypeError);
      });

      it('is an instance of BrUtilsTypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).toBeInstanceOf(BrUtilsTypeError);
      });

      it('is an instance of CpfUtilsTypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).toBeInstanceOf(CpfUtilsTypeError);
      });

      it('is not an instance of CnpjUtilsTypeError', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error).not.toBeInstanceOf(CnpjUtilsTypeError);
      });

      it('has the correct name', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error.name).toBe('TestClass');
      });

      it('sets the `actualInput`, `actualType`, and `expectedType` properties', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error.actualInput).toBe(123);
        expect(error.actualType).toBe('number');
        expect(error.expectedType).toBe('string');
      });

      it('has a `message` property', () => {
        const error = new TestClass(123, 'number', 'string', 'some error');

        expect(error.message).toBe('some error');
      });
    });
  });
});

describe('inheritance hierarchy', () => {
  describe.each([
    {
      name: 'CnpjCheckDigitsException',
      Base: CnpjCheckDigitsException,
      DomainBase: CnpjUtilsException,
      SiblingDomainBase: CpfUtilsException,
    },
    {
      name: 'CnpjFormatterException',
      Base: CnpjFormatterException,
      DomainBase: CnpjUtilsException,
      SiblingDomainBase: CpfUtilsException,
    },
    {
      name: 'CnpjGeneratorException',
      Base: CnpjGeneratorException,
      DomainBase: CnpjUtilsException,
      SiblingDomainBase: CpfUtilsException,
    },
    {
      name: 'CnpjValidatorException',
      Base: CnpjValidatorException,
      DomainBase: CnpjUtilsException,
      SiblingDomainBase: CpfUtilsException,
    },
    {
      name: 'CpfCheckDigitsException',
      Base: CpfCheckDigitsException,
      DomainBase: CpfUtilsException,
      SiblingDomainBase: CnpjUtilsException,
    },
    {
      name: 'CpfFormatterException',
      Base: CpfFormatterException,
      DomainBase: CpfUtilsException,
      SiblingDomainBase: CnpjUtilsException,
    },
    {
      name: 'CpfGeneratorException',
      Base: CpfGeneratorException,
      DomainBase: CpfUtilsException,
      SiblingDomainBase: CnpjUtilsException,
    },
    {
      name: 'CpfValidatorException',
      Base: CpfValidatorException,
      DomainBase: CpfUtilsException,
      SiblingDomainBase: CnpjUtilsException,
    },
  ])('$name', ({ Base, DomainBase, SiblingDomainBase }) => {
    it('extends its domain exception base', () => {
      expect(Base.prototype).toBeInstanceOf(DomainBase);
    });

    it('extends `BrUtilsException`', () => {
      expect(Base.prototype).toBeInstanceOf(BrUtilsException);
    });

    it('does not extend the sibling domain exception base', () => {
      expect(Base.prototype).not.toBeInstanceOf(SiblingDomainBase);
    });
  });

  describe.each([
    {
      name: 'CnpjCheckDigitsTypeError',
      Base: CnpjCheckDigitsTypeError,
      DomainBase: CnpjUtilsTypeError,
      SiblingDomainBase: CpfUtilsTypeError,
    },
    {
      name: 'CnpjFormatterTypeError',
      Base: CnpjFormatterTypeError,
      DomainBase: CnpjUtilsTypeError,
      SiblingDomainBase: CpfUtilsTypeError,
    },
    {
      name: 'CnpjGeneratorTypeError',
      Base: CnpjGeneratorTypeError,
      DomainBase: CnpjUtilsTypeError,
      SiblingDomainBase: CpfUtilsTypeError,
    },
    {
      name: 'CnpjValidatorTypeError',
      Base: CnpjValidatorTypeError,
      DomainBase: CnpjUtilsTypeError,
      SiblingDomainBase: CpfUtilsTypeError,
    },
    {
      name: 'CpfCheckDigitsTypeError',
      Base: CpfCheckDigitsTypeError,
      DomainBase: CpfUtilsTypeError,
      SiblingDomainBase: CnpjUtilsTypeError,
    },
    {
      name: 'CpfFormatterTypeError',
      Base: CpfFormatterTypeError,
      DomainBase: CpfUtilsTypeError,
      SiblingDomainBase: CnpjUtilsTypeError,
    },
    {
      name: 'CpfGeneratorTypeError',
      Base: CpfGeneratorTypeError,
      DomainBase: CpfUtilsTypeError,
      SiblingDomainBase: CnpjUtilsTypeError,
    },
    {
      name: 'CpfValidatorTypeError',
      Base: CpfValidatorTypeError,
      DomainBase: CpfUtilsTypeError,
      SiblingDomainBase: CnpjUtilsTypeError,
    },
  ])('$name', ({ Base, DomainBase, SiblingDomainBase }) => {
    it('extends its domain type error base', () => {
      expect(Base.prototype).toBeInstanceOf(DomainBase);
    });

    it('extends `BrUtilsTypeError`', () => {
      expect(Base.prototype).toBeInstanceOf(BrUtilsTypeError);
    });

    it('does not extend the sibling domain type error base', () => {
      expect(Base.prototype).not.toBeInstanceOf(SiblingDomainBase);
    });
  });

  describe.each([
    {
      name: 'CnpjCheckDigitsInputTypeError',
      Leaf: CnpjCheckDigitsInputTypeError,
      PackageBase: CnpjCheckDigitsTypeError,
    },
    {
      name: 'CnpjFormatterInputTypeError',
      Leaf: CnpjFormatterInputTypeError,
      PackageBase: CnpjFormatterTypeError,
    },
    {
      name: 'CnpjFormatterOptionsTypeError',
      Leaf: CnpjFormatterOptionsTypeError,
      PackageBase: CnpjFormatterTypeError,
    },
    {
      name: 'CnpjGeneratorOptionsTypeError',
      Leaf: CnpjGeneratorOptionsTypeError,
      PackageBase: CnpjGeneratorTypeError,
    },
    {
      name: 'CnpjValidatorInputTypeError',
      Leaf: CnpjValidatorInputTypeError,
      PackageBase: CnpjValidatorTypeError,
    },
    {
      name: 'CnpjValidatorOptionsTypeError',
      Leaf: CnpjValidatorOptionsTypeError,
      PackageBase: CnpjValidatorTypeError,
    },
  ])('$name', ({ Leaf, PackageBase }) => {
    it('extends its package type error base', () => {
      expect(Leaf.prototype).toBeInstanceOf(PackageBase);
    });

    it('extends `CnpjUtilsTypeError` and `BrUtilsTypeError`', () => {
      expect(Leaf.prototype).toBeInstanceOf(CnpjUtilsTypeError);
      expect(Leaf.prototype).toBeInstanceOf(BrUtilsTypeError);
    });

    it('does not extend CPF or exception bases', () => {
      expect(Leaf.prototype).not.toBeInstanceOf(CpfUtilsTypeError);
      expect(Leaf.prototype).not.toBeInstanceOf(BrUtilsException);
    });
  });

  describe.each([
    {
      name: 'CpfCheckDigitsInputTypeError',
      Leaf: CpfCheckDigitsInputTypeError,
      PackageBase: CpfCheckDigitsTypeError,
    },
    {
      name: 'CpfFormatterInputTypeError',
      Leaf: CpfFormatterInputTypeError,
      PackageBase: CpfFormatterTypeError,
    },
    {
      name: 'CpfFormatterOptionsTypeError',
      Leaf: CpfFormatterOptionsTypeError,
      PackageBase: CpfFormatterTypeError,
    },
    {
      name: 'CpfGeneratorOptionsTypeError',
      Leaf: CpfGeneratorOptionsTypeError,
      PackageBase: CpfGeneratorTypeError,
    },
    {
      name: 'CpfValidatorInputTypeError',
      Leaf: CpfValidatorInputTypeError,
      PackageBase: CpfValidatorTypeError,
    },
  ])('$name', ({ Leaf, PackageBase }) => {
    it('extends its package type error base', () => {
      expect(Leaf.prototype).toBeInstanceOf(PackageBase);
    });

    it('extends `CpfUtilsTypeError` and `BrUtilsTypeError`', () => {
      expect(Leaf.prototype).toBeInstanceOf(CpfUtilsTypeError);
      expect(Leaf.prototype).toBeInstanceOf(BrUtilsTypeError);
    });

    it('does not extend CNPJ or exception bases', () => {
      expect(Leaf.prototype).not.toBeInstanceOf(CnpjUtilsTypeError);
      expect(Leaf.prototype).not.toBeInstanceOf(BrUtilsException);
    });
  });

  describe.each([
    {
      name: 'CnpjCheckDigitsInputLengthException',
      Leaf: CnpjCheckDigitsInputLengthException,
      PackageBase: CnpjCheckDigitsException,
    },
    {
      name: 'CnpjCheckDigitsInputInvalidException',
      Leaf: CnpjCheckDigitsInputInvalidException,
      PackageBase: CnpjCheckDigitsException,
    },
    {
      name: 'CnpjFormatterInputLengthException',
      Leaf: CnpjFormatterInputLengthException,
      PackageBase: CnpjFormatterException,
    },
    {
      name: 'CnpjFormatterOptionsHiddenRangeInvalidException',
      Leaf: CnpjFormatterOptionsHiddenRangeInvalidException,
      PackageBase: CnpjFormatterException,
    },
    {
      name: 'CnpjFormatterOptionsForbiddenKeyCharacterException',
      Leaf: CnpjFormatterOptionsForbiddenKeyCharacterException,
      PackageBase: CnpjFormatterException,
    },
    {
      name: 'CnpjGeneratorOptionPrefixInvalidException',
      Leaf: CnpjGeneratorOptionPrefixInvalidException,
      PackageBase: CnpjGeneratorException,
    },
    {
      name: 'CnpjGeneratorOptionTypeInvalidException',
      Leaf: CnpjGeneratorOptionTypeInvalidException,
      PackageBase: CnpjGeneratorException,
    },
    {
      name: 'CnpjValidatorOptionTypeInvalidException',
      Leaf: CnpjValidatorOptionTypeInvalidException,
      PackageBase: CnpjValidatorException,
    },
  ])('$name', ({ Leaf, PackageBase }) => {
    it('extends its package exception base', () => {
      expect(Leaf.prototype).toBeInstanceOf(PackageBase);
    });

    it('extends `CnpjUtilsException` and `BrUtilsException`', () => {
      expect(Leaf.prototype).toBeInstanceOf(CnpjUtilsException);
      expect(Leaf.prototype).toBeInstanceOf(BrUtilsException);
    });

    it('does not extend CPF or type error bases', () => {
      expect(Leaf.prototype).not.toBeInstanceOf(CpfUtilsException);
      expect(Leaf.prototype).not.toBeInstanceOf(BrUtilsTypeError);
    });
  });

  describe.each([
    {
      name: 'CpfCheckDigitsInputLengthException',
      Leaf: CpfCheckDigitsInputLengthException,
      PackageBase: CpfCheckDigitsException,
    },
    {
      name: 'CpfCheckDigitsInputInvalidException',
      Leaf: CpfCheckDigitsInputInvalidException,
      PackageBase: CpfCheckDigitsException,
    },
    {
      name: 'CpfFormatterInputLengthException',
      Leaf: CpfFormatterInputLengthException,
      PackageBase: CpfFormatterException,
    },
    {
      name: 'CpfFormatterOptionsHiddenRangeInvalidException',
      Leaf: CpfFormatterOptionsHiddenRangeInvalidException,
      PackageBase: CpfFormatterException,
    },
    {
      name: 'CpfFormatterOptionsForbiddenKeyCharacterException',
      Leaf: CpfFormatterOptionsForbiddenKeyCharacterException,
      PackageBase: CpfFormatterException,
    },
    {
      name: 'CpfGeneratorOptionPrefixInvalidException',
      Leaf: CpfGeneratorOptionPrefixInvalidException,
      PackageBase: CpfGeneratorException,
    },
  ])('$name', ({ Leaf, PackageBase }) => {
    it('extends its package exception base', () => {
      expect(Leaf.prototype).toBeInstanceOf(PackageBase);
    });

    it('extends `CpfUtilsException` and `BrUtilsException`', () => {
      expect(Leaf.prototype).toBeInstanceOf(CpfUtilsException);
      expect(Leaf.prototype).toBeInstanceOf(BrUtilsException);
    });

    it('does not extend CNPJ or type error bases', () => {
      expect(Leaf.prototype).not.toBeInstanceOf(CnpjUtilsException);
      expect(Leaf.prototype).not.toBeInstanceOf(BrUtilsTypeError);
    });
  });
});

describe('cross-package catches', () => {
  it('catches a CNPJ type error through its domain and root bases', () => {
    try {
      throw new CnpjFormatterInputTypeError(123, 'string');

      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(TypeError);
      expect(error).toBeInstanceOf(BrUtilsTypeError);
      expect(error).toBeInstanceOf(CnpjUtilsTypeError);
      expect(error).toBeInstanceOf(CnpjFormatterTypeError);
      expect(error).not.toBeInstanceOf(CpfUtilsTypeError);
      expect(error).not.toBeInstanceOf(BrUtilsException);
    }
  });

  it('catches a CPF type error through its domain and root bases', () => {
    try {
      throw new CpfCheckDigitsInputTypeError(123, 'string');

      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(TypeError);
      expect(error).toBeInstanceOf(BrUtilsTypeError);
      expect(error).toBeInstanceOf(CpfUtilsTypeError);
      expect(error).toBeInstanceOf(CpfCheckDigitsTypeError);
      expect(error).not.toBeInstanceOf(CnpjUtilsTypeError);
      expect(error).not.toBeInstanceOf(BrUtilsException);
    }
  });

  it('catches a CNPJ exception through its domain and root bases', () => {
    try {
      throw new CnpjGeneratorOptionPrefixInvalidException('00000000', 'all zeros');

      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(BrUtilsException);
      expect(error).toBeInstanceOf(CnpjUtilsException);
      expect(error).toBeInstanceOf(CnpjGeneratorException);
      expect(error).not.toBeInstanceOf(CpfUtilsException);
      expect(error).not.toBeInstanceOf(BrUtilsTypeError);
    }
  });

  it('catches a CPF exception through its domain and root bases', () => {
    try {
      throw new CpfCheckDigitsInputInvalidException('111111111', 'repeated digits');

      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(BrUtilsException);
      expect(error).toBeInstanceOf(CpfUtilsException);
      expect(error).toBeInstanceOf(CpfCheckDigitsException);
      expect(error).not.toBeInstanceOf(CnpjUtilsException);
      expect(error).not.toBeInstanceOf(BrUtilsTypeError);
    }
  });
});
