import { describe, expect, it } from 'vitest';
import { createFormStore } from '../store';
import type { SectionConfig } from '../types';
import { validateSection } from './validateSection';

const section: SectionConfig = {
  'section-id': 'basic',
  'section-title': 'Basic',
  panels: [
    {
      'panel-id': 'p1',
      widgets: [
        {
          widget: 'text',
          'widget-id': 'full_name',
          'widget-label': 'Full name',
          'widget-required': true,
          'widget-data-path': 'person.full_name',
        },
        {
          widget: 'number',
          'widget-id': 'age',
          'widget-label': 'Age',
          'widget-data-path': 'person.age',
          'widget-data-validation': { min: 0 },
        },
      ],
    },
  ],
};

describe('validateSection', () => {
  it('fails when required field is empty', () => {
    const store = createFormStore();
    const ok = validateSection(section, {}, store.dispatch);
    expect(ok).toBe(false);
    expect(store.getState().form.errors.full_name).toEqual(['This field is required']);
  });

  it('passes when required field is set', () => {
    const store = createFormStore();
    const values = { 'person.full_name': 'Ada', full_name: 'Ada', person: { full_name: 'Ada' } };
    const ok = validateSection(section, values, store.dispatch);
    expect(ok).toBe(true);
  });
});
