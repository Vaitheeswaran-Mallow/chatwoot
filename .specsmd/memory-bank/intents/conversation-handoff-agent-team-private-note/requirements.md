# Intent: Conversation handoff to agent/team with LLM handoff summary

## Summary

When a conversation is assigned to an agent or team (whether it was previously unassigned or already assigned), the system generates a structured handoff summary via an LLM and inserts it as a private note. The note is labeled "AI Generated"; no extra UI is required. Users can also add an optional manual private note when performing handoff.

## Functional requirements

| ID | Requirement |
|----|-------------|
| **FR1** | **Hand off to an agent:** From a conversation, the user can assign it to another agent and optionally add a private note when performing the handoff. |
| **FR2** | **Hand off to a team:** The user can assign the conversation to a team (without a specific assignee) and optionally add a private note. |
| **FR3** | **Private note on handoff:** When performing handoff, the user can provide a manual note (reason, context, next steps). That note is created as a private message (not visible to the contact). |
| **FR4** | **Handoff summary (LLM):** When a conversation is **assigned** to an agent or team (whether currently unassigned or previously assigned), the system auto-generates a structured handoff summary using an LLM and inserts it as a private note. |
| **FR5** | **First assignment and reassignment:** Handoff summary is generated for both **first assignment** (unassigned → agent/team) and **reassignment** (already assigned → same or different agent/team). |
| **FR6** | **Summary structure:** The LLM-generated summary includes: **customer intent**, **sentiment**, **key issues discussed**, and **suggested next steps**. |
| **FR7** | **AI-generated label:** The handoff summary note is clearly labeled as "AI Generated" (e.g. in the note body); no separate handoff UI is required. |
| **FR8** | **UI:** Handoff (assignee/team + optional manual note) is available in the conversation UI; the AI summary appears as a normal private note with the "AI Generated" label. |
| **FR9** | **API:** Handoff (assignee/team + optional private note) can be performed via API; the same LLM summary behavior applies when assignment is performed. |

## Non-functional requirements

| ID | Requirement |
|----|-------------|
| **NFR1** | **Permissions:** Only agents with permission to assign conversations can perform handoff. |
| **NFR2** | **Private note consistency:** Private notes (manual and AI-generated) use the existing message model and private-note UI. |
| **NFR3** | **Events:** Assignment and team-change events remain as today; handoff reuses or aligns with them so existing notifications and automation keep working. |
| **NFR4** | **LLM integration:** Summary generation uses the same LLM configuration and conversation context (e.g. `to_llm_text` including private messages) as other Captain/LLM features. |
| **NFR5** | **Resilience:** LLM or summary failures must not block the assignment; assign anyway and skip or retry the note, and log errors. |
| **NFR6** | **Simplicity:** No focus on advanced handoff UI; "AI Generated" in the note body is sufficient. |
