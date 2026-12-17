# Agent App

Expo host for agent-sdk POC.

## Layers

- **Host** — config, auth wiring, routes (`src/app`, `src/providers`)
- **Base** — `@agent-sdk/base-native` (auth, permissions, HTTP, i18n)
- **Features** — e.g. `@agent-sdk/intake-form-native` (APIs + `IntakeFeatureScreen`)

No feature APIs under `src/api/` in production. POC uses `featureFlags.intakeDemo` to wire SDK mock HTTP.

## Run

```bash
cd poc/agent-app
npm start
```

If Metro fails with `ENOSPC`, raise inotify limits or run `npm run start:nowatch`.