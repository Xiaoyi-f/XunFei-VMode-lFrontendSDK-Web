/*
 * Markdown 格式化工具
 *
 * 提供两套格式化能力:
 * 1. formatMarkdown - 将Markdown转为HTML用于渲染展示
 * 2. formatSpeechText - 去除Markdown标记用于语音播报
 */

const CLASS_PREFIX = 'ai'

/**
 * 将 Markdown 文本转换为 HTML 格式
 * 用于聊天消息的富文本渲染
 */
export function formatMarkdown(text: string): string {
  let formatted = text

  // 转义 HTML 标签，防止XSS
  formatted = formatted.replace(/</g, '&lt;').replace(/>/g, '&gt;')

  // 标题处理
  formatted = formatted.replace(/^###\s+(.+)$/gm, `<div class="${CLASS_PREFIX}-title-h3">$1</div>`)
  formatted = formatted.replace(/^##\s+(.+)$/gm, `<div class="${CLASS_PREFIX}-title-h2">$1</div>`)
  formatted = formatted.replace(/^#\s+(.+)$/gm, `<div class="${CLASS_PREFIX}-title-h1">$1</div>`)

  // 粗体
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, `<strong class="${CLASS_PREFIX}-bold">$1</strong>`)

  // 斜体
  formatted = formatted.replace(/\*(.+?)\*/g, `<em class="${CLASS_PREFIX}-italic">$1</em>`)

  // 列表项 - 数字
  formatted = formatted.replace(/^\d+\.\s+(.+)$/gm, `<div class="${CLASS_PREFIX}-list-item"><span class="${CLASS_PREFIX}-list-number">$&</span></div>`)

  // 列表项 - 符号
  formatted = formatted.replace(/^[-•]\s+(.+)$/gm, `<div class="${CLASS_PREFIX}-list-item"><span class="${CLASS_PREFIX}-list-bullet">•</span><span>$1</span></div>`)

  // 段落分隔
  formatted = formatted.replace(/\n\n/g, `<div class="${CLASS_PREFIX}-paragraph-break"></div><p>`)
  formatted = formatted.replace(/\n/g, '<br>')

  return formatted
}

/**
 * 格式化语音播报文本
 * 去除所有 Markdown 标记和特殊字符，保留纯文本
 *
 * @param text - 包含Markdown标记的原始文本
 * @returns 清理后的纯文本，可直接用于TTS播报
 */
export function formatSpeechText(text: string): string {
  let formatted = text

  // 移除 Markdown 标题标记 (# ## ###)
  formatted = formatted.replace(/^#{1,6}\s+/gm, '')

  // 移除中文方括号标记 【xxx】
  formatted = formatted.replace(/【(.+?)】/g, '$1')

  // 移除粗体 **text**
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, '$1')

  // 移除斜体 *text*
  formatted = formatted.replace(/\*(.+?)\*/g, '$1')

  // 移除列表标记 (数字列表、符号列表)
  formatted = formatted.replace(/^[\d\-\•\·]+\.\s*/gm, '')
  formatted = formatted.replace(/^[\-\•\·]\s*/gm, '')

  // 移除特殊符号
  formatted = formatted.replace(/[|『』「」《》【】]/g, '')

  // 合并多余空白，将换行转为逗号
  formatted = formatted.replace(/\s+/g, ' ')
  formatted = formatted.replace(/[\r\n]+/g, '，')

  // 规范化句末标点
  formatted = formatted.replace(/。+$/g, '。')
  formatted = formatted.replace(/，+$/g, '。')

  // 验证文本有效性
  if (!formatted || formatted.trim().length < 2) {
    return '文本内容过短'
  }

  return formatted.trim()
}
