<script setup>
import ConversationItem from '../../ConversationItem.vue';

defineProps({
  conversations: {
    type: Array,
    default: () => [],
  },
  label: {
    type: String,
    default: '',
  },
  teamId: {
    type: [String, Number],
    default: 0,
  },
  foldersId: {
    type: [String, Number],
    default: 0,
  },
  conversationType: {
    type: String,
    default: '',
  },
  showAssignee: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <div>
    <div
      v-if="conversations.length"
      data-testid="pinned-conversations"
      class="border-b border-n-slate-3 dark:border-n-slate-3"
    >
      <p
        class="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-n-slate-10"
      >
        {{ $t('CONVERSATION.CARD_CONTEXT_MENU.PINNED') }}
      </p>
      <ConversationItem
        v-for="conversation in conversations"
        :key="conversation.id"
        :source="conversation"
        :label="label"
        :team-id="teamId"
        :folders-id="foldersId"
        :conversation-type="conversationType"
        :show-assignee="showAssignee"
      />
    </div>
  </div>
</template>
