import type { PromptTemplate } from '@renderer/types'

/** 预设 Prompt 模板，方便快速演示 */
export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'coupon-new-user',
    label: '新客优惠券',
    activityType: 'coupon',
    prompt:
      '做一个新用户专享优惠券活动：面额 20 元，满 100 可用，有效期 7 天，投放 App 首页和 Push'
  },
  {
    id: 'lottery-spring',
    label: '春节抽奖',
    activityType: 'lottery',
    prompt: '春节大转盘抽奖活动，每日 3 次机会，奖品包含红包和积分，持续 2 周'
  },
  {
    id: 'signup-offline',
    label: '线下报名',
    activityType: 'signup',
    prompt: '线下沙龙报名活动，限 100 人，需收集手机号和地址，含活动说明'
  },
  {
    id: 'vip-exclusive',
    label: 'VIP 专属',
    activityType: 'coupon',
    prompt: 'VIP 用户专属满 200 减 50 优惠券，仅 App 内领取，不可叠加'
  }
]
