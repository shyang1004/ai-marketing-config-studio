import type { AIGenerateResult } from '@renderer/types'
import { mockGenerate } from '@renderer/utils/mockAI'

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
  return parsed
}

/**
 * 调用 OpenAI 兼容 API 生成配置
 * @param prompt - 自然语言描述
 */
async function callRealAI(prompt: string): Promise<AIGenerateResult> {
  const apiKey = import.meta.env.VITE_AI_API_KEY
  const baseUrl = import.meta.env.VITE_AI_BASE_URL || 'https://api.openai.com/v1'
  const model = import.meta.env.VITE_AI_MODEL || 'gpt-4o-mini'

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
export async function generateFromPrompt(
  prompt: string,
  useMock = false
): Promise<AIGenerateResult> {
  const hasKey = Boolean(import.meta.env.VITE_AI_API_KEY?.trim())

  if (useMock || !hasKey) {
    return mockGenerate(prompt)
  }

  try {
    return await callRealAI(prompt)
  } catch {
    return mockGenerate(prompt)
  }
}

/**
 * 是否已配置 AI API Key
 */
export function isAIConfigured(): boolean {
  return Boolean(import.meta.env.VITE_AI_API_KEY?.trim())
}
