import MessageApi from '../../../../api/inbox/message';

export default {
  async togglePin({ state }, { conversationId, messageId }) {
    const conversation = state.allConversations.find(
      item => item.id === conversationId
    );
    const message = conversation?.messages?.find(item => item.id === messageId);
    const isPinned = message?.pinned;
    // Let the API error propagate so callers can surface a user-visible
    // toast; the store stays in sync via the realtime MESSAGE_UPDATED event.
    if (isPinned) {
      await MessageApi.unpin(conversationId, messageId);
    } else {
      await MessageApi.pin(conversationId, messageId);
    }
  },
};
