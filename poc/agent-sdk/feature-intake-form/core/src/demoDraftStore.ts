import type { IntakeDraft, IntakeSubmitResult } from './types';
import { DEMO_FORM_ID } from './demoSchema';

function emptyDraftData(): Record<string, unknown> {
  return {
    person: { full_name: '', is_member: false },
    contact: {},
    household: {},
    livelihood: {},
    declaration: { info_accurate: false },
  };
}

let draft: IntakeDraft = {
  id: 'draft-demo-1',
  formId: DEMO_FORM_ID,
  status: 'draft',
  data: emptyDraftData(),
  updatedAt: new Date().toISOString(),
};

export function beginNewIntakeDraft(): string {
  const id = `draft-${Date.now()}`;
  draft = {
    id,
    formId: DEMO_FORM_ID,
    status: 'draft',
    data: emptyDraftData(),
    updatedAt: new Date().toISOString(),
  };
  return id;
}

export function openSubmittedIntakeDraft(input: {
  id: string;
  formId: string;
  data: Record<string, unknown>;
  updatedAt: string;
}): string {
  draft = {
    id: input.id,
    formId: input.formId || DEMO_FORM_ID,
    status: 'submitted',
    data: input.data,
    updatedAt: input.updatedAt,
  };
  return draft.id;
}

export async function getIntakeDraft(_draftId: string): Promise<IntakeDraft> {
  await delay(80);
  return { ...draft, data: { ...draft.data } };
}

export async function saveIntakeDraft(
  draftId: string,
  data: Record<string, unknown>
): Promise<IntakeDraft> {
  await delay(80);
  draft = {
    ...draft,
    id: draftId || draft.id,
    data,
    updatedAt: new Date().toISOString(),
  };
  return { ...draft, data: { ...draft.data } };
}

export async function submitIntakeDraft(
  draftId: string,
  data: Record<string, unknown>
): Promise<IntakeSubmitResult> {
  await delay(80);
  const submittedAt = new Date().toISOString();
  draft = {
    ...draft,
    id: draftId || draft.id,
    data,
    status: 'submitted',
    updatedAt: submittedAt,
  };
  return {
    id: draft.id,
    status: 'submitted',
    submittedAt,
  };
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}