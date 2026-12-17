# base/core

Shared cross-feature **logic only** — not a publishable package.

HTTP contract, runtime config, auth session helpers, `canAccess`, and i18n `t()`.

Host (`agent-app`) injects `getAccessToken`, permissions, and optional `HttpRequest`. This core never imports Expo/Next routers.
