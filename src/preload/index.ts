import { contextBridge, ipcRenderer } from 'electron'

type ThemeSource = 'system' | 'light' | 'dark'

const api = {
  platform: process.platform,
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    toggleMaximize: () => ipcRenderer.send('window:toggle-maximize'),
    close: () => ipcRenderer.send('window:close')
  },
  theme: {
    get: () =>
      ipcRenderer.invoke('theme:get') as Promise<{
        source: ThemeSource
        shouldUseDarkColors: boolean
      }>,
    set: (source: ThemeSource) =>
      ipcRenderer.invoke('theme:set', source) as Promise<{
        source: ThemeSource
        shouldUseDarkColors: boolean
      }>,
    onUpdated: (
      callback: (theme: { source: ThemeSource; shouldUseDarkColors: boolean }) => void
    ) => {
      const listener = (_: Electron.IpcRendererEvent, theme: { source: ThemeSource; shouldUseDarkColors: boolean }) => {
        callback(theme)
      }

      ipcRenderer.on('theme:updated', listener)

      return () => {
        ipcRenderer.removeListener('theme:updated', listener)
      }
    }
  }
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('guitarmate', api)
  } catch (error) {
    console.error(error)
  }
} else {
  window.guitarmate = api
}
