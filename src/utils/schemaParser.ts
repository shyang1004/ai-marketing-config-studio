/**
 * 将 Schema 格式化为可读 JSON 字符串
 * @param schema - Formily Schema 对象
 */
export function formatSchema(schema: Record<string, unknown>): string {
  return JSON.stringify(schema, null, 2)
}

/**
 * 校验 Schema 基本结构
 * @param schema - 待校验对象
 */
export function validateSchema(schema: unknown): schema is Record<string, unknown> {
  if (!schema || typeof schema !== 'object') return false
  const obj = schema as Record<string, unknown>
  return obj.type === 'object' && typeof obj.properties === 'object'
}
