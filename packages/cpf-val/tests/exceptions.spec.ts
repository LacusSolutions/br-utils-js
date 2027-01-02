import {
  BrUtilsException,
  BrUtilsTypeError,
  CnpjUtilsTypeError,
  CpfUtilsException,
  CpfUtilsTypeError,
} from '@lacussoft/br-utils-commons';
import { describe, expect, it } from 'bun:test';

import {
  CpfValidatorException,
  CpfValidatorInputTypeError,
  CpfValidatorTypeError,
} from '../src/exceptions';

describe('CpfValidatorTypeError', () => {
  describe('when instantiated through a subclass', () => {
    class TestClass extends CpfValidatorTypeError {}

    it('is an instance of TypeError', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error).toBeInstanceOf(TypeError);
    });

    it('is an instance of CpfValidatorTypeError', () => {
      const error = new TestClass(123, 'number', 'string', 'some error');

      expect(error).toBeInstanceOf(CpfValidatorTypeError);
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

describe('CpfValidatorInputTypeError', () => {
  describe('when instantiated', () => {
    it('is an instance of Error', () => {
      const exception = new CpfValidatorInputTypeError(123, 'string');

      expect(exception).toBeInstanceOf(Error);
    });

    it('is an instance of CpfValidatorTypeError', () => {
      const exception = new CpfValidatorInputTypeError(123, 'string');

      expect(exception).toBeInstanceOf(CpfValidatorTypeError);
    });

    it('has the correct name', () => {
      const exception = new CpfValidatorInputTypeError(123, 'string');

      expect(exception.name).toBe('CpfValidatorInputTypeError');
    });

    it('sets the `actualInput` property', () => {
      const exception = new CpfValidatorInputTypeError(123, 'string');

      expect(exception.actualInput).toBe(123);
    });

    it('sets the `actualType` property', () => {
      const exception = new CpfValidatorInputTypeError(123, 'string');

      expect(exception.actualType).toBe('integer number');
    });

    it('sets the `expectedType` property', () => {
      const exception = new CpfValidatorInputTypeError(123, 'string');

      expect(exception.expectedType).toBe('string');
    });

    it('generates a message describing the exception', () => {
      const actualInput = 123;
      const actualType = 'integer number';
      const expectedType = 'string';
      const actualMessage = `CPF input must be of type ${expectedType}. Got ${actualType}.`;

      const exception = new CpfValidatorInputTypeError(actualInput, expectedType);

      expect(exception.message).toBe(actualMessage);
    });
  });
});

describe('CpfValidatorException', () => {
  describe('when instantiated through a subclass', () => {
    class TestClass extends CpfValidatorException {}

    it('is an instance of Error', () => {
      const exception = new TestClass('some error');

      expect(exception).toBeInstanceOf(Error);
    });

    it('is an instance of CpfValidatorException', () => {
      const exception = new TestClass('some error');

      expect(exception).toBeInstanceOf(CpfValidatorException);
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

describe('shared exception hierarchy', () => {
  it('links package classes to the common CPF and BR Utils bases', () => {
    expect(CpfValidatorTypeError.prototype).toBeInstanceOf(CpfUtilsTypeError);
    expect(CpfValidatorTypeError.prototype).toBeInstanceOf(BrUtilsTypeError);
    expect(CpfValidatorInputTypeError.prototype).toBeInstanceOf(CpfUtilsTypeError);
    expect(CpfValidatorException.prototype).toBeInstanceOf(CpfUtilsException);
    expect(CpfValidatorException.prototype).toBeInstanceOf(BrUtilsException);
  });

  it('catches package type errors through the common bases', () => {
    try {
      throw new CpfValidatorInputTypeError(123, 'string');
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(BrUtilsTypeError);
      expect(error).toBeInstanceOf(CpfUtilsTypeError);
      expect(error).not.toBeInstanceOf(BrUtilsException);
      expect(error).not.toBeInstanceOf(CnpjUtilsTypeError);
    }
  });
});
