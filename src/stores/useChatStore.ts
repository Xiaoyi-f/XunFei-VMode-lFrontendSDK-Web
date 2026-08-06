import { defineStore } from 'pinia'
import { ref } from 'vue'

/*
 * 聊天状态管理
 * 管理消息列表、输入状态、流式输出状态
 */
export interface ChatMessage {
  id: string
  type: 'user' | 'assistant'
  text: string
  time: string
  timestamp: number
}

export interface Suggestion {
  icon: string
  text: string
  message?: string
}

export const useChatStore = defineStore('chat', () => {

  // --- 状态 ---
  const chatMessages = ref<ChatMessage[]>([
    {
      id: 'welcome',
      type: 'assistant',
      text: '您好！我是AI智能助手，很高兴为您服务。请问有什么可以帮助您的？',
      time: new Date().toLocaleTimeString(),
      timestamp: Date.now()
    }
  ])
  const inputMessage = ref('')
  const isStreaming = ref(false)
  const activeTab = ref('assistant')

  // --- 快捷建议 ---
  const quickSuggestions: Suggestion[] = [
    { icon: '👋', text: '你好，请介绍一下自己', message: '你好，请介绍一下你自己和你能为我提供什么帮助？' },
    { icon: '🏞️', text: '元阳梯田历史文化', message: '请详细介绍元阳梯田的历史文化背景' },
    { icon: '📸', text: '最佳摄影地点', message: '请推荐元阳梯田的最佳摄影地点和拍摄时间' },
    { icon: '🗺️', text: '游览路线推荐', message: '请推荐元阳梯田的最佳游览路线' },
    { icon: '🍜', text: '当地美食推荐', message: '请推荐元阳梯田当地的特色美食' }
  ]

  const commonFunctions: Suggestion[] = [
    { icon: '📊', text: '生成数据报告', message: '请帮我生成一份当前系统的数据报告' },
    { icon: '📈', text: '数据分析', message: '请分析当前系统的数据趋势和关键指标' },
    { icon: '⚠️', text: '查看预警', message: '请查看当前系统的预警信息和异常情况' },
    { icon: '📋', text: '系统状态', message: '请检查当前系统的运行状态' }
  ]

  // --- 方法 ---
  function addMessage(message: ChatMessage) {
    chatMessages.value.push(message)
  }

  function clearMessages() {
    chatMessages.value = []
  }

  function setStreaming(val: boolean) {
    isStreaming.value = val
  }

  function setActiveTab(tab: string) {
    activeTab.value = tab
  }

  return {
    chatMessages,
    inputMessage,
    isStreaming,
    activeTab,
    quickSuggestions,
    commonFunctions,
    addMessage,
    clearMessages,
    setStreaming,
    setActiveTab
  }
})
