<script setup lang="ts">
/*
 * AI智能助手页面
 *
 * 核心功能:
 * - 智能问答聊天
 * - 快捷操作按钮
 * - 智能建议面板
 * - 流式输出支持
 */
import { computed } from 'vue'
import ChatPanel from '@/components/chat/ChatPanel.vue'
import { useAiAssistant } from '@/composables/useAiAssistant'
import { useChatStore } from '@/stores/useChatStore'
import { ElMessage } from 'element-plus'

const { sendMessage, stopStreaming } = useAiAssistant()
const chatStore = useChatStore()


function onSend(text: string) {
  sendMessage(text)
}

function onStop() {
  stopStreaming()
}

function onSuggestionClick(sug: { icon: string; text: string }) {
  sendMessage(sug.text)
}

// 左侧建议列表
const suggestionsPanel = computed(() => [
  { icon: '👋', text: '你好，请介绍一下自己' },
  { icon: '🏞️', text: '介绍元阳梯田历史文化' },
  { icon: '📸', text: '推荐最佳摄影地点和时间' },
  { icon: '🗺️', text: '推荐游览路线' },
  { icon: '🍜', text: '推荐当地特色美食' },
  { icon: '🌤️', text: '查询天气和最佳观景时间' }
])

const functionPanel = computed(() => [
  { icon: '📊', text: '生成数据报告' },
  { icon: '📈', text: '分析数据趋势' },
  { icon: '⚠️', text: '查看预警信息' },
  { icon: '📋', text: '系统状态检查' }
])
</script>

<template>
  <div class="ai-assistant">
    <!-- 左侧: 聊天区 -->
    <div class="ai-assistant_chat">
      <ChatPanel
        :messages="chatStore.chatMessages"
        :suggestions="chatStore.quickSuggestions"
        :is-streaming="chatStore.isStreaming"
        :show-suggestions="true"
        @send="onSend"
      />
    </div>

    <!-- 右侧: 建议面板 -->
    <aside class="ai-assistant_aside">
      <!-- 快速对话 -->
      <div class="ai-assistant_section">
        <h3 class="ai-assistant_section-title">💬 快速对话</h3>
        <div class="ai-assistant_sug-list">
          <button
            v-for="sug in suggestionsPanel"
            :key="sug.text"
            class="ai-assistant_sug-item"
            @click="onSuggestionClick(sug)"
          >
            <span class="ai-assistant_sug-icon">{{ sug.icon }}</span>
            <span>{{ sug.text }}</span>
          </button>
        </div>
      </div>

      <!-- 常用功能 -->
      <div class="ai-assistant_section">
        <h3 class="ai-assistant_section-title">🔧 常用功能</h3>
        <div class="ai-assistant_sug-list">
          <button
            v-for="func in functionPanel"
            :key="func.text"
            class="ai-assistant_sug-item"
            @click="onSuggestionClick(func)"
          >
            <span class="ai-assistant_sug-icon">{{ func.icon }}</span>
            <span>{{ func.text }}</span>
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>

<style lang="scss" scoped>
.ai-assistant {
  display: flex;
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.ai-assistant_chat {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-right: 2px solid #409eff;
  box-shadow: 2px 0 8px rgba(64, 158, 255, 0.1);
}

.ai-assistant_aside {
  width: 280px;
  flex-shrink: 0;
  background: #fafafa;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ai-assistant_section {
  .ai-assistant_section-title {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 10px;
  }
}

.ai-assistant_quick-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;

  .ai-assistant_action-btn {
    width: 100%;
    justify-content: flex-start;
    gap: 6px;
  }
}

.ai-assistant_sug-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ai-assistant_sug-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 10px;
  border: none;
  border-radius: 8px;
  background: #fff;
  color: #555;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;

  &:hover {
    background: #ecf5ff;
    color: #409eff;
  }

  .ai-assistant_sug-icon {
    font-size: 16px;
    flex-shrink: 0;
  }
}
</style>
