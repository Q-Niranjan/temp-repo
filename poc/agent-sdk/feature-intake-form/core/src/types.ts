import type { HttpRequest } from '@agent-sdk/base-native';

/**
 * Minimal UI schema shape (same keys as form/core / ui-widgets).
 */
export interface IntakeUISchema {
  sections: Array<{
    'section-id': string;
    'section-title'?: string;
    panels: unknown[];
    [key: string]: unknown;
  }>;
}

export type IntakeStatus = 'draft' | 'submitted' | 'rejected';

export interface IntakeDraft {
  id: string;
  formId: string;
  status: IntakeStatus;
  /** Form field values keyed by widget-id / data-path (matches form store). */
  data: Record<string, unknown>;
  updatedAt: string;
}

export interface IntakeSubmitResult {
  id: string;
  status: 'submitted';
  submittedAt: string;
}

export interface IntakeSubmissionRow {
  id: number;
  draft_id: string;
  form_id: string;
  data_json: string;
  submitted_at: string;
}

/** Re-export of base `HttpRequest` — provided by `@agent-sdk/base-native`. */
export type IntakeRequest = HttpRequest;
