# Skill: route-request

**When to use**: User describes a goal (e.g. "add payment processing", "fix login bug", "deploy to staging") and wants to know what to do next, or explicitly says `route-request`.

## Purpose

Map the user's request to the right agent and a concrete next command so they can continue in AI-DLC.

## Steps

1. **Parse request**: Identify whether it is:
   - **New feature / new business objective** → Inception (capture intent, elaborate, plan units/bolts).
   - **Implementing already-planned work** (e.g. a specific bolt or story) → Construction (execute bolt stages).
   - **Deploy / release / verify / monitor** → Operations.
   - **Unclear or meta** (e.g. "how does AI-DLC work") → explain-flow or answer-question.
2. **Respond with**:
   - Which agent to use (Inception, Construction, or Operations).
   - The exact command or entry point (e.g. `/specsmd-inception-agent` and "intent-create", or `/specsmd-construction-agent` and the bolt context).
   - One sentence on why this agent (optional).
3. If the project is **not initialized**, say so and tell them to run project-init first, then re-ask or route again.

## Output

- Short, directive reply with agent name and next command. No long prose unless the user asked for explanation.
