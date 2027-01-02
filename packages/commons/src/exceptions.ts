import { describeType } from './describe-type';

/**
 * Base exception for all custom exceptions thrown by BR Utils packages.
 *
 * This abstract class extends the native `Error` and is the root of the
 * non-type exception hierarchy. It ensures proper prototype chain setup and
 * automatically sets the error name from the constructor.
 */
export abstract class BrUtilsException extends Error {
  public override readonly name: string;

  public constructor(message: string) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = this.constructor.name;
  }
}

/**
 * Base type error for all custom type errors thrown by BR Utils packages.
 *
 * This abstract class extends the native `TypeError` and is the root of the
 * type error hierarchy. It stores the actual input, the described actual type,
 * and the expected type, ensures proper prototype chain setup, and
 * automatically sets the error name from the constructor.
 */
export abstract class BrUtilsTypeError extends TypeError {
  public override readonly name: string;

  public readonly actualInput: unknown;
  public readonly actualType: string;
  public readonly expectedType: string;

  public constructor(
    actualInput: unknown,
    actualType: string,
    expectedType: string,
    message: string,
  ) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = this.constructor.name;
    this.actualInput = actualInput;
    this.actualType = actualType;
    this.expectedType = expectedType;
  }
}

/**
 * Base exception for all CNPJ-related BR Utils packages.
 *
 * This abstract class extends `BrUtilsException` and groups exceptions thrown
 * by `cnpj-dv`, `cnpj-fmt`, `cnpj-gen`, and `cnpj-val` so callers can catch any
 * CNPJ exception. Prototype chain setup (`Object.setPrototypeOf`) and automatic
 * `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CnpjUtilsException extends BrUtilsException {}

/**
 * Base type error for all CNPJ-related BR Utils packages.
 *
 * This abstract class extends `BrUtilsTypeError` and groups type errors thrown
 * by `cnpj-dv`, `cnpj-fmt`, `cnpj-gen`, and `cnpj-val` so callers can catch any
 * CNPJ type error. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsTypeError`.
 */
export abstract class CnpjUtilsTypeError extends BrUtilsTypeError {}

/**
 * Base exception for all CPF-related BR Utils packages.
 *
 * This abstract class extends `BrUtilsException` and groups exceptions thrown
 * by `cpf-dv`, `cpf-fmt`, `cpf-gen`, and `cpf-val` so callers can catch any CPF
 * exception. Prototype chain setup (`Object.setPrototypeOf`) and automatic
 * `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CpfUtilsException extends BrUtilsException {}

/**
 * Base type error for all CPF-related BR Utils packages.
 *
 * This abstract class extends `BrUtilsTypeError` and groups type errors thrown
 * by `cpf-dv`, `cpf-fmt`, `cpf-gen`, and `cpf-val` so callers can catch any CPF
 * type error. Prototype chain setup (`Object.setPrototypeOf`) and automatic
 * `name` assignment are inherited from `BrUtilsTypeError`.
 */
export abstract class CpfUtilsTypeError extends BrUtilsTypeError {}

/**
 * Base error for all `cnpj-dv` type-related errors.
 *
 * This abstract class extends `CnpjUtilsTypeError` and serves as the base for
 * all type validation errors in `cnpj-dv`. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CnpjCheckDigitsTypeError extends CnpjUtilsTypeError {}

/**
 * Error raised when the input provided for CNPJ check digits is not of the
 * expected type (a string or an array of strings). The error message includes
 * both the actual type of the input and the expected type.
 */
export class CnpjCheckDigitsInputTypeError extends CnpjCheckDigitsTypeError {
  public constructor(actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CNPJ input must be of type ${expectedType}. Got ${actualInputType}.`,
    );
  }
}

/**
 * Base exception for all `cnpj-dv` rules-related errors.
 *
 * This abstract class extends `CnpjUtilsException` and serves as the base for
 * all non-type-related errors in `cnpj-dv`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CnpjCheckDigitsException extends CnpjUtilsException {}

/**
 * Error raised when the CNPJ input (after optional processing) does not have
 * the required length to calculate the check digits. A valid CNPJ input must
 * contain between 12 and 14 alphanumeric characters. The error message
 * distinguishes between the original input and the evaluated one (which strips
 * punctuation characters).
 */
export class CnpjCheckDigitsInputLengthException extends CnpjCheckDigitsException {
  public readonly actualInput: readonly string[] | string;
  public readonly evaluatedInput: string;
  public readonly minExpectedLength: number;
  public readonly maxExpectedLength: number;

  public constructor(
    actualInput: readonly string[] | string,
    evaluatedInput: string,
    minExpectedLength: number,
    maxExpectedLength: number,
  ) {
    const fmtActualInput =
      typeof actualInput === 'string' ? `"${actualInput}"` : JSON.stringify(actualInput);
    const fmtEvaluatedInput =
      actualInput === evaluatedInput
        ? `${evaluatedInput.length}`
        : `${evaluatedInput.length} in "${evaluatedInput}"`;

    super(
      `CNPJ input ${fmtActualInput} does not contain ${minExpectedLength} to ${maxExpectedLength} characters. Got ${fmtEvaluatedInput}.`,
    );
    this.actualInput = actualInput;
    this.evaluatedInput = evaluatedInput;
    this.minExpectedLength = minExpectedLength;
    this.maxExpectedLength = maxExpectedLength;
  }
}

/**
 * Exception raised when the CNPJ input contains invalid character sequences,
 * like all digits are repeated. This is a business logic exception and it is
 * highly recommended that users of the library catch it and handle it
 * appropriately.
 */
export class CnpjCheckDigitsInputInvalidException extends CnpjCheckDigitsException {
  public readonly actualInput: readonly string[] | string;
  public readonly reason: string;

  public constructor(actualInput: readonly string[] | string, reason: string) {
    const fmtActualInput =
      typeof actualInput === 'string' ? `"${actualInput}"` : JSON.stringify(actualInput);

    super(`CNPJ input ${fmtActualInput} is invalid. ${reason}`);
    this.actualInput = actualInput;
    this.reason = reason;
  }
}

/**
 * Base error class for all `cnpj-fmt` type-related errors.
 *
 * This abstract class extends `CnpjUtilsTypeError` and serves as the base for
 * all type validation errors in the CNPJ formatter. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CnpjFormatterTypeError extends CnpjUtilsTypeError {}

/**
 * Error raised when the input provided to the CNPJ formatter is not of the
 * expected type (a string or an array of strings). The error message includes
 * both the actual input type and the expected type.
 */
export class CnpjFormatterInputTypeError extends CnpjFormatterTypeError {
  public constructor(actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CNPJ input must be of type ${expectedType}. Got ${actualInputType}.`,
    );
  }
}

/**
 * Error raised when a specific option in the formatter configuration has an
 * invalid type. The error message includes the option name, the actual input
 * type and the expected type.
 */
export class CnpjFormatterOptionsTypeError extends CnpjFormatterTypeError {
  public readonly optionName: string;

  public constructor(optionName: string, actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CNPJ formatting option "${optionName}" must be of type ${expectedType}. Got ${actualInputType}.`,
    );
    this.optionName = optionName;
  }
}

/**
 * Base exception for all `cnpj-fmt` rules-related errors.
 *
 * This abstract class extends `CnpjUtilsException` and serves as the base for
 * all non-type-related errors in `cnpj-fmt`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CnpjFormatterException extends CnpjUtilsException {}

/**
 * Exception raised when `hiddenStart` or `hiddenEnd` option values are outside
 * the valid range for CNPJ formatting. The valid range bounds are typically
 * between 0 and 13 (inclusive), representing the indices of the 14-character
 * CNPJ string. The error message includes the option name, the actual input
 * value, and the expected range bounds.
 */
export class CnpjFormatterOptionsHiddenRangeInvalidException extends CnpjFormatterException {
  public readonly optionName: string;
  public readonly actualInput: number;
  public readonly minExpectedValue: number;
  public readonly maxExpectedValue: number;

  public constructor(
    optionName: string,
    actualInput: number,
    minExpectedValue: number,
    maxExpectedValue: number,
  ) {
    super(
      `CNPJ formatting option "${optionName}" must be an integer between ${minExpectedValue} and ${maxExpectedValue}. Got ${actualInput}.`,
    );
    this.optionName = optionName;
    this.actualInput = actualInput;
    this.minExpectedValue = minExpectedValue;
    this.maxExpectedValue = maxExpectedValue;
  }
}

/**
 * Exception raised when a character is not allowed to be used as a key
 * character on options.
 */
export class CnpjFormatterOptionsForbiddenKeyCharacterException extends CnpjFormatterException {
  public readonly optionName: string;
  public readonly actualInput: string;
  public readonly forbiddenCharacters: readonly string[];

  public constructor(
    optionName: string,
    actualInput: string,
    forbiddenCharacters: readonly string[],
  ) {
    super(
      `Value "${actualInput}" for CNPJ formatting option "${optionName}" contains disallowed characters ("${forbiddenCharacters.join('", "')}").`,
    );
    this.optionName = optionName;
    this.actualInput = actualInput;
    this.forbiddenCharacters = forbiddenCharacters;
  }
}

/**
 * Exception raised when the CNPJ string input (after optional processing) does
 * not have the required length. A valid CNPJ must contain exactly 14
 * alphanumeric characters. The error message distinguishes between the original
 * input and the evaluated one (which strips punctuation characters).
 */
export class CnpjFormatterInputLengthException extends CnpjFormatterException {
  public readonly actualInput: readonly string[] | string;
  public readonly evaluatedInput: string;
  public readonly expectedLength: number;

  public constructor(
    actualInput: readonly string[] | string,
    evaluatedInput: string,
    expectedLength: number,
  ) {
    const fmtActualInput =
      typeof actualInput === 'string' ? `"${actualInput}"` : JSON.stringify(actualInput);
    const fmtEvaluatedInput =
      actualInput === evaluatedInput
        ? `${evaluatedInput.length}`
        : `${evaluatedInput.length} in "${evaluatedInput}"`;

    super(
      `CNPJ input ${fmtActualInput} does not contain ${expectedLength} characters. Got ${fmtEvaluatedInput}.`,
    );
    this.actualInput = actualInput;
    this.evaluatedInput = evaluatedInput;
    this.expectedLength = expectedLength;
  }
}

/**
 * Base error class for all `cnpj-gen` type-related errors.
 *
 * This abstract class extends `CnpjUtilsTypeError` and serves as the base for
 * all type validation errors in the CNPJ generator. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CnpjGeneratorTypeError extends CnpjUtilsTypeError {}

/**
 * Error raised when a specific option in the generator configuration has an
 * invalid type. The error message includes the option name, the actual input
 * type and the expected type.
 */
export class CnpjGeneratorOptionsTypeError extends CnpjGeneratorTypeError {
  public readonly optionName: string;

  public constructor(optionName: string, actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CNPJ generator option "${optionName}" must be of type ${expectedType}. Got ${actualInputType}.`,
    );
    this.optionName = optionName;
  }
}

/**
 * Base exception for all `cnpj-gen` rules-related errors.
 *
 * This abstract class extends `CnpjUtilsException` and serves as the base for
 * all non-type-related errors in `cnpj-gen`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CnpjGeneratorException extends CnpjUtilsException {}

/**
 * Exception raised when the CNPJ option `prefix` is invalid. This is a business
 * logic exception and it is highly recommended that users of the library catch
 * it and handle it appropriately.
 */
export class CnpjGeneratorOptionPrefixInvalidException extends CnpjGeneratorException {
  public readonly actualInput: string;
  public readonly reason: string;

  public constructor(actualInput: string, reason: string) {
    super(`CNPJ generator option "prefix" with value "${actualInput}" is invalid. ${reason}`);
    this.actualInput = actualInput;
    this.reason = reason;
  }
}

/**
 * Exception raised when the CNPJ option `type` is given a value that is not one
 * of the allowed values. This is a business logic exception and it is highly
 * recommended that users of the library catch it and handle it appropriately.
 */
export class CnpjGeneratorOptionTypeInvalidException extends CnpjGeneratorException {
  public readonly actualInput: string;
  public readonly expectedValues: readonly string[];

  public constructor(actualInput: string, expectedValues: readonly string[]) {
    super(
      `CNPJ generator option "type" accepts only the following values: "${expectedValues.join('", "')}". Got "${actualInput}".`,
    );
    this.actualInput = actualInput;
    this.expectedValues = expectedValues;
  }
}

/**
 * Base error class for all `cnpj-val` type-related errors.
 *
 * This abstract class extends `CnpjUtilsTypeError` and serves as the base for
 * all type validation errors in the CNPJ validator. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CnpjValidatorTypeError extends CnpjUtilsTypeError {}

/**
 * Error raised when the input provided to the CNPJ validator is not of the
 * expected type (a string or an array of strings). The error message includes
 * both the actual input type and the expected type.
 */
export class CnpjValidatorInputTypeError extends CnpjValidatorTypeError {
  public constructor(actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CNPJ input must be of type ${expectedType}. Got ${actualInputType}.`,
    );
  }
}

/**
 * Error raised when a specific option in the validator configuration has an
 * invalid type. The error message includes the option name, the actual input
 * type and the expected type.
 */
export class CnpjValidatorOptionsTypeError extends CnpjValidatorTypeError {
  public readonly optionName: string;

  public constructor(optionName: string, actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CNPJ validator option "${optionName}" must be of type ${expectedType}. Got ${actualInputType}.`,
    );
    this.optionName = optionName;
  }
}

/**
 * Base exception for all `cnpj-val` rules-related errors.
 *
 * This abstract class extends `CnpjUtilsException` and serves as the base for
 * all non-type-related errors in `cnpj-val`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CnpjValidatorException extends CnpjUtilsException {}

/**
 * Exception raised when the CNPJ option `type` is given a value that is not one
 * of the allowed values. This is a business logic exception and it is highly
 * recommended that users of the library catch it and handle it appropriately.
 */
export class CnpjValidatorOptionTypeInvalidException extends CnpjValidatorException {
  public readonly actualInput: string;
  public readonly expectedValues: readonly string[];

  public constructor(actualInput: string, expectedValues: readonly string[]) {
    super(
      `CNPJ validator option "type" accepts only the following values: "${expectedValues.join('", "')}". Got "${actualInput}".`,
    );
    this.actualInput = actualInput;
    this.expectedValues = expectedValues;
  }
}

/**
 * Base error for all `cpf-dv` type-related errors.
 *
 * This abstract class extends `CpfUtilsTypeError` and serves as the base for
 * all type validation errors in `cpf-dv`. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CpfCheckDigitsTypeError extends CpfUtilsTypeError {}

/**
 * Error raised when the input provided for CPF check digits is not of the
 * expected type (a string or an array of strings). The error message includes
 * both the actual type of the input and the expected type.
 */
export class CpfCheckDigitsInputTypeError extends CpfCheckDigitsTypeError {
  public constructor(actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CPF input must be of type ${expectedType}. Got ${actualInputType}.`,
    );
  }
}

/**
 * Base exception for all `cpf-dv` rules-related errors.
 *
 * This abstract class extends `CpfUtilsException` and serves as the base for
 * all non-type-related errors in `cpf-dv`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CpfCheckDigitsException extends CpfUtilsException {}

/**
 * Error raised when the CPF input (after optional processing) does not have the
 * required length to calculate the check digits. A valid CPF input must contain
 * between 9 and 11 numeric characters. The error message distinguishes between
 * the original input and the evaluated one (which strips punctuation
 * characters).
 */
export class CpfCheckDigitsInputLengthException extends CpfCheckDigitsException {
  public readonly actualInput: readonly string[] | string;
  public readonly evaluatedInput: string;
  public readonly minExpectedLength: number;
  public readonly maxExpectedLength: number;

  public constructor(
    actualInput: readonly string[] | string,
    evaluatedInput: string,
    minExpectedLength: number,
    maxExpectedLength: number,
  ) {
    const fmtActualInput =
      typeof actualInput === 'string' ? `"${actualInput}"` : JSON.stringify(actualInput);
    const fmtEvaluatedInput =
      actualInput === evaluatedInput
        ? `${evaluatedInput.length}`
        : `${evaluatedInput.length} in "${evaluatedInput}"`;

    super(
      `CPF input ${fmtActualInput} does not contain ${minExpectedLength} to ${maxExpectedLength} digits. Got ${fmtEvaluatedInput}.`,
    );
    this.actualInput = actualInput;
    this.evaluatedInput = evaluatedInput;
    this.minExpectedLength = minExpectedLength;
    this.maxExpectedLength = maxExpectedLength;
  }
}

/**
 * Exception raised when the CPF input contains invalid character sequences,
 * like all digits are repeated. This is a business logic exception and it is
 * highly recommended that users of the library catch it and handle it
 * appropriately.
 */
export class CpfCheckDigitsInputInvalidException extends CpfCheckDigitsException {
  public readonly actualInput: readonly string[] | string;
  public readonly reason: string;

  public constructor(actualInput: readonly string[] | string, reason: string) {
    const fmtActualInput =
      typeof actualInput === 'string' ? `"${actualInput}"` : JSON.stringify(actualInput);

    super(`CPF input ${fmtActualInput} is invalid. ${reason}`);
    this.actualInput = actualInput;
    this.reason = reason;
  }
}

/**
 * Base error class for all `cpf-fmt` type-related errors.
 *
 * This abstract class extends `CpfUtilsTypeError` and serves as the base for
 * all type validation errors in the CPF formatter. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CpfFormatterTypeError extends CpfUtilsTypeError {}

/**
 * Error raised when the input provided to the CPF formatter is not of the
 * expected type (a string or an array of strings). The error message includes
 * both the actual input type and the expected type.
 */
export class CpfFormatterInputTypeError extends CpfFormatterTypeError {
  public constructor(actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CPF input must be of type ${expectedType}. Got ${actualInputType}.`,
    );
  }
}

/**
 * Error raised when a specific option in the formatter configuration has an
 * invalid type. The error message includes the option name, the actual input
 * type and the expected type.
 */
export class CpfFormatterOptionsTypeError extends CpfFormatterTypeError {
  public readonly optionName: string;

  public constructor(optionName: string, actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CPF formatting option "${optionName}" must be of type ${expectedType}. Got ${actualInputType}.`,
    );
    this.optionName = optionName;
  }
}

/**
 * Base exception for all `cpf-fmt` rules-related errors.
 *
 * This abstract class extends `CpfUtilsException` and serves as the base for
 * all non-type-related errors in `cpf-fmt`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CpfFormatterException extends CpfUtilsException {}

/**
 * Exception raised when `hiddenStart` or `hiddenEnd` option values are outside
 * the valid range for CPF formatting. The valid range bounds are typically
 * between 0 and 10 (inclusive), representing the indices of the 11-digit CPF
 * string. The error message includes the option name, the actual input value,
 * and the expected range bounds.
 */
export class CpfFormatterOptionsHiddenRangeInvalidException extends CpfFormatterException {
  public readonly optionName: string;
  public readonly actualInput: number;
  public readonly minExpectedValue: number;
  public readonly maxExpectedValue: number;

  public constructor(
    optionName: string,
    actualInput: number,
    minExpectedValue: number,
    maxExpectedValue: number,
  ) {
    super(
      `CPF formatting option "${optionName}" must be an integer between ${minExpectedValue} and ${maxExpectedValue}. Got ${actualInput}.`,
    );
    this.optionName = optionName;
    this.actualInput = actualInput;
    this.minExpectedValue = minExpectedValue;
    this.maxExpectedValue = maxExpectedValue;
  }
}

/**
 * Exception raised when a character is not allowed to be used as a key
 * character on options.
 */
export class CpfFormatterOptionsForbiddenKeyCharacterException extends CpfFormatterException {
  public readonly optionName: string;
  public readonly actualInput: string;
  public readonly forbiddenCharacters: readonly string[];

  public constructor(
    optionName: string,
    actualInput: string,
    forbiddenCharacters: readonly string[],
  ) {
    super(
      `Value "${actualInput}" for CPF formatting option "${optionName}" contains disallowed characters ("${forbiddenCharacters.join('", "')}").`,
    );
    this.optionName = optionName;
    this.actualInput = actualInput;
    this.forbiddenCharacters = forbiddenCharacters;
  }
}

/**
 * Exception raised when the CPF string input (after optional processing) does
 * not have the required length. A valid CPF must contain exactly 11 digits. The
 * error message distinguishes between the original input and the evaluated one
 * (which strips punctuation characters).
 */
export class CpfFormatterInputLengthException extends CpfFormatterException {
  public readonly actualInput: readonly string[] | string;
  public readonly evaluatedInput: string;
  public readonly expectedLength: number;

  public constructor(
    actualInput: readonly string[] | string,
    evaluatedInput: string,
    expectedLength: number,
  ) {
    const fmtActualInput =
      typeof actualInput === 'string' ? `"${actualInput}"` : JSON.stringify(actualInput);
    const fmtEvaluatedInput =
      actualInput === evaluatedInput
        ? `${evaluatedInput.length}`
        : `${evaluatedInput.length} in "${evaluatedInput}"`;

    super(
      `CPF input ${fmtActualInput} does not contain ${expectedLength} digits. Got ${fmtEvaluatedInput}.`,
    );
    this.actualInput = actualInput;
    this.evaluatedInput = evaluatedInput;
    this.expectedLength = expectedLength;
  }
}

/**
 * Base error class for all `cpf-gen` type-related errors.
 *
 * This abstract class extends `CpfUtilsTypeError` and serves as the base for
 * all type validation errors in the CPF generator. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CpfGeneratorTypeError extends CpfUtilsTypeError {}

/**
 * Error raised when a specific option in the generator configuration has an
 * invalid type. The error message includes the option name, the actual input
 * type and the expected type.
 */
export class CpfGeneratorOptionsTypeError extends CpfGeneratorTypeError {
  public readonly optionName: string;

  public constructor(optionName: string, actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CPF generator option "${optionName}" must be of type ${expectedType}. Got ${actualInputType}.`,
    );
    this.optionName = optionName;
  }
}

/**
 * Base exception for all `cpf-gen` rules-related errors.
 *
 * This abstract class extends `CpfUtilsException` and serves as the base for
 * all non-type-related errors in `cpf-gen`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CpfGeneratorException extends CpfUtilsException {}

/**
 * Exception raised when the CPF option `prefix` is invalid. This is a business
 * logic exception and it is highly recommended that users of the library catch
 * it and handle it appropriately.
 */
export class CpfGeneratorOptionPrefixInvalidException extends CpfGeneratorException {
  public readonly actualInput: string;
  public readonly reason: string;

  public constructor(actualInput: string, reason: string) {
    super(`CPF generator option "prefix" with value "${actualInput}" is invalid. ${reason}`);
    this.actualInput = actualInput;
    this.reason = reason;
  }
}

/**
 * Base error class for all `cpf-val` type-related errors.
 *
 * This abstract class extends `CpfUtilsTypeError` and serves as the base for
 * all type validation errors in the CPF validator. Prototype chain setup
 * (`Object.setPrototypeOf`) and automatic `name` assignment are inherited from
 * `BrUtilsTypeError`.
 */
export abstract class CpfValidatorTypeError extends CpfUtilsTypeError {}

/**
 * Error raised when the input provided to the CPF validator is not of the
 * expected type (a string or an array of strings). The error message includes
 * both the actual input type and the expected type.
 */
export class CpfValidatorInputTypeError extends CpfValidatorTypeError {
  public constructor(actualInput: unknown, expectedType: string) {
    const actualInputType = describeType(actualInput);

    super(
      actualInput,
      actualInputType,
      expectedType,
      `CPF input must be of type ${expectedType}. Got ${actualInputType}.`,
    );
  }
}

/**
 * Base exception for all `cpf-val` rules-related errors.
 *
 * This abstract class extends `CpfUtilsException` and serves as the base for
 * all non-type-related errors in `cpf-val`. It is suitable for validation
 * errors, range errors, and other business logic exceptions that are not
 * strictly type-related. Prototype chain setup (`Object.setPrototypeOf`) and
 * automatic `name` assignment are inherited from `BrUtilsException`.
 */
export abstract class CpfValidatorException extends CpfUtilsException {}
