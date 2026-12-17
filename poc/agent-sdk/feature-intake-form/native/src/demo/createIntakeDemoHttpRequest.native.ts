import {
  createIntakeDemoHttpRequest as createCoreDemoRequest,
  type CreateIntakeDemoHttpRequestOptions,
} from '@intake-core';
import {
  listIntakeSubmissionsLocal,
  saveIntakeSubmissionLocal,
} from './intakeLocalStore';

/**
 * POC demo HTTP with optional SQLite persistence on mobile.
 * Host wires this only when `featureFlags.intakeDemo` is true.
 */
export function createIntakeDemoHttpRequest(
  overrides: CreateIntakeDemoHttpRequestOptions = {}
) {
  return createCoreDemoRequest({
    ...overrides,
    listSubmissions:
      overrides.listSubmissions ?? listIntakeSubmissionsLocal,
    onSubmitted: async (input) => {
      try {
        await saveIntakeSubmissionLocal(input);
      } catch {
        // Web / no SQLite — submission still succeeds in-memory.
      }
      await overrides.onSubmitted?.(input);
    },
  });
}