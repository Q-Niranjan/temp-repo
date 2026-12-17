# @agent-sdk/form-native

Publishable React Native form package. **Bundles** shared logic from [`../core`](../core) (not a separate npm package) plus RN field UI.

Later, `form/web` can import the same `../core` source the same way.

## Layout

```
form/
  core/src/     # shared engine (no package.json)
  native/       # THIS package — UI + re-exports core APIs
```

## MVP widgets

`text`, `number`, `boolean`, `select`, `date`. Unknown types render `UnsupportedWidget`.

- **Select:** modal list over static/schema options
- **Date:** Gregorian `YYYY-MM-DD` text input (POC)

## Usage (Expo)

```tsx
import {
  FormProvider,
  SectionsContainer,
  registerMvpWidgets,
} from '@agent-sdk/form-native';
import sample from '@agent-sdk/form-native/example/sample-schema.json'; // or local copy

registerMvpWidgets(); // also auto-runs on import

export function FormScreen() {
  return (
    <FormProvider schemaData={{}}>
      <SectionsContainer
        sections={sample.sections}
        onFormReady={(handle) => {
          // await handle.validate(); handle.getFormData();
        }}
      />
    </FormProvider>
  );
}
```

Sample schema: [`example/sample-schema.json`](./example/sample-schema.json).
