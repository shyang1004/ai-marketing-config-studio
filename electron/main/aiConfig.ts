import { config as loadDotenv } from 'dotenv'
import { join } from 'path'

export interface AIRuntimeConfig {
  apiKey: string
  baseUrl: string
  model: string
}

let dotenvLoaded = false

/**
 * 加载项目根目录 .env（开发态）
 */
function ensureDotenvLoaded(): void {
  if (dotenvLoaded) return
  loadDotenv({ path: join(process.cwd(), '.env') })
  dotenvLoaded = true
}

/**
 * 解析 AI 运行时配置（优先 AI_*，兼容 VITE_AI_*）
 */
export function getAIRuntimeConfig(): AIRuntimeConfig {
  ensureDotenvLoaded()

  const apiKey =
    process.env.AI_API_KEY?.trim() || process.env.VITE_AI_API_KEY?.trim() || ''

  const baseUrl =
    process.env.AI_BASE_URL?.trim() ||
    process.env.VITE_AI_BASE_URL?.trim() ||
    'https://api.openai.com/v1'

  const model =
    process.env.AI_MODEL?.trim() ||
    process.env.VITE_AI_MODEL?.trim() ||
    'gpt-4o-mini'

  return { apiKey, baseUrl, model }
}

/**
 * 是否已配置可用的 API Key
 */
export function isAIConfigured(): boolean {
  return Boolean(getAIRuntimeConfig().apiKey)
}
