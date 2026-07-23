import ConversationApi from '../../../../api/inbox/conversation';

export default {
  async toggleConversationPin({ state }, { conversationId }) {
    const conversation = state.allConversations.find(
      item => item.id === conversationId
    );
    const isPinned = conversation?.pinned;
    try {
      if (isPinned) {
        await ConversationApi.unpin(conversationId);
      } else {
        await ConversationApi.pin(conversationId);
      }
    } catch (error) {
      // ignore error; realtime/store stays in sync via CONVERSATION_UPDATED
    }
  },
};
