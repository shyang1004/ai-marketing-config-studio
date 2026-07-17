import { Button, Input, Space, Tag, Typography } from 'antd'
import { PROMPT_TEMPLATES } from '@renderer/constants/promptTemplates'

const { TextArea } = Input
const { Text } = Typography

interface PromptPanelProps {
  value: string
  loading: boolean
  aiConfigured: boolean
  onChange: (value: string) => void
  onGenerate: () => void
  onUseMock: () => void
}

/**
 * 自然语言输入与 Prompt 模板面板
 */
export function PromptPanel({
  value,
  loading,
  aiConfigured,
  onChange,
  onGenerate,
  onUseMock
}: PromptPanelProps): JSX.Element {
  return (
    <div className="panel prompt-panel">
      <div className="panel-header">
        <h3>AI 活动描述</h3>
        <Tag color={aiConfigured ? 'green' : 'orange'}>
          {aiConfigured ? '已配置 API Key' : 'Mock 演示模式'}
        </Tag>
      </div>

      <Text type="secondary">
        用自然语言描述营销活动，AI 将自动生成 Formily Schema 和营销文案
      </Text>

      <TextArea
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="例如：做一个新用户专享优惠券活动，面额 20 元，满 100 可用..."
        style={{ marginTop: 12 }}
      />

      <Space wrap style={{ marginTop: 12 }}>
        {PROMPT_TEMPLATES.map((tpl) => (
          <Button key={tpl.id} size="small" onClick={() => onChange(tpl.prompt)}>
            {tpl.label}
          </Button>
        ))}
      </Space>

      <Space style={{ marginTop: 16 }}>
        <Button type="primary" loading={loading} onClick={onGenerate} disabled={!value.trim()}>
          生成配置
        </Button>
        <Button loading={loading} onClick={onUseMock} disabled={!value.trim()}>
          Mock 演示
        </Button>
      </Space>
    </div>
  )
}
