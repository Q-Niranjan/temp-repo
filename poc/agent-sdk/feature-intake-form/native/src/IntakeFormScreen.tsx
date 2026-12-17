import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  useOptionalHttpRequest,
  type HttpRequest,
} from '@agent-sdk/base-native';
import {
  FormProvider,
  SectionsContainer,
  type FormHandle,
  type SectionConfig,
} from '@agent-sdk/form-native';
import {
  canSubmitDraft,
  createIntakeApi,
  type IntakeApi,
  type IntakeDraft,
  type IntakeUISchema,
} from '@intake-core';

export interface IntakeFormScreenProps {
  /**
   * HTTP client. Prefer `BaseProvider` + omit this prop
   * (`useOptionalHttpRequest` from `@agent-sdk/base-native`).
   */
  request?: HttpRequest;
  formId: string;
  draftId: string;
  /** Optional preloaded schema; otherwise fetched via API. */
  schema?: IntakeUISchema;
  onSubmitted?: (draftId: string) => void;
  onError?: (message: string) => void;
}

export function IntakeFormScreen({
  request: requestProp,
  formId,
  draftId,
  schema: schemaProp,
  onSubmitted,
  onError,
}: IntakeFormScreenProps) {
  const requestFromBase = useOptionalHttpRequest();
  const request = requestProp ?? requestFromBase;
  if (!request) {
    throw new Error(
      'IntakeFormScreen requires request prop or a parent BaseProvider from @agent-sdk/base-native'
    );
  }
  const api = useMemo<IntakeApi>(() => createIntakeApi(request), [request]);
  const formHandleRef = useRef<FormHandle | null>(null);

  const [schema, setSchema] = useState<IntakeUISchema | null>(schemaProp ?? null);
  const [draft, setDraft] = useState<IntakeDraft | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const [loadedSchema, loadedDraft] = await Promise.all([
          schemaProp
            ? Promise.resolve(schemaProp)
            : api.getSchema(formId),
          api.getDraft(draftId),
        ]);
        if (cancelled) return;
        setSchema(loadedSchema);
        setDraft(loadedDraft);
      } catch (err) {
        const text = err instanceof Error ? err.message : 'Failed to load intake form';
        setMessage(text);
        onError?.(text);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [api, draftId, formId, schemaProp, onError]);

  const sections = (schema?.sections ?? []) as SectionConfig[];

  const handleSaveDraft = useCallback(async () => {
    if (!formHandleRef.current) return;
    setBusy(true);
    setMessage(null);
    try {
      const data = formHandleRef.current.getFormData();
      const saved = await api.saveDraft(draftId, data);
      setDraft(saved);
      setMessage('Draft saved');
    } catch (err) {
      const text = err instanceof Error ? err.message : 'Save failed';
      setMessage(text);
      onError?.(text);
    } finally {
      setBusy(false);
    }
  }, [api, draftId, onError]);

  const handleSubmit = useCallback(async () => {
    if (!formHandleRef.current) return;
    setBusy(true);
    setMessage(null);
    try {
      const valid = await formHandleRef.current.validate();
      if (!valid) {
        setMessage('Please fix validation errors');
        return;
      }
      const data = formHandleRef.current.getFormData();
      const gate = canSubmitDraft(data);
      if (!gate.ok) {
        setMessage(gate.reason || 'Cannot submit');
        return;
      }
      await api.submit(draftId, data);
      setMessage('Submitted');
      onSubmitted?.(draftId);
    } catch (err) {
      const text = err instanceof Error ? err.message : 'Submit failed';
      setMessage(text);
      onError?.(text);
    } finally {
      setBusy(false);
    }
  }, [api, draftId, onError, onSubmitted]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
        <Text style={styles.hint}>Loading intake form…</Text>
      </View>
    );
  }

  if (!schema || !draft) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{message || 'Unable to load form'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Intake form</Text>
      <Text style={styles.meta}>
        {draft.formId} · {draft.status} · {draft.id}
      </Text>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <FormProvider schemaData={draft.data}>
          <SectionsContainer
            sections={sections}
            onFormReady={(handle) => {
              formHandleRef.current = handle;
            }}
          />
        </FormProvider>
      </ScrollView>

      {message ? <Text style={styles.banner}>{message}</Text> : null}

      <View style={styles.actions}>
        <Pressable
          style={[styles.button, styles.secondary]}
          onPress={handleSaveDraft}
          disabled={busy}
        >
          <Text style={styles.secondaryLabel}>Save draft</Text>
        </Pressable>
        <Pressable
          style={[styles.button, styles.primary, busy && styles.disabled]}
          onPress={handleSubmit}
          disabled={busy}
        >
          <Text style={styles.primaryLabel}>{busy ? 'Working…' : 'Submit'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#101828',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  meta: {
    fontSize: 12,
    color: '#667085',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24 },
  banner: {
    marginHorizontal: 16,
    marginBottom: 8,
    fontSize: 13,
    color: '#344054',
  },
  error: { color: '#D92D20', textAlign: 'center' },
  hint: { color: '#667085' },
  actions: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#D0D5DD',
  },
  button: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primary: { backgroundColor: '#175CD3' },
  secondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
  },
  primaryLabel: { color: '#FFFFFF', fontWeight: '600' },
  secondaryLabel: { color: '#344054', fontWeight: '600' },
  disabled: { opacity: 0.6 },
});
