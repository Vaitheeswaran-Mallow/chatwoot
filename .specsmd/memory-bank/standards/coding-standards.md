# Coding Standards

Aligned with project guidelines (CLAUDE.md / AGENTS.md). AI-generated code must follow these.

## Formatting and style

- **Ruby**: RuboCop; 150 character max line length. Compact module/class definitions.
- **Vue/JS**: ESLint (Airbnb base + Vue 3). Composition API with `<script setup>` only. PascalCase components, camelCase events.

## Naming

- **Files**: snake_case (Ruby), PascalCase for Vue components.
- **Models/controllers**: Rails conventions. Clear, descriptive names.
- **Type safety**: PropTypes in Vue; strong params in Rails.

## Styling (frontend)

- **Tailwind only**: No custom CSS, no scoped CSS, no inline styles. Use `tailwind.config.js` for colors.

## i18n and copy

- No bare strings in templates. Backend i18n → `en.yml`; frontend i18n → `en.json`. Other languages are community-maintained.

## Error handling and architecture

- **Exceptions**: Use custom exceptions under `lib/custom_exceptions/`.
- **Models**: Validate presence/uniqueness; add proper indexes.
- **MVP**: Least code change, happy path first. No unnecessary defensive code. Prefer minimal, readable code.

## Testing

- **Specs**: Avoid writing specs unless explicitly asked. When writing: use FactoryBot; prefer `with_modified_env` over stubbing ENV; in parallel/reload environments compare `error.class.name` for raised errors.
- **Commands**: `bundle exec rspec`, `pnpm test` / `pnpm test:watch`.

## Enterprise and branding

- When changing core logic or public APIs, search both `app/` and `enterprise/`. Prefer extension points (e.g. `prepend_mod_with`) over editing OSS for EE-only behavior.
- For user-facing strings that say "Chatwoot", use `replaceInstallationName` from `shared/composables/useBranding` where appropriate.

## Commits and PRs

- Conventional Commits: `type(scope): subject`. No references to Claude in commit messages.
- PR: Short user-facing summary; Closes (issues); How to test (or How to reproduce); optional What changed. No "How this was tested" section.
