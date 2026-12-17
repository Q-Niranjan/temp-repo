import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useOptionalHttpRequest, useCan } from '@agent-sdk/base-native';
import {
  beginNewIntakeDraft,
  createIntakeApi,
  DEMO_FORM_ID,
  openSubmittedIntakeDraft,
  type IntakeSubmissionRow,
} from '@intake-core';
import { IntakeFormScreen } from './IntakeFormScreen';

type ScreenMode = 'menu' | 'form' | 'list';
type InitialAction = 'new' | 'view' | '';

export interface IntakeFeatureScreenProps {
  /** Deep link from shell routes, e.g. `?action=new`. */
  initialAction?: InitialAction;
  onInitialActionConsumed?: () => void;
}

export function IntakeFeatureScreen({
  initialAction = '',
  onInitialActionConsumed,
}: IntakeFeatureScreenProps) {
  const request = useOptionalHttpRequest();
  const canWrite = useCan('intake:write');
  const api = useMemo(
    () => (request ? createIntakeApi(request) : null),
    [request]
  );

  const [mode, setMode] = useState<ScreenMode>('menu');
  const [draftId, setDraftId] = useState<string | null>(null);
  const [rows, setRows] = useState<IntakeSubmissionRow[]>([]);
  const [loading, setLoading] = useState(false);

  const startNew = useCallback(() => {
    if (!canWrite) {
      Alert.alert('Forbidden', 'You do not have intake:write');
      return;
    }
    setDraftId(beginNewIntakeDraft());
    setMode('form');
  }, [canWrite]);

  const openList = useCallback(async () => {
    if (!api) return;
    setLoading(true);
    try {
      const next = await api.listSubmissions();
      setRows(next);
      setMode('list');
    } catch (err) {
      Alert.alert(
        'Error',
        err instanceof Error ? err.message : 'Could not load submissions'
      );
    } finally {
      setLoading(false);
    }
  }, [api]);

  const openRow = useCallback((row: IntakeSubmissionRow) => {
    let data: Record<string, unknown> = {};
    try {
      const parsed = JSON.parse(row.data_json) as unknown;
      if (parsed && typeof parsed === 'object') {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      data = {};
    }
    setDraftId(
      openSubmittedIntakeDraft({
        id: row.draft_id,
        formId: row.form_id,
        data,
        updatedAt: row.submitted_at,
      })
    );
    setMode('form');
  }, []);

  useEffect(() => {
    if (initialAction !== 'new' && initialAction !== 'view') return;
    if (initialAction === 'new') startNew();
    if (initialAction === 'view') void openList();
    onInitialActionConsumed?.();
  }, [initialAction, onInitialActionConsumed, openList, startNew]);

  if (!request) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>Intake requires BaseProvider</Text>
      </View>
    );
  }

  if (mode === 'form' && draftId) {
    return (
      <View style={styles.root}>
        <Pressable style={styles.back} onPress={() => setMode('menu')} hitSlop={8}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <View style={styles.form}>
          <IntakeFormScreen
            key={draftId}
            formId={DEMO_FORM_ID}
            draftId={draftId}
            onSubmitted={(id) =>
              Alert.alert('Submitted', `Draft ${id} saved`)
            }
            onError={(message) => Alert.alert('Error', message)}
          />
        </View>
      </View>
    );
  }

  if (mode === 'list') {
    return (
      <View style={styles.root}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Old intake</Text>
          <Pressable onPress={() => setMode('menu')} hitSlop={12}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        </View>
        {rows.length === 0 ? (
          <Text style={styles.empty}>No submissions stored yet.</Text>
        ) : (
          <FlatList
            data={rows}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <Pressable style={styles.card} onPress={() => openRow(item)}>
                <Text style={styles.cardTitle}>{submissionTitle(item)}</Text>
                <Text style={styles.cardMeta}>
                  #{item.id} · {item.submitted_at}
                </Text>
              </Pressable>
            )}
          />
        )}
      </View>
    );
  }

  return (
    <View style={styles.menu}>
      <Text style={styles.menuTitle}>Intake</Text>
      <Text style={styles.menuSubtitle}>
        Start a blank form, or open one you already submitted.
      </Text>
      <Pressable style={styles.primaryButton} onPress={startNew}>
        <Text style={styles.primaryLabel}>Create new intake</Text>
      </Pressable>
      <Pressable
        style={styles.secondaryButton}
        onPress={openList}
        disabled={loading}
      >
        <Text style={styles.secondaryLabel}>
          {loading ? 'Loading…' : 'View old intake'}
        </Text>
      </Pressable>
    </View>
  );
}

function submissionTitle(row: IntakeSubmissionRow) {
  try {
    const data = JSON.parse(row.data_json) as {
      person?: { full_name?: string };
    };
    const name = data.person?.full_name?.trim();
    if (name) return name;
  } catch {
    // fall through
  }
  return `Intake #${row.id}`;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  form: { flex: 1 },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  menu: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'center',
  },
  menuTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 8,
  },
  menuSubtitle: {
    fontSize: 15,
    color: '#475467',
    lineHeight: 22,
    marginBottom: 28,
  },
  primaryButton: {
    backgroundColor: '#175CD3',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#000000',
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryLabel: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 15,
  },
  back: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#175CD3',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#D0D5DD',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
  },
  empty: {
    padding: 24,
    color: '#667085',
    fontSize: 15,
  },
  list: {
    padding: 16,
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#101828',
    marginBottom: 4,
  },
  cardMeta: {
    fontSize: 12,
    color: '#667085',
  },
  error: { color: '#D92D20', textAlign: 'center' },
});