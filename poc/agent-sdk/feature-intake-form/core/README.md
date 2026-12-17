# feature-intake-form/core

Shared intake-form **logic only** — not a publishable package.

Depends on **base** (`HttpRequest` from `@agent-sdk/base-native` / `base/core`). Types, draft/submit helpers, and `createIntakeApi` live here. `native/` ships this source inside `@agent-sdk/intake-form-native`.

`createIntakeApi`, demo schema/store, and `createIntakeDemoHttpRequest` live here. Host only enables demo via `featureFlags.intakeDemo`.
