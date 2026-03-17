# System context: Conversation handoff to agent/team with LLM handoff summary

## Scope

- **In scope:** Conversation assignment (`assignee_id`), conversation team assignment (`team_id`), creating a private message (private note) in the same conversation, and the UI/API to perform handoff. Auto-generation of a structured handoff summary via LLM and insertion as a private note on **any** assignment (unassigned → assigned, or already assigned → reassigned).
- **Out of scope (for this intent):** Auto-assignment rules, round-robin, or other routing logic. Changes to Captain handoff behavior are a separate concern but should be aligned (e.g. Captain may later support team_id/assignee_id + private note).

## Key system boundaries

- **Conversation** (`app/models/conversation.rb`): has `assignee_id`, `team_id`; assignment and team changes trigger events (e.g. assignee_changed, team_changed).
- **Message** (`app/models/message.rb`): supports `private: true` for private notes; conversation has many messages.
- **Assignment:** `Conversations::AssignmentService` (assignee), `Api::V1::Accounts::Conversations::AssignmentsController` (set_agent / set_team). Assignment and team behavior in `app/models/concerns/assignment_handler.rb`, `assignee_activity_message_handler.rb`.
- **Private note creation:** `Messages::MessageBuilder.new(user, conversation, { content: text, private: true }).perform`.
- **LLM context:** `conversation.to_llm_text(include_private_messages: true)` (LlmFormattable). OSS: `Captain::BaseTaskService#make_api_call`, `Captain::SummaryService` pattern. Enterprise: `Llm::BaseAiService`, `Captain::Llm::ContactNotesService` pattern.
- **Enterprise:** Captain's `HandoffTool` (`enterprise/lib/captain/tools/handoff_tool.rb`) posts reason as private note and calls `bot_handoff!`; does not set assignee or team. This intent may extend that flow later.

## Dependencies

- Existing assignment and team APIs and events.
- Existing private-note message type and UI.
- Permissions: reuse or extend conversation assignment permissions.
- LLM/Captain configuration (API key, model) as used by other Captain features.
