import { describe, expect, it } from 'vitest';
import {
  getValueByPath,
  setValueByPath,
  getWidgetValue,
  setWidgetValue,
} from './pathUtils';

describe('pathUtils', () => {
  it('gets nested values by path', () => {
    expect(getValueByPath({ person: { name: 'Ada' } }, 'person.name')).toBe('Ada');
  });

  it('sets nested values immutably', () => {
    const src = { person: { name: 'Ada' } };
    const next = setValueByPath(src, 'person.name', 'Grace');
    expect(next.person.name).toBe('Grace');
    expect(src.person.name).toBe('Ada');
  });

  it('reads and writes widget values via data path', () => {
    const values = setWidgetValue({}, 'person.age', 'age', 42);
    expect(getWidgetValue(values, 'person.age', 'age')).toBe(42);
    expect(values.age).toBe(42);
  });
});
