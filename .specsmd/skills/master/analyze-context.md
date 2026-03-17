# Skill: analyze-context

**When to use**: User says `analyze-context`, or after activation when project is already initialized and user has not given a specific command.

## Purpose

Show current project state so the user (and agents) know where they are in the AI-DLC flow and what to do next.

## Steps

1. **Read Memory Bank**:
   - `.specsmd/aidlc/memory-bank.yaml` (schema).
   - `memory-bank/standards/` — list files and note if any required standard is missing or empty.
   - `memory-bank/intents/` — list intent directories; for each, note presence of `requirements.md`, `system-context.md`, and `units/`.
   - `memory-bank/bolts/` — list bolt IDs and, if any, their stage/status (e.g. from bolt metadata or directory contents).
   - `memory-bank/operations/` — note if present and any notable files.
2. **Synthesize**:
   - **Initialization**: OK if required standards exist and are non-empty; otherwise suggest project-init.
   - **Suggested next actions**: e.g. "Create an intent", "Run next bolt", "Deploy / verify".
   - **Incomplete artifacts**: Intents missing requirements or system-context; bolts missing stages.
   - **Active intents**: Names and brief status (e.g. in_progress, no units yet).
   - **Current bolt**: If a bolt is in progress, state which one and what stage.
3. **Output**: Present in a short, scannable form (bullets or short sections). End with one or two concrete next-step commands (e.g. Inception Agent for new intent, Construction Agent for bolt).

## Output

- Text summary only; no file writes unless the user asks to create or update an artifact.
