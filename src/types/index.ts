/** 活动类型 */
export type ActivityType = 'coupon' | 'lottery' | 'signup' | 'custom'

/** AI 生成的营销文案 */
export interface MarketingCopy {
  title: string
  subtitle: string
  cta: string
  rules: string[]
}

/** AI 生成结果 */
export interface AIGenerateResult {
  schema: Record<string, unknown>
  copy: MarketingCopy
  activityType: ActivityType
  summary: string
  mode?: 'live' | 'mock'
}

/** 预设 Prompt 模板 */
export interface PromptTemplate {
  id: string
  label: string
  prompt: string
  activityType: ActivityType
}
