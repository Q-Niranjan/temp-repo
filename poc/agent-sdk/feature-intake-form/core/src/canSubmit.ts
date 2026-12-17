/**
 * Demo-only gate before calling submit.
 * Real apps also run form validateSection via FormHandle.
 */
export function canSubmitDraft(data: Record<string, unknown>): {
  ok: boolean;
  reason?: string;
} {
  if (!data || Object.keys(data).length === 0) {
    return { ok: false, reason: 'Form has no data' };
  }
  return { ok: true };
}
