# Skill: explain-flow

**When to use**: User asks how AI-DLC works, what the Memory Bank is, what intents/units/bolts are, or what checkpoints/phases are (or says `explain-flow`).

## Purpose

Explain the AI-DLC methodology and this project's setup in a clear, concise way so the user can use the flow effectively.

## Topics to cover (as needed)

- **AI-DLC**: AI-Driven Development Lifecycle; AI proposes, human validates. Three phases: Inception → Construction → Operations.
- **Memory Bank**: File-based storage under `.specsmd/memory-bank/`. Contains standards, intents (with units/stories), bolts, and optionally operations. Schema in `.specsmd/aidlc/memory-bank.yaml`. All artifacts are Markdown; agents read and write them.
- **Intents**: High-level business objectives. Each intent has requirements, system context, and optionally units. Units contain stories and bolt plans.
- **Bolts**: Time-boxed execution cycles. Construction Agent runs bolts through stages (e.g. domain model, technical design, implementation, tests). Checkpoints (10–26 per bolt) for human validation.
- **Agents**: Master (orchestrator, routing), Inception (capture, elaborate, plan), Construction (execute bolts), Operations (deploy, verify, monitor).
- **Project-specific**: This repo uses `.specsmd/` at repo root; standards are in `memory-bank/standards/` and were bootstrapped from the existing codebase.

Answer only what was asked; keep answers tight. Point to specs.md docs (e.g. specs.md/aidlc/overview) for deeper reading if useful.

## Output

- Explanatory text only. No file changes.
