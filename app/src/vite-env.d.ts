/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WS_URL?: string
  readonly VITE_MOCK_BACKEND?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface KairosBridge {
  platform: string
  versions: {
    node: string
    chrome: string
    electron: string
  }
}

declare global {
  interface Window {
    kairos?: KairosBridge
  }
}

export {}
