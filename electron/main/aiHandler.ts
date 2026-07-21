import { ipcMain } from 'electron'
import type { AIGenerateResult } from './types'
import { getAIRuntimeConfig, isAIConfigured } from './aiConfig'
import { mockGenerate } from './mockAI'

const SYSTEM_PROMPT = `你是一个营销活动配置专家。用户会用自然语言描述营销活动需求。
请返回 JSON，格式严格如下（不要 markdown 代码块）：
{
  "activityType": "coupon|lottery|signup|custom",
  "summary": "一句话说明",
  "copy": {
    "title": "主标题",
    "subtitle": "副标题",
    "cta": "按钮文案",
    "rules": ["规则1", "规则2"]
  },
  "schema": {
    "type": "object",
    "properties": {
      "fieldName": {
        "type": "string|number|boolean|array",
        "title": "字段中文名",
        "x-decorator": "FormItem",
        "x-component": "Input|NumberPicker|Select|Switch|Checkbox.Group|DatePicker|Input.TextArea",
        "x-component-props": {}
      }
    }
  }
}
schema 必须符合 Formily JSON Schema 规范，x-component 使用 Ant Design 组件名。`

/**
 * 从 AI 响应中提取 JSON
 * @param text - 原始响应文本
 */
function extractJSON(text: string): AIGenerateResult {
  const cleaned = text.replace(/```json\n?|\n?```/g, '').trim()
  const parsed = JSON.parse(cleaned) as AIGenerateResult
  if (!parsed.schema || !parsed.copy) {
    throw new Error('AI 返回格式不完整')
  }
  return { ...parsed, mode: 'live' }
}

/**
 * 调用 OpenAI 兼容 API（仅主进程）
 * @param prompt - 自然语言描述
 */
async function callRealAI(prompt: string): Promise<AIGenerateResult> {
  const { apiKey, baseUrl, model } = getAIRuntimeConfig()

  console.log('[ai] calling', baseUrl, 'model=', model)

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ]
    })
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`AI API 错误: ${response.status} ${err}`)
  }

  const data = (await response.json()) as {
    choices: Array<{ message: { content: string } }>
  }
  const content = data.choices[0]?.message?.content
  if (!content) throw new Error('AI 返回为空')

  return extractJSON(content)
}

/**
 * 根据自然语言生成 Formily Schema + 营销文案
 * @param prompt - 用户描述
 * @param useMock - 强制使用 Mock
 */
async function generateFromPrompt(
  prompt: string,
  useMock = false
): Promise<AIGenerateResult> {
  if (useMock || !isAIConfigured()) {
    return mockGenerate(prompt)
  }

  try {
    return await callRealAI(prompt)
  } catch (err) {
    console.warn('[ai] live generate failed, fallback mock:', err)
    return mockGenerate(prompt)
  }
}

/**
 * 注册 AI 相关 IPC
 */
export function registerAIHandlers(): void {
  ipcMain.handle('ai:isConfigured', () => isAIConfigured())

  ipcMain.handle(
    'ai:generate',
    async (_event, payload: { prompt: string; useMock?: boolean }) => {
      const prompt = payload?.prompt?.trim()
      if (!prompt) {
        throw new Error('prompt 不能为空')
      }
      return generateFromPrompt(prompt, Boolean(payload.useMock))
    }
  )
}
