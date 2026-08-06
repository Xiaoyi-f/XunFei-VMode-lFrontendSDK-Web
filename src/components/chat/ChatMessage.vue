<script setup lang="ts">
import { formatMarkdown } from '@/util/markdown-formatter'

interface Props {
  message: {
    id: string
    type: 'user' | 'assistant'
    text: string
    time: string
  }
}

defineProps<Props>()

function formatText(text: string): string {
  return formatMarkdown(text)
}
</script>

<template>
  <div class="chat-message" :class="`chat-message--${message.type}`">
    <!-- 头像区 -->
    <div class="chat-message_avatar">
      <span v-if="message.type === 'user'" class="chat-message_avatar-icon">👤</span>
      <svg v-else viewBox="0 0 24 24" class="chat-message_avatar-icon chat-message_avatar-icon--ai">
        <defs>
          <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#0891b2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="url(#aiGradient)"/>
        <circle cx="9" cy="10" r="1.5" fill="white"/>
        <circle cx="15" cy="10" r="1.5" fill="white"/>
        <rect x="10" y="14" width="4" height="1" rx="0.5" fill="white" opacity="0.8"/>
      </svg>
    </div>

    <!-- 内容区 -->
    <div class="chat-message_body">
      <div v-if="message.type === 'user'" class="chat-message_text">
        {{ message.text }}
      </div>
      <div v-else class="chat-message_text chat-message_text--ai" v-html="formatText(message.text)" />

      <span class="chat-message_time">{{ message.time }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.chat-message {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  animation: message-fade-in 0.3s ease;

  &--user {
    flex-direction: row-reverse;

    .chat-message_body {
      align-items: flex-end;
    }

    .chat-message_text {
      background: #409eff;
      color: #fff;
      border-radius: 12px 4px 12px 12px;
    }
  }

  &--assistant {
    .chat-message_text {
      background: #f0f0f0;
      color: #333;
      border-radius: 4px 12px 12px 12px;
    }
  }
}

.chat-message_avatar {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;

  .chat-message_avatar-icon {
    font-size: 28px;

    &--ai {
      width: 36px;
      height: 36px;
    }
  }
}

.chat-message_body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 70%;
}

.chat-message_text {
  padding: 10px 14px;
  font-size: 14px;
  line-height: 1.6;
  word-break: break-word;

  &--ai {
    // AI消息中的Markdown渲染样式
    :deep(.ai-title-h1) { font-size: 20px; font-weight: 700; margin: 8px 0; color: #333; }
    :deep(.ai-title-h2) { font-size: 17px; font-weight: 600; margin: 6px 0; color: #444; }
    :deep(.ai-title-h3) { font-size: 15px; font-weight: 600; margin: 4px 0; color: #555; }
    :deep(.ai-bold) { font-weight: 700; }
    :deep(.ai-italic) { font-style: italic; }
    :deep(.ai-list-item) { margin: 2px 0; padding-left: 8px; }
    :deep(.ai-list-number) { color: #666; }
    :deep(.ai-list-bullet) { color: #409eff; margin-right: 6px; }
  }
}

.chat-message_time {
  font-size: 11px;
  color: #999;
}

@keyframes message-fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
