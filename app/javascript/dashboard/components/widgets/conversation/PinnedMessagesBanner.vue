<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useMapGetter, useStore } from 'dashboard/composables/store';
import { useMessageFormatter } from 'shared/composables/useMessageFormatter';
import { useAlert } from 'dashboard/composables';
import { emitter } from 'shared/helpers/mitt';
import { BUS_EVENTS } from 'shared/constants/busEvents';

const pinnedMessages = useMapGetter('getPinnedMessages');
const store = useStore();
const { t } = useI18n();
const { getPlainText } = useMessageFormatter();

const isCollapsed = ref(false);

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value;
};

const conversationIdOf = message =>
  message.conversation_id ?? message.conversationId;

const unpinMessage = async message => {
  try {
    await store.dispatch('togglePin', {
      conversationId: conversationIdOf(message),
      messageId: message.id,
    });
  } catch (error) {
    useAlert(t('CONVERSATION.PINNED_MESSAGES.ERROR'));
  }
};

const locateMessage = message => {
  emitter.emit(BUS_EVENTS.SCROLL_TO_MESSAGE, { messageId: message.id });
};

const displayContent = message => {
  const text = getPlainText(message.content);
  return text || '';
};
</script>

<template>
  <template v-if="pinnedMessages.length">
    <div
      class="mx-2 mt-2 rounded-lg border border-n-weak bg-n-surface-2 dark:bg-n-solid-2"
      data-testid="pinned-messages-banner"
    >
      <div
        class="flex items-center justify-between gap-2 px-3 py-2 cursor-pointer select-none"
        data-testid="pinned-toggle"
        role="button"
        :aria-expanded="!isCollapsed"
        @click="toggleCollapse"
      >
        <div class="flex items-center gap-2 min-w-0">
          <fluent-icon
            icon="pin"
            size="16"
            class="flex-shrink-0 text-n-brand"
          />
          <span class="text-sm font-medium text-n-slate-12 truncate">
            {{ $t('CONVERSATION.PINNED_MESSAGES.TITLE') }}
          </span>
          <span
            class="text-xs font-medium text-n-slate-9 bg-n-alpha-2 rounded-full px-2 py-0.5"
          >
            {{ pinnedMessages.length }}
          </span>
        </div>
        <fluent-icon
          :icon="isCollapsed ? 'chevron-down' : 'chevron-up'"
          size="16"
          class="flex-shrink-0 text-n-slate-9"
        />
      </div>
      <ul
        v-show="!isCollapsed"
        class="flex flex-col gap-1 px-2 pb-2 max-h-64 overflow-y-auto"
      >
        <li
          v-for="message in pinnedMessages"
          :key="message.id"
          class="flex items-start gap-2 rounded-md p-2 hover:bg-n-alpha-1 cursor-pointer"
          :data-testid="`pinned-entry-${message.id}`"
          @click="locateMessage(message)"
        >
          <fluent-icon
            icon="pin"
            size="14"
            class="flex-shrink-0 mt-0.5 text-n-brand"
          />
          <p
            class="text-xs text-n-slate-11 min-w-0 flex-1 line-clamp-2 break-words"
          >
            {{
              displayContent(message) ||
              $t('CONVERSATION.PINNED_MESSAGES.EMPTY_CONTENT')
            }}
          </p>
          <button
            type="button"
            class="flex-shrink-0 text-n-slate-9 hover:text-n-brand p-1 rounded"
            :data-testid="`pinned-unpin-${message.id}`"
            :aria-label="$t('CONVERSATION.PINNED_MESSAGES.UNPIN')"
            @click.stop="unpinMessage(message)"
          >
            <fluent-icon icon="dismiss" size="14" />
          </button>
        </li>
      </ul>
    </div>
  </template>
</template>
