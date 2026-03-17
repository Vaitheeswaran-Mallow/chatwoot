# System Architecture

High-level view derived from the Chatwoot codebase.

## Application type

- **Multi-tenant SaaS**: Accounts; agents (users), inboxes, conversations, contacts.
- **Channels**: Inbox types (e.g. website widget, email, API, social) with channel-specific adapters.
- **Real-time**: Action Cable for live updates in the dashboard.
- **Widget**: Embedded chat widget (public SDK and widget endpoints).

## Layers

- **Controllers**: REST and widget endpoints; thin, delegate to services.
- **Models**: ActiveRecord; business rules and validations.
- **Services / jobs**: `app/services/`, `app/jobs/`, `app/workers/` for complex or async work.
- **Policies**: `app/policies/` for authorization.
- **Frontend**: Vue 3 app (dashboard); widget is separate build (Vite, size limits on widget bundles).

## Enterprise overlay

- **Location**: `enterprise/` at repo root.
- **Loading**: Rails eager_load and view paths include `enterprise/app/**` and `enterprise/app/views`.
- **Extension**: Prefer `prepend_mod_with` / `include_mod_with` and extension points over forking OSS. Keep request/response contracts stable; mirror renames in `enterprise/`.

## APIs and security

- **Dashboard API**: Authenticated; account/agent context.
- **Widget API**: Public-facing; inbox/widget scoped; CORS and CSP configured (see `config/initializers/cors.rb`, `content_security_policy.rb`).
- **Strong params**: Used in all controllers; no mass assignment without permit.

## Key directories

- `app/controllers/`, `app/models/`, `app/views/`
- `app/javascript/dashboard/` (Vue app), `app/javascript/widget/`, `public/packs/js/sdk.js`
- `config/routes.rb` (dashboard, widget, API, webhooks)
- `enterprise/` for EE overrides and extensions
