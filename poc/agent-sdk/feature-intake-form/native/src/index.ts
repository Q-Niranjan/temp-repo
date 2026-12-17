export { createIntakeApi, canSubmitDraft, DEMO_FORM_ID, DEMO_INTAKE_SCHEMA } from '@intake-core';

export type {
  IntakeUISchema,
  IntakeStatus,
  IntakeDraft,
  IntakeSubmitResult,
  IntakeSubmissionRow,
  IntakeRequest,
  IntakeApi,
  CreateIntakeDemoHttpRequestOptions,
} from '@intake-core';

export { createIntakeDemoHttpRequest } from './demo/createIntakeDemoHttpRequest.native';
export { IntakeFormScreen } from './IntakeFormScreen';
export type { IntakeFormScreenProps } from './IntakeFormScreen';
export { IntakeFeatureScreen } from './IntakeFeatureScreen';
export type { IntakeFeatureScreenProps } from './IntakeFeatureScreen';
