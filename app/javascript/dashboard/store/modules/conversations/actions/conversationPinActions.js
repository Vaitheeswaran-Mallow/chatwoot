import ConversationApi from '../../../../api/inbox/conversation';

export default {
  async toggleConversationPin({ state }, { conversationId }) {
    const conversation = state.allConversations.find(
      item => item.id === conversationId
    );
    const isPinned = conversation?.pinned;
    // Let the API error propagate so callers can surface a user-visible
    // toast; the store stays in sync via the realtime CONVERSATION_UPDATED
    // event.
    if (isPinned) {
      await ConversationApi.unpin(conversationId);
    } else {
      await ConversationApi.pin(conversationId);
    }
  },
};
