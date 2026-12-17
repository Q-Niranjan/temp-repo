# form/core

Shared form **logic only** — not a publishable package.

Types, Redux store, validation, conditions, data-path helpers, and section validation live here. Platform packages (`form/native`, later `form/web`) import this source via path alias and ship it inside their own package.

- No `package.json` here — consumers never install a separate `@agent-sdk/form-core`.
- Same JSON keys as `registry-platform/ui/ui-widgets` (`section-id`, `widget-data-path`, etc.).
