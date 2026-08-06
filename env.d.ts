/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_XF_appId: string
  readonly VITE_XF_sceneId: string
  readonly VITE_XF_serverUrl: string
  readonly VITE_XF_apiKey: string
  readonly VITE_XF_apiSecret: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
