import { describe, expect, it } from 'vitest';
import { validateWidget } from './validation';

describe('validateWidget', () => {
  it('requires non-empty values', () => {
    expect(validateWidget('', undefined, true)).toEqual(['This field is required']);
  });

  it('validates email type', () => {
    expect(
      validateWidget('not-an-email', { validationType: 'email' }, false)
    ).toEqual(['Invalid email address']);
    expect(validateWidget('a@b.com', { validationType: 'email' }, false)).toEqual([]);
  });

  it('validates number min/max', () => {
    expect(validateWidget(2, { min: 5 }, false)).toEqual(['Minimum value is 5']);
    expect(validateWidget(10, { min: 5, max: 20 }, false)).toEqual([]);
  });
});
