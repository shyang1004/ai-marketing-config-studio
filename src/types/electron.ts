import type { AIGenerateResult } from '@renderer/types'

export interface ElectronAPI {
  platform: string
  isAIConfigured: () => Promise<boolean>
  generateFromPrompt: (prompt: string, useMock?: boolean) => Promise<AIGenerateResult>
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}

/**
 * 获取 electronAPI，不在 Electron 环境时抛错
 */
export function getElectronAPI(): ElectronAPI {
  if (!window.electronAPI) {
    throw new Error('electronAPI 不可用，请在 Electron 窗口中运行')
  }
  return window.electronAPI
}

export {}
