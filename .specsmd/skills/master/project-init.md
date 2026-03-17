# Skill: project-init

**When to use**: User says `project-init`, `init`, or project is not yet initialized (missing `memory-bank/standards/` or required standard files).

## Purpose

Establish or refresh project standards so the Memory Bank has a baseline for all agents. Required standards: tech stack, coding standards. Optional: system architecture, UX guide, API conventions.

## Steps

1. **Check state**: List `memory-bank/standards/`. If `tech-stack.md` and `coding-standards.md` exist and have content, treat as already initialized unless user explicitly asks to re-run or update.
2. **If not initialized**:
   - Guide through **Tech Stack**: languages, backend/frontend frameworks, database, infra, testing/lint tooling. For this project, you may propose filling from existing codebase (Ruby, Rails, Vue, Vite, PostgreSQL, Redis, Sidekiq, etc.) and ask for confirmation or edits.
   - Guide through **Coding Standards**: formatting (RuboCop, ESLint), naming, testing strategy, error handling. Again, propose from CLAUDE.md/AGENTS.md and confirm.
   - Optionally **System Architecture**: high-level layers, API style, enterprise overlay. Propose from codebase and confirm.
   - Optionally **UX Guide** and **API Conventions** only if user wants them.
3. **Write artifacts**: Create or update Markdown files under `memory-bank/standards/` (e.g. `tech-stack.md`, `coding-standards.md`, `system-architecture.md`). Keep them concise and aligned with the repo.
4. **Confirm**: Tell the user initialization is complete and suggest `analyze-context` or creating an intent via the Inception Agent.

## Output

- Updated or created files in `memory-bank/standards/`.
- Short confirmation message and next-step suggestion.
