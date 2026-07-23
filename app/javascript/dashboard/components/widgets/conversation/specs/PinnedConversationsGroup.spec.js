import { shallowMount } from '@vue/test-utils';
import PinnedConversationsGroup from '../PinnedConversationsGroup.vue';

const render = (conversations = []) =>
  shallowMount(PinnedConversationsGroup, {
    props: {
      conversations,
      label: '',
      teamId: 0,
      foldersId: 0,
      conversationType: '',
      showAssignee: false,
    },
    global: {
      mocks: {
        $t: msg => msg,
      },
    },
  });

describe('PinnedConversationsGroup', () => {
  it('is absent when no conversations are pinned', () => {
    const wrapper = render([]);
    expect(wrapper.find('[data-testid="pinned-conversations"]').exists()).toBe(
      false
    );
  });

  it('renders a header and one item per pinned conversation', () => {
    const wrapper = render([{ id: 1 }, { id: 2 }]);
    const group = wrapper.find('[data-testid="pinned-conversations"]');
    expect(group.exists()).toBe(true);
    expect(wrapper.text()).toContain('CONVERSATION.CARD_CONTEXT_MENU.PINNED');
    // one header element + one item per conversation
    expect(group.element.children.length).toBe(3);
  });
});
