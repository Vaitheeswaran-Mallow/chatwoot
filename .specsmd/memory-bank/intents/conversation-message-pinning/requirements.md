# Intent: Pin multiple messages in a conversation

## Summary

Agents should be able to pin multiple messages within a conversation so important context is always easy to access. Pinned messages must be visible in a dedicated, quick-access area, avoiding the need to scroll through long conversation history.

## Functional requirements


| ID      | Requirement                                                                                                                                                               |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **FR1** | **Pin a message:** An agent can pin an existing message from a conversation thread.                                                                                       |
| **FR2** | **Pin multiple messages:** A conversation can contain multiple pinned messages at the same time.                                                                          |
| **FR3** | **Unpin a message:** An agent can remove a message from the pinned list.                                                                                                  |
| **FR4** | **Thread quick access (first pin):** In the conversation thread area, show a single quick-access pinned card representing the first pinned message; tapping it jumps to that message. |
| **FR5** | **Conversation info list:** In Conversation Info (sidebar panel), show the full list of pinned messages for the active conversation; selecting any item jumps to that message in timeline. |
| **FR6** | **Pinned list metadata:** Each pinned item shows enough context to identify it (for example: author, timestamp, and a short message preview).                             |
| **FR7** | **Scope:** Pinning is scoped to a single conversation; pins from one conversation are not visible in another.                                                             |
| **FR8** | **Realtime consistency:** When a message is pinned or unpinned, other agents viewing the same conversation see updated pinned state without requiring a full page reload. |
| **FR9** | **API support:** Pinning and unpinning are available through authenticated APIs used by the web app, with responses that include pinned state.                            |


## Non-functional requirements


| ID       | Requirement                                                                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **NFR1** | **Authorization:** Only users with permission to manage conversation messages can pin or unpin messages. Unauthorized attempts return the existing standard authorization response. |
| **NFR2** | **Performance:** Loading a conversation should include pinned message metadata with minimal additional latency for common thread sizes.                                             |
| **NFR3** | **Data integrity:** A message can only be pinned once per conversation; duplicate pin records are prevented.                                                                        |
| **NFR4** | **Resilience:** Pin/unpin failures are surfaced to the user with clear error feedback and do not break normal conversation rendering.                                               |
| **NFR5** | **Auditability:** Pin and unpin actions are attributable to the acting user and retain timestamps for operational traceability.                                                     |
| **NFR6** | **Enterprise compatibility:** The implementation must remain compatible with the Enterprise overlay and existing conversation/message extension points.                             |


