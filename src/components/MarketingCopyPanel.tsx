import { Card, List, Tag, Typography } from 'antd'
import type { MarketingCopy } from '@renderer/types'

const { Title, Paragraph, Text } = Typography

interface MarketingCopyPanelProps {
  copy: MarketingCopy | null
  activityType?: string
  summary?: string
}

const TYPE_LABELS: Record<string, string> = {
  coupon: '优惠券',
  lottery: '抽奖',
  signup: '报名',
  custom: '自定义'
}

/**
 * 营销文案与活动预览卡片
 */
export function MarketingCopyPanel({
  copy,
  activityType,
  summary
}: MarketingCopyPanelProps): JSX.Element {
  if (!copy) {
    return (
      <div className="panel">
        <div className="panel-header">
          <h3>营销文案预览</h3>
        </div>
        <Text type="secondary">生成后将在此展示活动文案与 C 端预览</Text>
      </div>
    )
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>营销文案预览</h3>
        {activityType && <Tag color="blue">{TYPE_LABELS[activityType] ?? activityType}</Tag>}
      </div>

      {summary && (
        <Text type="secondary" style={{ display: 'block', marginBottom: 12 }}>
          {summary}
        </Text>
      )}

      <Card className="activity-preview-card" bordered={false}>
        <Title level={3}>{copy.title}</Title>
        <Paragraph type="secondary">{copy.subtitle}</Paragraph>
        <button type="button" className="cta-button">
          {copy.cta}
        </button>
      </Card>

      <List
        size="small"
        header="活动规则"
        dataSource={copy.rules}
        renderItem={(item) => <List.Item>{item}</List.Item>}
        style={{ marginTop: 16 }}
      />
    </div>
  )
}
