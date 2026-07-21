import type { AIGenerateResult } from '@renderer/types'
import { getElectronAPI } from '@renderer/types/electron'

/**
 * 通过 IPC 调用主进程生成 Formily Schema + 营销文案
 * @param prompt - 用户描述
 * @param useMock - 强制使用 Mock
 */
export async function generateFromPrompt(
  prompt: string,
  useMock = false
): Promise<AIGenerateResult> {
  return getElectronAPI().generateFromPrompt(prompt, useMock)
}

/**
 * 查询主进程是否已配置 AI API Key
 */
export async function isAIConfigured(): Promise<boolean> {
  return getElectronAPI().isAIConfigured()
}
