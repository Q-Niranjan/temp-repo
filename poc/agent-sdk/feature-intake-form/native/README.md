# @agent-sdk/intake-form-native

Thin **demo** intake-form feature SDK for React Native.

**Depends on**
- [`@agent-sdk/base-native`](../../base/native) — HTTP / config (peer)
- [`@agent-sdk/form-native`](../../form/native) — JSON-driven form UI (peer)

## Usage

```tsx
import { BaseProvider, createRuntimeConfig } from '@agent-sdk/base-native';
import { IntakeFormScreen } from '@agent-sdk/intake-form-native';

export function App() {
  return (
    <BaseProvider
      config={createRuntimeConfig({
        apiBaseUrl: 'https://registry.example.com/api',
        registryName: 'Demo',
      })}
      request={hostRequest} // or omit to use createHttpRequest from config
    >
      <IntakeFormScreen formId="form-1" draftId="draft-1" />
    </BaseProvider>
  );
}
```
