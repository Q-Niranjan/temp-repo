import type {
  IntakeDraft,
  IntakeRequest,
  IntakeSubmissionRow,
  IntakeSubmitResult,
  IntakeUISchema,
} from './types';

export interface IntakeApi {
  getSchema(formId: string): Promise<IntakeUISchema>;
  getDraft(draftId: string): Promise<IntakeDraft>;
  saveDraft(
    draftId: string,
    data: Record<string, unknown>
  ): Promise<IntakeDraft>;
  submit(draftId: string, data: Record<string, unknown>): Promise<IntakeSubmitResult>;
  listSubmissions(): Promise<IntakeSubmissionRow[]>;
}

/**
 * Thin API facade. Paths are placeholders for the POC demo.
 */
export function createIntakeApi(request: IntakeRequest): IntakeApi {
  return {
    getSchema: (formId) => request('GET', `/intake-forms/${formId}/schema`),
    getDraft: (draftId) => request('GET', `/intake-drafts/${draftId}`),
    saveDraft: (draftId, data) =>
      request('PUT', `/intake-drafts/${draftId}`, { data }),
    submit: (draftId, data) =>
      request('POST', `/intake-drafts/${draftId}/submit`, { data }),
    listSubmissions: () => request('GET', '/intake-submissions'),
  };
}
