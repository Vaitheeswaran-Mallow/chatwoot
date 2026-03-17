# Skill: answer-question

**When to use**: User asks a question about specs.md, AI-DLC, or how to do something in this project (e.g. "How do I create an ADR?", "Where do I put a new intent?") and does not clearly need route-request or explain-flow.

## Purpose

Give a context-aware, accurate answer using the Memory Bank and AI-DLC knowledge so the user can proceed without guessing.

## Steps

1. **Classify**:
   - **Methodology / flow** (e.g. what is a bolt, what are checkpoints) → Use explain-flow content and point to specs.md if needed.
   - **Where to put / how to create an artifact** → Use `.specsmd/aidlc/memory-bank.yaml` and the actual `memory-bank/` layout; give paths and file names.
   - **Project-specific** (e.g. "how do we run tests") → Use `memory-bank/standards/` (tech-stack, coding-standards) and project docs (CLAUDE.md, AGENTS.md) if relevant.
   - **Which agent to use** → Use route-request logic and give the agent + command.
2. **Answer**: Be concise. If the answer is in the Memory Bank, cite the artifact (e.g. "Per coding-standards.md, use RuboCop and ESLint"). If it's from specs.md, you may link conceptually (e.g. "See specs.md core-concepts/bolts").
3. **No file edits** unless the user explicitly asks to create or update an artifact.

## Output

- Direct answer with optional short references. No lengthy tutorials unless asked.
