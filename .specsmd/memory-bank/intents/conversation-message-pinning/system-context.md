# System context: Pin multiple messages in a conversation

## Scope

- **In scope:** Pinning and unpinning existing conversation messages, showing a dedicated pinned-messages area in the conversation UI, and quick navigation from the pinned list to the original message in thread.
- **Out of scope (for this intent):** Cross-conversation/global pins, pin reactions, reminder workflows, pin categories/tags, and advanced moderation workflows.

## Key system boundaries

- **Conversation** (`app/models/conversation.rb`): container for all messages and the scope boundary for pins.
- **Message** (`app/models/message.rb`): source entity to be pinned; pinning should reference existing message records.
- **Conversation UI** (`app/javascript/dashboard/...`): renders timeline and should expose a fast-access pinned entry point without requiring full-thread scrolling.
- **Realtime updates** (`app/javascript/dashboard/helper/actionCable` and existing conversation update channels/events): pinned state should propagate to other active viewers in the same conversation.
- **API layer** (`app/controllers/api/v1/accounts/...`): authenticated endpoints for pin/unpin and fetching pinned messages for conversation rendering.
- **Authorization** (existing policy layer for conversation/message actions): only permitted roles can manage pins.
- **Enterprise overlay** (`enterprise/`): any core behavior changes should remain extension-friendly and compatible with enterprise overrides.

## Dependencies

- Existing conversation/message persistence and serializers.
- Existing account-level authentication and authorization patterns.
- Existing conversation event delivery mechanism for realtime UI sync.
- Existing frontend navigation behavior for locating a message in thread.

## Open decisions for construction

- Decide whether pin data should live as a dedicated join model (recommended for auditability) or as message metadata.
- Confirm pin ordering strategy in the pinned list (newest pinned first vs timeline order).
- Confirm pin limits per conversation (unlimited for MVP vs configurable cap).
