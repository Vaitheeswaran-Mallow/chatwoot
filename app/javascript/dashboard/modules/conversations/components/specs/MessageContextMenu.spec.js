import { shallowMount } from '@vue/test-utils';
import { createStore } from 'vuex';
import MessageContextMenu from '../MessageContextMenu.vue';

vi.mock('dashboard/composables', () => ({
  useAlert: vi.fn(),
  useTrack: vi.fn(),
}));

const { useAlert } = await import('dashboard/composables');

const render = (messageOverrides = {}, storeOverrides = {}) => {
  const togglePin = storeOverrides.togglePin ?? vi.fn(() => Promise.resolve());
  const store = createStore({
    state: { accounts: { accounts: [] } },
    getters: {
      getAccount: () => () => ({ locale: 'en' }),
      getCurrentAccountId: () => 1,
      getUISettings: () => ({}),
    },
    actions: {
      togglePin,
      deleteMessage: vi.fn(() => Promise.resolve()),
      translateMessage: vi.fn(() => Promise.resolve()),
    },
  });

  const wrapper = shallowMount(MessageContextMenu, {
    global: {
      plugins: [store],
      mocks: {
        $t: msg => msg,
      },
      // Render MenuItem for real so its label/props are inspectable. Replace
      // the teleported ContextMenu wrapper with a plain slot-passing stub so
      // the menu items mount in-tree (avoids teleport + store getter deps).
      stubs: {
        MenuItem: false,
        ContextMenu: { template: '<div><slot /></div>' },
      },
    },
    propsData: {
      isOpen: true,
      message: {
        id: 10,
        content: 'hello',
        conversation_id: 1,
        content_attributes: {},
        ...messageOverrides,
      },
      enabledOptions: {
        copy: true,
        delete: false,
        cannedResponse: false,
        copyLink: true,
        translate: false,
        replyTo: false,
        pin: true,
      },
      contextMenuPosition: { x: 10, y: 10 },
    },
  });

  return { wrapper, togglePin, ...storeOverrides };
};

const findMenuItemByLabel = (wrapper, label) =>
  wrapper
    .findAllComponents({ name: 'MenuItem' })
    .find(item => item.props('option')?.label === label);

describe('MessageContextMenu', () => {
  it('shows a "Pin" option for an unpinned message', () => {
    const { wrapper } = render({ pinned: false });
    expect(
      findMenuItemByLabel(wrapper, 'CONVERSATION.CONTEXT_MENU.PIN')
    ).toBeTruthy();
    expect(
      findMenuItemByLabel(wrapper, 'CONVERSATION.CONTEXT_MENU.UNPIN')
    ).toBeFalsy();
  });

  it('shows an "Unpin" option for a pinned message', () => {
    const { wrapper } = render({ pinned: true });
    expect(
      findMenuItemByLabel(wrapper, 'CONVERSATION.CONTEXT_MENU.UNPIN')
    ).toBeTruthy();
    expect(
      findMenuItemByLabel(wrapper, 'CONVERSATION.CONTEXT_MENU.PIN')
    ).toBeFalsy();
  });

  it('dispatches togglePin when the pin option is clicked', async () => {
    const { wrapper, togglePin } = render({ pinned: false });
    const pinItem = findMenuItemByLabel(
      wrapper,
      'CONVERSATION.CONTEXT_MENU.PIN'
    );
    expect(pinItem).toBeTruthy();
    await pinItem.trigger('click');
    expect(togglePin).toHaveBeenCalledWith(expect.anything(), {
      conversationId: 1,
      messageId: 10,
    });
  });

  it('surfaces an error toast when the pin API call fails', async () => {
    useAlert.mockClear();
    const togglePin = vi.fn(() => Promise.reject(new Error('boom')));
    const { wrapper } = render({ pinned: false }, { togglePin });
    const pinItem = findMenuItemByLabel(
      wrapper,
      'CONVERSATION.CONTEXT_MENU.PIN'
    );
    await pinItem.trigger('click');
    // wait for the rejected dispatch to be awaited
    await Promise.resolve();
    await Promise.resolve();
    expect(useAlert).toHaveBeenCalledWith('CONVERSATION.PINNED_MESSAGES.ERROR');
  });
});
