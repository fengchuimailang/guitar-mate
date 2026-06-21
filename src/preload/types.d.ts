type ThemeSource = 'system' | 'light' | 'dark'

declare global {
  interface Window {
    guitarmate?: {
      platform: NodeJS.Platform
      window: {
        minimize: () => void
        toggleMaximize: () => void
        close: () => void
      }
      theme: {
        get: () => Promise<{
          source: ThemeSource
          shouldUseDarkColors: boolean
        }>
        set: (source: ThemeSource) => Promise<{
          source: ThemeSource
          shouldUseDarkColors: boolean
        }>
        onUpdated: (
          callback: (theme: { source: ThemeSource; shouldUseDarkColors: boolean }) => void
        ) => () => void
      }
    }
  }
}

export {}
