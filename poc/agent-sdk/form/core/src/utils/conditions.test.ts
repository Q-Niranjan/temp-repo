import { describe, expect, it } from 'vitest';
import {
  evaluateCondition,
  shouldShowWidget,
  shouldRequireWidget,
} from './conditions';

describe('conditions', () => {
  it('evaluates equals / notEmpty', () => {
    const values = { status: 'active', note: '' };
    expect(
      evaluateCondition({ field: 'status', operator: 'equals', value: 'active' }, values)
    ).toBe(true);
    expect(
      evaluateCondition({ field: 'note', operator: 'notEmpty' }, values)
    ).toBe(false);
  });

  it('applies show/hide rules', () => {
    const values = { hasSpouse: true };
    expect(
      shouldShowWidget(
        {
          action: 'show',
          condition: { field: 'hasSpouse', operator: 'equals', value: true },
        },
        values
      )
    ).toBe(true);
    expect(
      shouldShowWidget(
        {
          action: 'hide',
          condition: { field: 'hasSpouse', operator: 'equals', value: true },
        },
        values
      )
    ).toBe(false);
  });

  it('applies require rules', () => {
    const values = { needsId: true };
    expect(
      shouldRequireWidget(
        {
          action: 'require',
          condition: { field: 'needsId', operator: 'equals', value: true },
        },
        values,
        false
      )
    ).toBe(true);
  });
});
