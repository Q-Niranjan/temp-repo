import { useMemo, type PropsWithChildren } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  BaseProvider,
  createRuntimeConfig,
  isFeatureEnabled,
} from '@agent-sdk/base-native';
import { createIntakeDemoHttpRequest } from '@agent-sdk/intake-form-native';

const DEMO_PERMISSIONS = ['intake:read', 'intake:write', 'intake:submit'];

export function AppProviders({ children }: PropsWithChildren) {
  const config = useMemo(
    () =>
      createRuntimeConfig({
        apiBaseUrl: 'https://localhost/api',
        registryName: 'Agent POC Registry',
        branding: { primaryColor: '#175CD3' },
        defaultLocale: 'en',
        featureFlags: { intake: true, intakeDemo: true },
      }),
    []
  );

  const request = useMemo(() => {
    if (isFeatureEnabled(config, 'intakeDemo')) {
      return createIntakeDemoHttpRequest();
    }
    return undefined;
  }, [config]);

  return (
    <SafeAreaProvider>
      <BaseProvider
        config={config}
        request={request}
        permissions={DEMO_PERMISSIONS}
        getAccessToken={() => null}
      >
        {children as never}
      </BaseProvider>
    </SafeAreaProvider>
  );
}