<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import ChatMessage from './ChatMessage.vue'
import ChatInput from './ChatInput.vue'

interface Message {
  id: string
  type: 'user' | 'assistant'
  text: string
  time: string
  timestamp: number
}

interface Suggestion {
  icon: string
  text: string
  message?: string
}

interface Props {
  messages: Message[]
  suggestions?: Suggestion[]
  isStreaming?: boolean
  placeholder?: string
  showSuggestions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  suggestions: () => [],
  isStreaming: false,
  placeholder: '请输入您的问题，按Enter发送...',
  showSuggestions: true
})

const emit = defineEmits<{
  send: [text: string]
  stop: []
}>()

const messagesRef = ref<HTMLDivElement>()

function scrollToBottom() {
  if (messagesRef.value) {
    nextTick(() => {
      messagesRef.value!.scrollTop = messagesRef.value!.scrollHeight
    })
  }
}

// 监听消息变化自动滚动
watch(
  () => props.messages.length,
  () => scrollToBottom()
)

watch(
  () => props.messages.map(m => m.text),
  () => scrollToBottom(),
  { deep: true }
)

function onSend(text: string) {
  emit('send', text)
  scrollToBottom()
}

function onSuggestionClick(sug: Suggestion) {
  if (sug.message) {
    emit('send', sug.message)
  } else {
    emit('send', sug.text)
  }
}
</script>

<template>
  <div class="chat-panel">
    <!-- 消息列表 -->
    <div ref="messagesRef" class="chat-panel_messages">
      <ChatMessage
        v-for="msg in messages"
        :key="msg.id"
        :message="msg"
      />
      <!-- 流式输出指示器 -->
      <div v-if="isStreaming" class="chat-panel_streaming">
        <span class="chat-panel_streaming-dot" />
        <span class="chat-panel_streaming-text">AI正在回复...</span>
      </div>
    </div>

    <!-- 智能建议栏 -->
    <div v-if="showSuggestions && suggestions.length > 0" class="chat-panel_suggestions">
      <button
        v-for="sug in suggestions"
        :key="sug.text"
        class="chat-panel_sug-btn"
        @click="onSuggestionClick(sug)"
      >
        <span class="chat-panel_sug-icon">{{ sug.icon }}</span>
        <span>{{ sug.text }}</span>
      </button>
    </div>

    <!-- 输入区 -->
    <ChatInput
      :disabled="isStreaming"
      :placeholder="placeholder"
      @send="onSend"
    />

    <!-- 提示信息 -->
    <div class="chat-panel_footer">
      <span>💡 支持功能：智能问答、路线推荐、摄影指导、美食推荐、天气查询</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.chat-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
  overflow: hidden;
}

.chat-panel_messages {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.chat-panel_streaming {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;

  .chat-panel_streaming-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #409eff;
    animation: pulse 1.2s ease-in-out infinite;
  }

  .chat-panel_streaming-text {
    font-size: 13px;
    color: #999;
  }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.chat-panel_suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 16px;
  border-top: 1px solid #f0f0f0;
}

.chat-panel_sug-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 16px;
  background: #fff;
  color: #666;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #409eff;
    color: #409eff;
    background: #ecf5ff;
  }
}

.chat-panel_sug-icon {
  font-size: 14px;
}

.chat-panel_footer {
  padding: 6px 16px;
  text-align: center;
  font-size: 12px;
  color: #999;
  background: #fafafa;
  border-top: 1px solid #f0f0f0;
}
</style>
