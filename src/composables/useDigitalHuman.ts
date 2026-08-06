import { ref, shallowRef } from 'vue'
import { useDigitalHumanStore } from '@/stores/useDigitalHumanStore'
import AvatarPlatform, { SDKEvents } from '@/components/digital-human/avatar-sdk-web_3.1.2.1002/index.js'
import { formatSpeechText } from '@/util/markdown-formatter'

/*
 * 数字人SDK组合式函数
 *
 * 封装讯飞数字人SDK的核心操作:
 * - SDK初始化与销毁
 * - 事件绑定
 * - 启动/停止数字人连接
 * - 文本驱动播报
 * - 音频控制
 *
 * API操控流程(严格按序执行):
 *   1. initSDK()         - 创建SDK实例
 *   2. bindEvents()      - 绑定事件监听
 *   3. setApiInfo()      - 配置API密钥等信息
 *   4. setGlobalParams() - 设置数字人形象/TTS等参数
 *   5. start()           - 启动连接，开始拉流
 *   6. speak(text)       - 文本驱动数字人播报
 *   7. stop()/destroy()  - 停止或销毁
 */
export function useDigitalHuman() {
  const store = useDigitalHumanStore()

  // SDK实例 (使用shallowRef避免deep Proxy导致SDK异常)
  const sdkInstance = shallowRef<any>(null)
  const containerRef = ref<HTMLDivElement>()

  // 直接访问env变量（避免store解构时机问题）
  const apiConfig = {
    serverUrl: import.meta.env.VITE_XF_serverUrl,
    appId: import.meta.env.VITE_XF_appId,
    apiKey: import.meta.env.VITE_XF_apiKey,
    apiSecret: import.meta.env.VITE_XF_apiSecret,
    sceneId: import.meta.env.VITE_XF_sceneId
  }
  const globalParams = store.globalParams

  // 设置SDK日志级别
  AvatarPlatform.setLogLevel(2)

  // 启动时打印env状态
  console.log('[数字人SDK] env原始值检查:', {
    VITE_XF_serverUrl: import.meta.env.VITE_XF_serverUrl,
    VITE_XF_appId: import.meta.env.VITE_XF_appId,
    VITE_XF_apiKey: import.meta.env.VITE_XF_apiKey,
    VITE_XF_apiSecret: import.meta.env.VITE_XF_apiSecret,
    VITE_XF_sceneId: import.meta.env.VITE_XF_sceneId
  })

  // ============================================
  // 第1步: 初始化SDK
  // ============================================
  /** 创建AvatarPlatform实例 */
  function initSDK() {
    try {
      if (sdkInstance.value) {
        console.warn('[数字人SDK] SDK已初始化，请勿重复初始化')
        return
      }
      sdkInstance.value = new (AvatarPlatform as any)({
        useInlinePlayer: true,
        binaryData: false
      })
      console.log('[数字人SDK] 初始化成功, 版本:', AvatarPlatform.getVersion())
      console.log('[数字人SDK] SDK初始化成功，版本:', AvatarPlatform.getVersion())
    } catch (e: any) {
      console.error('[数字人SDK] 初始化失败:', e)
      console.error('[数字人SDK] 初始化失败:', e?.message || e)
    }
  }

  // ============================================
  // 第2步: 绑定事件
  // ============================================
  /** 绑定SDK事件监听 */
  function bindEvents() {
    if (!sdkInstance.value) {
      console.warn('[数字人SDK] 请先初始化SDK'); return
    }

    sdkInstance.value.removeAllListeners()

    sdkInstance.value
      .on(SDKEvents.connected, (resp: any) => {
        console.log('[数字人SDK] 连接成功:', resp)
        store.setConnected(true)
        store.setConnecting(false)
        console.log('[数字人SDK] 连接成功')
      })
      .on(SDKEvents.stream_start, () => {
        console.log('[数字人SDK] 流开始')
      })
      .on(SDKEvents.disconnected, (e: any) => {
        console.log('[数字人SDK] 断开连接')
        store.setConnected(false)
        store.setConnecting(false)
        if (e) {
          console.error(e.code, e.message)
        }
      })
      .on(SDKEvents.frame_start, (data: any) => {
        console.log('[数字人SDK] 帧开始:', data)
      })
      .on(SDKEvents.frame_stop, (data: any) => {
        console.log('[数字人SDK] 帧结束:', data)
      })
      .on(SDKEvents.action_start, (data: any) => {
        console.log('[数字人SDK] 动作开始:', data)
      })
      .on(SDKEvents.action_stop, (data: any) => {
        console.log('[数字人SDK] 动作结束:', data)
      })
      .on(SDKEvents.tts_duration, (data: any) => {
        console.log('[数字人SDK] TTS时长:', data)
      })
      .on(SDKEvents.subtitle_info, (data: any) => {
        console.log('[数字人SDK] 字幕:', data)
      })
      .on(SDKEvents.error, (err: any) => {
        console.error('[数字人SDK] 错误:', err)
        store.setConnecting(false)
        console.error('[数字人SDK] 连接错误')
      })

    console.log('[数字人SDK] 事件监听绑定完成')
  }

  // ============================================
  // 第3步: 设置API信息
  // ============================================
  /** 配置讯飞API密钥 */
  function setApiInfo() {
    if (!sdkInstance.value) {
      console.warn('[数字人SDK] 请先初始化SDK'); return
    }
    const info = { ...apiConfig }
    console.log('[数字人SDK] setApiInfo 完整参数:', {
      serverUrl: info.serverUrl,
      appId: info.appId,
      apiKey: info.apiKey ? `${info.apiKey.substring(0, 8)}...` : 'UNDEFINED',
      apiSecret: info.apiSecret ? `${info.apiSecret.substring(0, 8)}...` : 'UNDEFINED',
      sceneId: info.sceneId
    })
    sdkInstance.value.setApiInfo(info)
  }

  // ============================================
  // 第4步: 设置全局参数
  // ============================================
  /** 设置数字人形象和TTS参数 */
  function setGlobalParams() {
    if (!sdkInstance.value) {
      console.warn('[数字人SDK] 请先初始化SDK'); return
    }

    const params = {
      ...globalParams,
      tts: {
        ...globalParams.tts,
        volume: store.isMuted ? 0 : 100
      }
    }

    console.log('[数字人SDK] 设置全局参数:', params)
    sdkInstance.value.setGlobalParams(params)
    console.log('[数字人SDK] 全局参数设置完成')
  }

  // ============================================
  // 第5步: 启动数字人
  // ============================================
  /** 启动数字人连接 */
  async function start() {
    if (!sdkInstance.value) {
      console.warn('[数字人SDK] 请先初始化SDK'); return
    }
    if (!containerRef.value) {
      return console.error('[数字人SDK] 容器未就绪')
    }

    store.setConnecting(true)

    try {
      await sdkInstance.value.start({
        wrapper: containerRef.value
      })
      console.log('[数字人SDK] 启动成功')
      console.log('[数字人SDK] 启动成功')
    } catch (e: any) {
      console.error('[数字人SDK] 启动失败:', e)
      console.error('[数字人SDK] 连接失败:', e?.message || e)
      store.setConnecting(false)
    }
  }

  /** 一键自动初始化并启动 */
  async function autoStart() {
    initSDK()
    await new Promise(r => setTimeout(r, 300))
    bindEvents()
    await new Promise(r => setTimeout(r, 300))
    setApiInfo()
    await new Promise(r => setTimeout(r, 300))
    setGlobalParams()
    await new Promise(r => setTimeout(r, 300))
    await start()
  }

  // ============================================
  // 第6步: 文本驱动
  // ============================================
  /** 驱动数字人播报文本 */
  async function speak(text: string): Promise<void> {
    if (!sdkInstance.value || !store.isConnected) {
      console.warn('[数字人SDK] 未连接，无法播报')
      return
    }

    if (store.isMuted) return

    const speechText = formatSpeechText(text)
    if (!speechText || speechText === '文本内容过短') return

    const tts: Record<string, any> = {
      speed: 50,
      pitch: 50,
      volume: store.isMuted ? 0 : 100
    }
    // vcn为空则不传，使用全局配置
    if (!tts.vcn) delete tts.vcn

    try {
      const reqId = await sdkInstance.value.writeText(speechText, { tts })
      console.log('[数字人SDK] 播报成功, request_id:', reqId)
    } catch (e: any) {
      console.error('[数字人SDK] 播报失败:', e)
    }
  }

  /** 打断当前播报 */
  async function interrupt() {
    if (!sdkInstance.value || !store.isConnected) return
    try {
      await sdkInstance.value.interrupt()
      console.log('[数字人SDK] 已打断播报')
    } catch (e: any) {
      console.error('[数字人SDK] 打断失败:', e)
    }
  }

  // ============================================
  // 停止/销毁
  // ============================================
  function stop() {
    if (!sdkInstance.value) return
    sdkInstance.value.stop()
    store.setConnected(false)
    console.log('[数字人SDK] 已断开')
  }

  function destroy() {
    sdkInstance.value?.destroy()
    sdkInstance.value = null
    store.setConnected(false)
    store.setConnecting(false)
    console.log('[数字人SDK] SDK已销毁')
  }

  return {
    // 状态
    sdkInstance,
    containerRef,
    // 初始化流程(按序调用)
    initSDK,
    bindEvents,
    setApiInfo,
    setGlobalParams,
    start,
    autoStart,
    // 核心功能
    speak,
    interrupt,
    // 生命周期
    stop,
    destroy
  }
}
