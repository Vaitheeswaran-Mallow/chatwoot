import { shallowMount } from '@vue/test-utils';
import { createStore } from 'vuex';
import ConversationContextMenu from './Index.vue';

const render = ({ pinned = false, allowedOptions = [] } = {}) => {
  const store = createStore({
    getters: {
      'labels/getLabels': () => [],
      'teams/getTeams': () => [],
      'inboxAssignableAgents/getUIFlags': () => ({ isFetching: false }),
      'inboxAssignableAgents/getAssignableAgents': () => () => [],
      getCurrentUser: () => ({ id: 1, name: 'Agent' }),
      getCurrentAccountId: () => 1,
      getCurrentRole: () => 'administrator',
    },
    actions: {
      'inboxAssignableAgents/fetch': vi.fn(),
    },
  });

  return shallowMount(ConversationContextMenu, {
    props: {
      chatId: 42,
      status: 'open',
      hasUnreadMessages: false,
      inboxId: 1,
      priority: null,
      conversationLabels: [],
      conversationUrl: '',
      allowedOptions,
      pinned,
    },
    global: {
      plugins: [store],
      mocks: {
        $t: msg => msg,
      },
    },
  });
};

describe('ConversationContextMenu pin option', () => {
  it('shows a Pin label when the conversation is not pinned', () => {
    const wrapper = render({ pinned: false });
    expect(wrapper.vm.pinOption.key).toBe('pin');
    expect(wrapper.vm.pinOption.label).toBe(
      'CONVERSATION.CARD_CONTEXT_MENU.PIN'
    );
    expect(wrapper.vm.pinOption.icon).toBe('pin');
  });

  it('shows an Unpin label when the conversation is already pinned', () => {
    const wrapper = render({ pinned: true });
    expect(wrapper.vm.pinOption.label).toBe(
      'CONVERSATION.CARD_CONTEXT_MENU.UNPIN'
    );
    expect(wrapper.vm.pinOption.icon).toBe('pin-off');
  });

  it('emits togglePin with the chat id when the pin handler is invoked', () => {
    const wrapper = render({ pinned: false });
    wrapper.vm.onTogglePin();
    expect(wrapper.emitted('togglePin')).toBeTruthy();
    expect(wrapper.emitted('togglePin')[0]).toEqual([42]);
  });
});
