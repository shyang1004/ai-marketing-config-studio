import { contextBridge } from 'electron'

/**
 * 暴露给渲染进程的安全 API
 */
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform
})
