import { axiosGet, axiosPost } from './index'

/*
 * 聊天相关API
 * 对接后端AI聊天接口
 */

/** 发送聊天消息 */
export function sendChatMessage(message: string, context?: Record<string, any>) {
  return axiosPost('/chat/send', { message, context })
}

/** 获取聊天历史 */
export function getChatHistory(sessionId: string) {
  return axiosGet('/chat/history', { sessionId })
}

/** 获取智能建议 */
export function getSuggestions(topic: string) {
  return axiosGet('/chat/suggestions', { topic })
}
