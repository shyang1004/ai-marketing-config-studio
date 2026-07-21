import type { AIGenerateResult, ActivityType, MarketingCopy } from './types'

/** 内置 Mock 模板：优惠券活动 */
const COUPON_SCHEMA = {
  type: 'object',
  properties: {
    activityName: {
      type: 'string',
      title: '活动名称',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      required: true
    },
    couponAmount: {
      type: 'number',
      title: '优惠券面额（元）',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
      'x-component-props': { min: 1, max: 9999 }
    },
    threshold: {
      type: 'number',
      title: '使用门槛（满多少可用）',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
      'x-component-props': { min: 0 }
    },
    validDays: {
      type: 'number',
      title: '有效天数',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
      'x-component-props': { min: 1, max: 365 }
    },
    targetUsers: {
      type: 'string',
      title: '目标用户',
      enum: ['all', 'new', 'vip'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      'x-component-props': {
        options: [
          { label: '全部用户', value: 'all' },
          { label: '新用户', value: 'new' },
          { label: 'VIP 用户', value: 'vip' }
        ]
      }
    },
    channels: {
      type: 'array',
      title: '投放渠道',
      'x-decorator': 'FormItem',
      'x-component': 'Checkbox.Group',
      'x-component-props': {
        options: [
          { label: 'App 首页', value: 'app_home' },
          { label: 'Push 推送', value: 'push' },
          { label: '短信', value: 'sms' }
        ]
      }
    }
  }
}

/** 内置 Mock 模板：抽奖活动 */
const LOTTERY_SCHEMA = {
  type: 'object',
  properties: {
    activityName: {
      type: 'string',
      title: '活动名称',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      required: true
    },
    prizePool: {
      type: 'string',
      title: '奖品池描述',
      'x-decorator': 'FormItem',
      'x-component': 'Input.TextArea',
      'x-component-props': { rows: 3 }
    },
    dailyLimit: {
      type: 'number',
      title: '每日抽奖次数',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
      'x-component-props': { min: 1, max: 10 }
    },
    startDate: {
      type: 'string',
      title: '开始时间',
      'x-decorator': 'FormItem',
      'x-component': 'DatePicker'
    },
    endDate: {
      type: 'string',
      title: '结束时间',
      'x-decorator': 'FormItem',
      'x-component': 'DatePicker'
    }
  }
}

/** 内置 Mock 模板：报名活动 */
const SIGNUP_SCHEMA = {
  type: 'object',
  properties: {
    activityName: {
      type: 'string',
      title: '活动名称',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      required: true
    },
    maxParticipants: {
      type: 'number',
      title: '人数上限',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
      'x-component-props': { min: 1 }
    },
    requirePhone: {
      type: 'boolean',
      title: '需要手机号',
      'x-decorator': 'FormItem',
      'x-component': 'Switch'
    },
    requireAddress: {
      type: 'boolean',
      title: '需要收货地址',
      'x-decorator': 'FormItem',
      'x-component': 'Switch'
    },
    description: {
      type: 'string',
      title: '活动说明',
      'x-decorator': 'FormItem',
      'x-component': 'Input.TextArea',
      'x-component-props': { rows: 4 }
    }
  }
}

/**
 * 根据关键词推断活动类型
 * @param prompt - 用户输入
 */
function inferActivityType(prompt: string): ActivityType {
  const text = prompt.toLowerCase()
  if (/抽奖|转盘|lottery|大转盘/.test(text)) return 'lottery'
  if (/报名|签到|signup|注册/.test(text)) return 'signup'
  if (/优惠券|满减|coupon|折扣/.test(text)) return 'coupon'
  return 'custom'
}

/**
 * 生成 Mock 营销文案
 * @param prompt - 用户输入
 * @param activityType - 活动类型
 */
function buildMockCopy(prompt: string, activityType: ActivityType): MarketingCopy {
  const copies: Record<ActivityType, MarketingCopy> = {
    coupon: {
      title: '限时领券 · 满减狂欢',
      subtitle: '新客专享大额优惠券，下单立减，错过再等一年',
      cta: '立即领券',
      rules: ['每人限领 1 张', '不可与其他优惠叠加', '有效期 7 天']
    },
    lottery: {
      title: '幸运大转盘',
      subtitle: '100% 中奖，iPhone、红包、积分等你来拿',
      cta: '立即抽奖',
      rules: ['每日 3 次免费机会', '分享好友额外 +1 次', '奖品 7 个工作日内发放']
    },
    signup: {
      title: '限时报名 · 名额有限',
      subtitle: '填写信息即可参与，先到先得',
      cta: '立即报名',
      rules: ['报名成功后将收到确认短信', '活动开始前 24h 可取消', '每人仅可报名 1 次']
    },
    custom: {
      title: '专属定制活动',
      subtitle: prompt.slice(0, 60) || '根据您的描述智能生成的营销活动',
      cta: '立即参与',
      rules: ['活动规则以页面展示为准', '最终解释权归平台所有']
    }
  }
  return copies[activityType]
}

/**
 * Mock AI 生成（无 API Key 时使用）
 * @param prompt - 自然语言描述
 */
export async function mockGenerate(prompt: string): Promise<AIGenerateResult> {
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 600))

  const activityType = inferActivityType(prompt)
  const schemaMap: Record<ActivityType, Record<string, unknown>> = {
    coupon: COUPON_SCHEMA,
    lottery: LOTTERY_SCHEMA,
    signup: SIGNUP_SCHEMA,
    custom: COUPON_SCHEMA
  }

  return {
    schema: schemaMap[activityType],
    copy: buildMockCopy(prompt, activityType),
    activityType,
    summary: `已识别为「${activityType}」类型活动，生成 ${Object.keys(schemaMap[activityType].properties as object).length} 个配置字段`,
    mode: 'mock'
  }
}
