import { defineStore } from 'pinia'
import { ref } from 'vue'

/*
 * 数字人状态管理
 * 管理SDK实例、连接状态、配置参数
 */
export interface CharacterOption {
  label: string
  value: string
}

export interface ApiConfig {
  serverUrl: string
  appId: string
  apiKey: string
  apiSecret: string
  sceneId: string
}

export const useDigitalHumanStore = defineStore('digitalHuman', () => {

  // --- 状态 ---
  const isExpanded = ref(false)
  const isConnected = ref(false)
  const isConnecting = ref(false)
  const isMuted = ref(false)
  const enableSpeak = ref(true)

  const characterOptions: CharacterOption[] = [
    { label: '通用女声', value: 'general-xiaoyan' },
    { label: '通用男声', value: 'general-aisjiuxu' },
    { label: '可爱女声', value: 'cute-xiaomei' }
  ]
  const selectedCharacter = ref('general-xiaoyan')

  // 讯飞API配置
  const apiConfig: ApiConfig = {
    serverUrl: import.meta.env.VITE_XF_serverUrl,
    appId: import.meta.env.VITE_XF_appId,
    apiKey: import.meta.env.VITE_XF_apiKey,
    apiSecret: import.meta.env.VITE_XF_apiSecret,
    sceneId: import.meta.env.VITE_XF_sceneId
  }

  // 数字人全局参数
  const globalParams = {
    avatar_dispatch: { interactive_mode: 0, content_analysis: 0 },
    stream: {
      protocol: 'xrtc' as const,
      alpha: 1,
      bitrate: 1000000,
      fps: 25
    },
    avatar: {
      avatar_id: '110005011',
      width: 720,
      height: 1280,
      scale: 1,
      move_h: 0,
      move_v: 0,
      audio_format: 1
    },
    tts: {
      vcn: 'x4_lingxiaoqi_oral',
      speed: 50,
      pitch: 50,
      volume: 100
    },
    subtitle: {
      subtitle: 1,
      font_color: '#ffffff'
    }
  }

  // --- 方法 ---
  function setExpanded(val: boolean) {
    isExpanded.value = val
  }

  function setConnected(val: boolean) {
    isConnected.value = val
  }

  function setConnecting(val: boolean) {
    isConnecting.value = val
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
  }

  function toggleSpeak() {
    enableSpeak.value = !enableSpeak.value
  }

  return {
    isExpanded,
    isConnected,
    isConnecting,
    isMuted,
    enableSpeak,
    characterOptions,
    selectedCharacter,
    apiConfig,
    globalParams,
    setExpanded,
    setConnected,
    setConnecting,
    toggleMute,
    toggleSpeak
  }
})
