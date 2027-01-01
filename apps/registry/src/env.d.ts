/// <reference types="astro/client" />
/// <reference types="vite-plugin-pwa/info" />
/// <reference types="vite-plugin-pwa/vanillajs" />

interface ImportMetaEnv {
  readonly PUBLIC_GATEWAY_URL?: string;
  /** `catalog` | `host` | `standalone` (default `standalone`). */
  readonly PUBLIC_SESSION_MODE?: "catalog" | "host" | "standalone";
  /** Origin of the host that serves sign-in and calls in `host` mode. */
  readonly PUBLIC_HOST_URL?: string;
  /** `1` when the host admits only invited accounts. */
  readonly PUBLIC_HOST_INVITE_ONLY?: string;
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_BASE_PATH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
