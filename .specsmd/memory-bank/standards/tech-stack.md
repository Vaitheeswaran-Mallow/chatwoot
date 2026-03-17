# Tech Stack

Defined from project analysis. Update when stack changes.

## Languages

- **Backend**: Ruby 3.4.4
- **Frontend**: JavaScript (ES module), Vue 3 (Composition API, `<script setup>`)

## Backend

- **Framework**: Rails 7.1
- **API**: REST (jbuilder, JSON), Action Cable for WebSockets
- **Background jobs**: Sidekiq
- **ORM**: ActiveRecord, PostgreSQL

## Frontend

- **Framework**: Vue 3
- **Build**: Vite
- **Package manager**: pnpm
- **State**: Component/local state; shared composables
- **Styling**: Tailwind CSS only (no custom CSS, no scoped CSS, no inline styles)

## Database

- **Primary**: PostgreSQL
- **Cache/sessions**: Redis
- **Search**: Project-specific (see codebase for search setup)

## Infrastructure / Runtime

- **Process manager**: Overmind (Procfile.dev)
- **Containers**: Docker (docker-compose.test.yaml present)
- **APM optional**: Datadog, Elastic APM, Scout, New Relic, Sentry, Judoscale (env-driven)

## Testing

- **Ruby**: RSpec, FactoryBot
- **JS/Vue**: Vitest
- **Lint**: RuboCop (Ruby), ESLint (JS/Vue, Airbnb base + Vue 3)

## Project layout

- **OSS**: `app/`, `lib/`, `config/`, `spec/`
- **Enterprise overlay**: `enterprise/` extends/overrides OSS; check both trees for core logic and APIs.
