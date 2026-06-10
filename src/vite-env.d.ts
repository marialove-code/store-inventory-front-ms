/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_USE_MOCK_DATA?: string;
  /** 为 true 时显示注册入口；未设置或 false 则隐藏 */
  readonly VITE_SHOW_REGISTER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.svg?url' {
  const src: string;
  export default src;
}
