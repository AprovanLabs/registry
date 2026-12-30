/**
 * Registry server base URL for browser calls in standalone mode.
 *
 * Resolution order: `PUBLIC_GATEWAY_URL` → the dev proxy to `http://localhost:4000`
 * in dev → same-origin `/api/gateway` in production builds, for hosts that
 * proxy that prefix to their server.
 */
export function gatewayBaseUrl(): string {
  const configured = import.meta.env.PUBLIC_GATEWAY_URL as string | undefined;
  if (configured) return configured.replace(/\/$/, "");
  return import.meta.env.DEV ? "/__gateway" : "/api/gateway";
}

export function withBasePath(pathname: string): string {
  const baseUrl = import.meta.env.BASE_URL || "/";
  const normalizedBase = baseUrl === "/" ? "" : baseUrl.replace(/\/$/, "");
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return `${normalizedBase}${normalizedPath}` || "/";
}

export const apiHref = (id: string) => withBasePath(`/apis/${id}/`);

export const docHref = (id: string, slug: string, anchor?: string) =>
  withBasePath(`/apis/${id}/docs/${slug}/`) + (anchor ? `#${anchor}` : "");

export const tryHref = (id: string, operation?: string) =>
  withBasePath(`/apis/${id}/try/`) + (operation ? `?op=${encodeURIComponent(operation)}` : "");

export const selfHostingHref = () => withBasePath("/docs/self-hosting/");

export const accountHref = (section?: string) =>
  withBasePath("/account/") + (section && section !== "credentials" ? `?tab=${section}` : "");

/** In host mode `/account/` forwards to the host, keeping `provider` and `return`. */
export const connectHref = (id: string, returnTo?: string) =>
  withBasePath(`/account/?provider=${encodeURIComponent(id)}`) +
  (returnTo ? `&return=${encodeURIComponent(returnTo)}` : "");

/** Anchor id the docs renderer assigns to a reference operation. */
export const operationAnchor = (operation: string) =>
  operation.toLowerCase().replace(/[^\w-]/gu, "");
