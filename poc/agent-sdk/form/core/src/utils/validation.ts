import type { WidgetValidation } from '../types';
import { getValidationPattern } from './validationPatterns';

export const isWidgetValueEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined || value === '') {
    return true;
  }
  if (typeof value === 'object' && !Array.isArray(value) && value !== null && 'value' in value) {
    const inner = (value as { value: unknown }).value;
    return inner === null || inner === undefined || inner === '';
  }
  return false;
};

export const validateWidget = (
  value: any,
  validation: WidgetValidation | undefined,
  required: boolean = false,
  skipRequired: boolean = false
): string[] => {
  const errors: string[] = [];

  if (!validation && !required) {
    return errors;
  }

  const isRequired = !skipRequired && (validation?.required ?? required);
  const isEmpty = isWidgetValueEmpty(value);
  if (isRequired && isEmpty) {
    errors.push('This field is required');
    return errors;
  }

  if (isEmpty) {
    return errors;
  }

  if (!validation) {
    return errors;
  }

  if (typeof value === 'string') {
    let patternToUse: RegExp | null = null;
    let patternMessage: string | undefined;

    if (validation.pattern) {
      patternToUse = new RegExp(validation.pattern);
      patternMessage = validation.patternMessage;
    } else if (validation.validationType) {
      const validationPattern = getValidationPattern(validation.validationType);
      if (validationPattern) {
        patternToUse = validationPattern.pattern;
        patternMessage = validation.patternMessage || validationPattern.message;
      }
    }

    if (patternToUse && !patternToUse.test(value)) {
      errors.push(patternMessage || 'Invalid format');
    }
  }

  if (typeof value === 'string') {
    if (validation.minLength && value.length < validation.minLength) {
      errors.push(`Minimum length is ${validation.minLength}`);
    }
    if (validation.maxLength && value.length > validation.maxLength) {
      errors.push(`Maximum length is ${validation.maxLength}`);
    }
  }

  if (typeof value === 'number') {
    if (validation.min !== undefined && value < validation.min) {
      errors.push(`Minimum value is ${validation.min}`);
    }
    if (validation.max !== undefined && value > validation.max) {
      errors.push(`Maximum value is ${validation.max}`);
    }
  }

  if (validation.zodSchema) {
    try {
      validation.zodSchema.parse(value);
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'issues' in error &&
        Array.isArray((error as { issues: unknown }).issues)
      ) {
        const issues = (error as { issues: Array<{ message?: string }> }).issues;
        errors.push(...issues.map((e) => e.message || 'Validation failed'));
      } else if (error instanceof Error) {
        errors.push(error.message || 'Validation failed');
      } else {
        errors.push('Validation failed');
      }
    }
  }

  return errors;
};
