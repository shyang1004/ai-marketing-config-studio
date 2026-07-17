import { Tabs, Typography } from 'antd'
import { SchemaPreview } from '@renderer/components/SchemaPreview'
import { formatSchema } from '@renderer/utils/schemaParser'

const { Paragraph } = Typography

interface ActivityConfigPanelProps {
  schema: Record<string, unknown> | null
}

/**
 * 活动配置 Schema 预览与 JSON 展示
 */
export function ActivityConfigPanel({ schema }: ActivityConfigPanelProps): JSX.Element {
  if (!schema) {
    return (
      <div className="panel">
        <div className="panel-header">
          <h3>Formily Schema</h3>
        </div>
        <Paragraph type="secondary">生成后将展示可编辑的活动配置表单与 Schema JSON</Paragraph>
      </div>
    )
  }

  const items = [
    {
      key: 'form',
      label: '表单预览',
      children: <SchemaPreview schema={schema} />
    },
    {
      key: 'json',
      label: 'Schema JSON',
      children: (
        <pre className="schema-json">{formatSchema(schema)}</pre>
      )
    }
  ]

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>Formily Schema</h3>
      </div>
      <Tabs items={items} />
    </div>
  )
}
