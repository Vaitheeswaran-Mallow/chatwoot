import MessageApi from '../../../../api/inbox/message';

export default {
  async togglePin({ state }, { conversationId, messageId }) {
    const conversation = state.allConversations.find(
      item => item.id === conversationId
    );
    const message = conversation?.messages?.find(item => item.id === messageId);
    const isPinned = message?.pinned;
    try {
      if (isPinned) {
        await MessageApi.unpin(conversationId, messageId);
      } else {
        await MessageApi.pin(conversationId, messageId);
      }
    } catch (error) {
      // ignore error; realtime/store stays in sync via MESSAGE_UPDATED
    }
  },
};
