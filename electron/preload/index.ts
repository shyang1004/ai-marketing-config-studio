import { contextBridge, ipcRenderer } from 'electron'

/**
 * 暴露给渲染进程的安全 API（白名单）
 */
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,

  /**
   * 查询是否已配置 AI Key
   */
  isAIConfigured: (): Promise<boolean> => ipcRenderer.invoke('ai:isConfigured'),

  /**
   * 通过主进程生成配置
   * @param prompt - 自然语言描述
   * @param useMock - 强制 Mock
   */
  generateFromPrompt: (prompt: string, useMock?: boolean) =>
    ipcRenderer.invoke('ai:generate', { prompt, useMock })
})
