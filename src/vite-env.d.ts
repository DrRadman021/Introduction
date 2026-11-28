/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Origin of the contact API, e.g. https://api.example.com. Empty = mailto fallback. */
  readonly VITE_API_URL?: string;
  readonly VITE_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
