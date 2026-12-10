/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Web3Forms access key for the contact form (see Contact.tsx). */
  readonly VITE_WEB3FORMS_KEY?: string
  /** "1" on the private preview build: every page is marked noindex */
  readonly VITE_SEO_NOINDEX?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
