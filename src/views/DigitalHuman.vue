<script setup lang="ts">
/*
 * AI数字人页面
 *
 * 核心功能:
 * - 数字人形象展示与交互
 * - 文本驱动数字人播报
 * - 聊天对话 + 自动数字人播报
 * - 形象切换 / 静音控制
 *
 * 页面布局: 左侧数字人 | 右侧聊天
 */
import { ref, watch, nextTick } from 'vue'
import DigitalHumanPlayer from '@/components/digital-human/DigitalHumanPlayer.vue'
import ChatPanel from '@/components/chat/ChatPanel.vue'
import { useAiAssistant } from '@/composables/useAiAssistant'
import { useChatStore } from '@/stores/useChatStore'
import { useDigitalHumanStore } from '@/stores/useDigitalHumanStore'
import { formatSpeechText } from '@/util/markdown-formatter'

const { sendMessage } = useAiAssistant()
const chatStore = useChatStore()
const dhStore = useDigitalHumanStore()

// 数字人播放器引用（用于调用speak方法）
const playerRef = ref<InstanceType<typeof DigitalHumanPlayer>>()
// 最后处理的消息ID，防止重复播报
const lastProcessedId = ref('')
const spokenSentences = ref<Set<string>>(new Set())

/** 检测句子边界 */
function detectSentences(text: string): string[] {
  const regex = /[^。！？；\n]+[。！？；\n]/g
  const sentences: string[] = []
  let match
  while ((match = regex.exec(text)) !== null) {
    const sentence = match[0].trim()
    if (sentence.length > 3) {
      sentences.push(sentence)
    }
  }
  return sentences
}

/** 发送消息并触发数字人播报 */
async function onSend(text: string) {
  await sendMessage(text)
}

// 监听AI消息变化，自动驱动数字人播报
watch(
  () => chatStore.chatMessages.map(m => ({ id: m.id, text: m.text, type: m.type })),
  (messages) => {
    if (!dhStore.enableSpeak || !dhStore.isConnected) return

    const lastMsg = messages[messages.length - 1]
    if (!lastMsg || lastMsg.type !== 'assistant') return

    // 新消息重置状态
    if (lastProcessedId.value !== lastMsg.id) {
      lastProcessedId.value = lastMsg.id
      spokenSentences.value.clear()
    }

    const sentences = detectSentences(lastMsg.text)
    sentences.forEach(sentence => {
      const key = `${lastMsg.id}_${sentence}`
      if (!spokenSentences.value.has(key)) {
        spokenSentences.value.add(key)
        playerRef.value?.speak(sentence)
      }
    })
  },
  { deep: true }
)
</script>

<template>
  <div class="digital-human">
    <!-- 左侧: 数字人播放器 -->
    <div class="digital-human_player">
      <DigitalHumanPlayer ref="playerRef" />
    </div>

    <!-- 右侧: 对话区 -->
    <div class="digital-human_chat">
      <ChatPanel
        :messages="chatStore.chatMessages"
        :suggestions="chatStore.quickSuggestions"
        :is-streaming="chatStore.isStreaming"
        :show-suggestions="false"
        placeholder="输入文本让数字人播报..."
        @send="onSend"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.digital-human {
  display: flex;
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.digital-human_player {
  width: 400px;
  flex-shrink: 0;
  border-right: 1px solid #e0e0e0;
  background: #fff;
  overflow: hidden;
}

.digital-human_chat {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

</style>
