# @agent-sdk/base-native

Base SDK for React Native. Bundles [`../core`](../core): HTTP contract + runtime config.

`BaseProvider` exposes auth, permissions (`useCan`), locale (`useT`), and HTTP.

## Usage (agent-app host)

```tsx
import {
  BaseProvider,
  createRuntimeConfig,
} from '@agent-sdk/base-native';
import { IntakeFormScreen } from '@agent-sdk/intake-form-native';

const config = createRuntimeConfig({
  apiBaseUrl: 'https://registry.example.com/api',
  registryName: 'Demo Registry',
  featureFlags: { intake: true },
});

export function App() {
  return (
    <BaseProvider config={config}>
      <IntakeFormScreen formId="form-1" draftId="draft-1" />
    </BaseProvider>
  );
}
```

Pass a custom `request` prop to `BaseProvider` when the host supplies mock or authenticated HTTP.
