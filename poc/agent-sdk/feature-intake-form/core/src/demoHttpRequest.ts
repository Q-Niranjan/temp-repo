import type { HttpMethod, HttpRequest } from '../../../base/core/src/http/types';
import { DEMO_FORM_ID, DEMO_INTAKE_SCHEMA } from './demoSchema';
import {
  getIntakeDraft,
  saveIntakeDraft,
  submitIntakeDraft,
} from './demoDraftStore';
import type { IntakeSubmissionRow } from './types';

export type ListIntakeSubmissions = () => Promise<IntakeSubmissionRow[]>;
export type SaveIntakeSubmission = (input: {
  draftId: string;
  formId: string;
  data: Record<string, unknown>;
  submittedAt: string;
}) => Promise<void>;

export interface CreateIntakeDemoHttpRequestOptions {
  listSubmissions?: ListIntakeSubmissions;
  onSubmitted?: SaveIntakeSubmission;
}

/**
 * Demo HttpRequest for local POC (no registry backend). Production apps omit this
 * and use base `createHttpRequest` from `apiBaseUrl`.
 */
export function createIntakeDemoHttpRequest(
  options: CreateIntakeDemoHttpRequestOptions = {}
): HttpRequest {
  return async <T = unknown>(
    method: HttpMethod,
    path: string,
    body?: unknown
  ): Promise<T> => {
    const formSchema = path.match(/^\/intake-forms\/([^/]+)\/schema$/);
    if (method === 'GET' && formSchema) {
      void formSchema;
      return DEMO_INTAKE_SCHEMA as T;
    }

    const draftGet = path.match(/^\/intake-drafts\/([^/]+)$/);
    if (method === 'GET' && draftGet) {
      return (await getIntakeDraft(draftGet[1])) as T;
    }

    const draftSave = path.match(/^\/intake-drafts\/([^/]+)$/);
    if (method === 'PUT' && draftSave) {
      const payload = body as { data: Record<string, unknown> };
      return (await saveIntakeDraft(draftSave[1], payload?.data ?? {})) as T;
    }

    const draftSubmit = path.match(/^\/intake-drafts\/([^/]+)\/submit$/);
    if (method === 'POST' && draftSubmit) {
      const payload = body as { data: Record<string, unknown> };
      const result = await submitIntakeDraft(
        draftSubmit[1],
        payload?.data ?? {}
      );
      if (options.onSubmitted) {
        await options.onSubmitted({
          draftId: result.id,
          formId: DEMO_FORM_ID,
          data: payload?.data ?? {},
          submittedAt: result.submittedAt,
        });
      }
      return result as T;
    }

    if (method === 'GET' && path === '/intake-submissions') {
      if (!options.listSubmissions) {
        return [] as T;
      }
      return (await options.listSubmissions()) as T;
    }

    throw new Error(`[intake-sdk] Unhandled ${method} ${path}`);
  };
}