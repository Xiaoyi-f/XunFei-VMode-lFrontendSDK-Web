import { storeToRefs } from 'pinia'
import { useChatStore } from '@/stores/useChatStore'

/*
 * AI助手组合式函数
 *
 * 封装AI聊天的核心业务逻辑:
 * - 发送消息并获取AI回复
 * - 关键词匹配生成模拟回复
 * - 流式输出控制
 */
export function useAiAssistant() {
  const chatStore = useChatStore()
  const { chatMessages, isStreaming } = storeToRefs(chatStore)

  /** 创建用户消息对象 */
  function createUserMessage(text: string) {
    return {
      id: `user-${Date.now()}`,
      type: 'user' as const,
      text,
      time: new Date().toLocaleTimeString(),
      timestamp: Date.now()
    }
  }

  /** 创建AI消息对象 */
  function createAiMessage(text: string) {
    return {
      id: `ai-${Date.now()}`,
      type: 'assistant' as const,
      text,
      time: new Date().toLocaleTimeString(),
      timestamp: Date.now()
    }
  }

  /** 根据关键词生成AI回复 */
  function generateReply(message: string): string {
    if (message.includes('日出') || message.includes('摄影') || message.includes('观看')) {
      return `关于您询问的**元阳梯田最佳观看日出地点**问题：

🌅 **最佳日出观看地点推荐：**

1. **多依树观景台**（最推荐）
   - 海拔较高，视野开阔
   - 可俯瞰整个梯田景观
   - 日出时分云海与梯田相映成趣

2. **坝达观景台**
   - 适合拍摄全景梯田
   - 光线层次丰富

3. **老虎嘴观景台**
   - 地势险要，景色壮观

⏰ **最佳观看时间：**
- 季节：每年11月至次年4月（梯田灌水期）
- 时间：早上 6:30-7:30
- 天气：晴朗或微云天气最佳

📸 **摄影建议：**
- 建议携带三脚架和广角镜头
- 提前30分钟到达观景台占位

希望这些信息对您有所帮助！`
    }

    if (message.includes('路线') || message.includes('游览')) {
      return `关于您询问的**元阳梯田游览路线**问题：

🗺️ **经典游览路线推荐：**

**一日游路线：**
- 上午：多依树观景台（日出）
- 中午：坝达观景台（午餐休息）
- 下午：老虎嘴观景台（日落）

**二日游路线：**
- Day 1：多依树 → 坝达 → 老虎嘴
- Day 2：全福庄 → 箐口民俗村 → 胜村

⏱️ **游览时间安排：**
- 每个观景台建议停留 1-2 小时
- 全程游览需 6-8 小时

需要更详细的行程规划吗？`
    }

    if (message.includes('美食') || message.includes('吃') || message.includes('特色')) {
      return `关于您询问的**元阳梯田当地美食**问题：

🍜 **必尝特色美食推荐：**

1. **哈尼梯田红米** - 当地特产，营养价值高
2. **酸笋鱼** - 哈尼族传统菜肴，酸辣开胃
3. **梯田鸭蛋** - 散养鸭，蛋黄色泽金黄
4. **哈尼烤鱼** - 用梯田养殖的鱼制作
5. **野菜系列** - 雨后春笋、野生菌

还有什么想了解的吗？`
    }

    if (message.includes('历史') || message.includes('文化')) {
      return `关于您询问的**元阳梯田历史文化**问题：

📜 **历史文化背景：**

**起源与建造：**
- 始建于唐朝（距今约1300年历史）
- 由哈尼族人世代耕作创造
- 被誉为"天下第一梯田"

**世界遗产地位：**
- 2013年列入世界文化遗产名录
- 体现了"森林-村寨-梯田-水系"四素同构的生态系统

需要了解更详细的信息吗？`
    }

    // 通用回复
    return `感谢您的咨询！关于您的问题："${message}"

我是AI智能助手，可以为您提供以下服务：

💡 **我的能力范围：**
• 🏞️ 景区介绍：元阳梯田的历史文化、景观特色
• 📸 摄影指导：最佳拍摄地点、时间、技巧
• 🗺️ 路线推荐：游览路线、交通方式、行程规划
• 🍜 美食推荐：当地特色美食、餐厅推荐
• 🌤️ 天气查询：实时天气、最佳观景时间

请告诉我您的具体需求，我会尽力为您提供详细的解答和建议。`
  }

  /** 发送消息 */
  async function sendMessage(text: string) {
    if (!text.trim()) return

    // 添加用户消息
    chatMessages.value.push(createUserMessage(text))

    // 模拟AI回复（后续替换为真实API调用）
    chatStore.setStreaming(true)
    await new Promise(resolve => setTimeout(resolve, 1000))

    const replyText = generateReply(text)
    chatMessages.value.push(createAiMessage(replyText))
    chatStore.setStreaming(false)
  }

  /** 停止流式输出 */
  function stopStreaming() {
    chatStore.setStreaming(false)
  }

  return {
    chatMessages,
    isStreaming,
    sendMessage,
    stopStreaming
  }
}
