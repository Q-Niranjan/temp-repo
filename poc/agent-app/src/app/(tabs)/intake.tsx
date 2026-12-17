import { IntakeFeatureScreen } from '@agent-sdk/intake-form-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function IntakeTabScreen() {
  const router = useRouter();
  const { action } = useLocalSearchParams<{ action?: string }>();

  return (
    <IntakeFeatureScreen
      initialAction={action === 'new' || action === 'view' ? action : ''}
      onInitialActionConsumed={() => router.setParams({ action: '' })}
    />
  );
}