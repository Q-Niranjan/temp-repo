import { describe, expect, it } from 'vitest';
import { canSubmitDraft } from './canSubmit';

describe('canSubmitDraft', () => {
  it('rejects empty data', () => {
    expect(canSubmitDraft({})).toEqual({
      ok: false,
      reason: 'Form has no data',
    });
  });

  it('accepts non-empty data', () => {
    expect(canSubmitDraft({ full_name: 'Ada' })).toEqual({ ok: true });
  });
});
