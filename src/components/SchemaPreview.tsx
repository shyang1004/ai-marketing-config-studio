import { createForm } from '@formily/core'
import { createSchemaField } from '@formily/react'
import {
  Form,
  FormItem,
  Input,
  NumberPicker,
  Select,
  Switch,
  Checkbox,
  DatePicker
} from '@formily/antd-v5'
import { useMemo } from 'react'

const SchemaField = createSchemaField({
  components: {
    FormItem,
    Input,
    NumberPicker,
    Select,
    Switch,
    'Checkbox.Group': Checkbox.Group,
    DatePicker,
    'Input.TextArea': Input.TextArea
  }
})

interface SchemaPreviewProps {
  schema: Record<string, unknown>
}

/**
 * 根据 Formily Schema 实时渲染表单预览
 */
export function SchemaPreview({ schema }: SchemaPreviewProps): JSX.Element {
  const form = useMemo(() => createForm({ validateFirst: true }), [schema])

  return (
    <Form key={JSON.stringify(schema)} form={form} layout="vertical" labelCol={6} wrapperCol={18}>
      <SchemaField schema={schema} />
    </Form>
  )
}
