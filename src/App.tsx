import { useState } from 'react'
import { Layout, message } from 'antd'
import { PromptPanel } from '@renderer/components/PromptPanel'
import { MarketingCopyPanel } from '@renderer/components/MarketingCopyPanel'
import { ActivityConfigPanel } from '@renderer/components/ActivityConfigPanel'
import { generateFromPrompt, isAIConfigured } from '@renderer/services/aiService'
import type { AIGenerateResult } from '@renderer/types'

const { Header, Content } = Layout

/**
 * 应用主入口
 */
export default function App(): JSX.Element {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AIGenerateResult | null>(null)

  const handleGenerate = async (useMock = false): Promise<void> => {
    if (!prompt.trim()) return

    setLoading(true)
    try {
      const data = await generateFromPrompt(prompt, useMock)
      setResult(data)
      message.success(useMock ? 'Mock 演示生成成功' : 'AI 配置生成成功')
    } catch (err) {
      message.error(err instanceof Error ? err.message : '生成失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="logo">AI Marketing Config Studio</div>
        <span className="subtitle">自然语言 → Formily Schema → 营销活动 Demo</span>
      </Header>

      <Content className="app-content">
        <div className="grid-layout">
          <PromptPanel
            value={prompt}
            loading={loading}
            aiConfigured={isAIConfigured()}
            onChange={setPrompt}
            onGenerate={() => handleGenerate(false)}
            onUseMock={() => handleGenerate(true)}
          />

          <MarketingCopyPanel
            copy={result?.copy ?? null}
            activityType={result?.activityType}
            summary={result?.summary}
          />

          <ActivityConfigPanel schema={result?.schema ?? null} />
        </div>
      </Content>
    </Layout>
  )
}
