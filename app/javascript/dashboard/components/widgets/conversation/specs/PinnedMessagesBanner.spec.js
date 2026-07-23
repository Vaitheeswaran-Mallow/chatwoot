import { shallowMount } from '@vue/test-utils';
import { createStore } from 'vuex';
import PinnedMessagesBanner from '../PinnedMessagesBanner.vue';

vi.mock('vue-i18n', () => ({
  useI18n: () => ({ t: msg => msg }),
}));
vi.mock('dashboard/composables', () => ({
  useAlert: vi.fn(),
}));

const { useAlert } = await import('dashboard/composables');

const render = (pinnedMessages, dispatch = vi.fn(() => Promise.resolve())) => {
  const store = createStore({
    getters: { getPinnedMessages: () => pinnedMessages },
    actions: { togglePin: dispatch },
  });

  return shallowMount(PinnedMessagesBanner, {
    global: {
      plugins: [store],
      mocks: {
        $t: msg => msg,
      },
    },
  });
};

describe('PinnedMessagesBanner', () => {
  it('is absent when no messages are pinned', () => {
    const wrapper = render([]);
    expect(wrapper.text()).toBe('');
  });

  it('lists each pinned message', () => {
    const wrapper = render([
      { id: 10, content: 'hello world', conversation_id: 1, pinned: true },
      { id: 12, content: 'second pin', conversation_id: 1, pinned: true },
    ]);
    expect(wrapper.text()).toContain('hello world');
    expect(wrapper.text()).toContain('second pin');
    expect(wrapper.text()).toContain('CONVERSATION.PINNED_MESSAGES.TITLE');
  });

  it('collapses and expands the entry list', async () => {
    const wrapper = render([
      { id: 10, content: 'hello world', conversation_id: 1, pinned: true },
    ]);
    const list = wrapper.find('ul');
    // entries visible by default (no inline display override)
    expect(list.element.style.display).toBe('');
    // click the collapse toggle
    const toggle = wrapper.find('[data-testid="pinned-toggle"]');
    expect(toggle.exists()).toBe(true);
    await toggle.trigger('click');
    expect(list.element.style.display).toBe('none');
    expect(toggle.attributes('aria-expanded')).toBe('false');
    await toggle.trigger('click');
    expect(list.element.style.display).toBe('');
    expect(toggle.attributes('aria-expanded')).toBe('true');
  });

  it('dispatches togglePin when unpin is clicked from the banner', async () => {
    const dispatch = vi.fn(() => Promise.resolve());
    const wrapper = render(
      [{ id: 10, content: 'hello world', conversation_id: 1, pinned: true }],
      dispatch
    );
    const unpinButton = wrapper.find('[data-testid="pinned-unpin-10"]');
    expect(unpinButton.exists()).toBe(true);
    await unpinButton.trigger('click');
    expect(dispatch).toHaveBeenCalledWith(expect.anything(), {
      conversationId: 1,
      messageId: 10,
    });
  });

  it('surfaces an error toast when unpin fails', async () => {
    useAlert.mockClear();
    const dispatch = vi.fn(() => Promise.reject(new Error('boom')));
    const wrapper = render(
      [{ id: 10, content: 'hello world', conversation_id: 1, pinned: true }],
      dispatch
    );
    const unpinButton = wrapper.find('[data-testid="pinned-unpin-10"]');
    await unpinButton.trigger('click');
    await Promise.resolve();
    await Promise.resolve();
    expect(useAlert).toHaveBeenCalledWith('CONVERSATION.PINNED_MESSAGES.ERROR');
  });

  it('emits SCROLL_TO_MESSAGE when an entry is clicked', async () => {
    const { emitter } = await import('shared/helpers/mitt');
    const emitSpy = vi.spyOn(emitter, 'emit');
    const wrapper = render([
      { id: 10, content: 'hello world', conversation_id: 1, pinned: true },
    ]);
    const entry = wrapper.find('[data-testid="pinned-entry-10"]');
    expect(entry.exists()).toBe(true);
    await entry.trigger('click');
    expect(emitSpy).toHaveBeenCalledWith('SCROLL_TO_MESSAGE', {
      messageId: 10,
    });
  });
});
