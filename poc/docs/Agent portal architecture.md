# Agent portal architecture

A native shell (`agent-app`) hosts publishable SDKs (`agent-sdk`): shared logic lives in `core/`, UI in `native/`. The shell owns the app, feature packages never call each other, and each feature core depends only on base core and form core.

## At a glance

```mermaid
flowchart TB
  subgraph shell [agent-app]
    Routes[routes and layout]
    Host[Providers: config auth permissions request]
  end

  subgraph base [base SDK]
    BC[base/core]
    BN[base/native]
  end

  subgraph features [feature SDKs]
    FC[feature core]
    FN[feature native]
  end

  subgraph formSdk [form SDK]
    FormC[form/core]
    FormN[form/native]
  end

  Backend[Portal backend]

  Routes --> FN
  Host --> BN
  BN --> BC
  FN --> BN
  FN --> FC
  FC --> BC
  FC --> FormC
  FN --> FormN
  FormN --> FormC
  BC -->|HTTP| Backend
```

## Responsibilities

Base owns shared behavior. The host owns the app and passes in the values base cannot know.

| Layer | Owns |
| --- | --- |
| Host | Routes and tabs, provider wiring, and the inputs base cannot know (token storage, granted permission codes, config values) |
| Base | Auth, permissions, HTTP, i18n, runtime config (notifications UI later) |
| Feature SDK | Feature APIs and the full UI for that feature |
| Form SDK | UI JSON in, section changes out |

Package names: `@agent-sdk/base-core`, `@agent-sdk/base-native`, and `@agent-sdk/<feature>-core` / `@agent-sdk/<feature>-native`. In production the host adds no `src/api/<feature>`; it points `apiBaseUrl` at the portal API.

## Packages

Each package is `core/` + `native/`. The POC uses base, form, and intake-form. The rest may be added later.

| Now | Later |
| --- | --- |
| base, form, intake-form | home, register, register-export, register-documents, change-request, approval, messages, activity, verifiable-credentials, configuration |

Folder layout:

```
base/
  core/src/  auth, permissions, i18n, config, notifications, documents
  native/
form/
  core/
  native/
feature-<name>/
  core/
  native/
```

## Rules

### Dependency rules

```
agent-app → @agent-sdk/base-native, @agent-sdk/<feature>-native
feature native → feature core → base/core [→ form/core]
form native → form/core
```

- A feature does not import another feature. The shell composes those screens.
- `core` does not import Expo Router or React Navigation.
- All packages peer on one base `core` version. `react-native` is a peer of `native` only.

### What the shell keeps and what moves out

| Stays in `agent-app` | Moves into the SDKs |
| --- | --- |
| `src/app` routes and layouts | Auth, permissions, locale, runtime config, notifications, documents → base `core` |
| Provider wiring: config, permissions list, `getAccessToken`, locale, router, images | Header, language switch, top bar, toast, forbidden → base `native` |
| Fonts, splash, OS services (push, deep links) | Each feature folder → that feature's `core` and `native` |
| Thin route re-exports of feature screens | Form UI → form `core` and form `native` |

Feature REST clients and feature screens stay out of the shell, except thin route re-exports.

### How base is split

| In base | base/core | base/native | Host passes in |
| --- | --- | --- | --- |
| Config / flags | `createRuntimeConfig` | via context | `apiBaseUrl`, flags, branding |
| HTTP | `createHttpRequest` | `useHttpRequest` | optional `request` override |
| Auth | `resolveAuthSession` | `useAuth` | `getAccessToken` from secure storage |
| Permissions | `canAccess` | `useCan` | granted codes, once |
| i18n | `t`, `resolveLocale` | `useT`, `useLocale` | `defaultLocale` on the config |

## Build guide

### Start the shell

```bash
npx create-expo-app my-portal
npm install @agent-sdk/base-core @agent-sdk/base-native
```

### Add a feature

1. Scaffold `feature-<name>/core` and `native/`.
2. **Core:** `create<Feature>Api(request)`, types, validation. Depends on base `core`, and form `core` when the feature renders a form.
3. **Native:** feature root screen and detail screens. Use `useHttpRequest` and `useCan`.
4. **Host:** install the package, add one route, `featureFlags.<name>`, and the permissions for that feature.
5. Do not add `src/api/<feature>`.

### POC: intake form

One POC builds base, form and intake-form, and runs them in the Expo shell.

```
poc/
  agent-app/                 # Expo shell: providers + routes only
    src/app/
    src/providers/
  agent-sdk/
    base/core/ + base/native/
    form/core/ + form/native/
    feature-intake-form/core/ + native/
```

| Route | SDK export |
| --- | --- |
| `(tabs)/index` | Shell home links only |
| `(tabs)/intake` | `IntakeFeatureScreen` |

`featureFlags.intakeDemo` turns on offline mocks inside the intake SDK. Demo HTTP is `createIntakeDemoHttpRequest()` from `@agent-sdk/intake-form-native`. With the flag off, base `core` calls the portal API.
