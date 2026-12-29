/**
 * Gateway base URL for browser calls.
 *
 * Resolution order: `PUBLIC_GATEWAY_URL` → local gateway (`http://localhost:4000`)
 * in dev → same-origin `/api/gateway` in production builds (CloudFront proxies
 * that prefix to the workspace container).
 */
export function gatewayBaseUrl(): string {
  const configured = import.meta.env.PUBLIC_GATEWAY_URL as string | undefined;
  if (configured) return configured.replace(/\/$/, "");
  return import.meta.env.DEV ? "http://localhost:4000" : "/api/gateway";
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

export const connectHref = (id: string) =>
  withBasePath(`/account/credentials/?provider=${encodeURIComponent(id)}`);

/** Anchor id the docs renderer assigns to a reference operation. */
export const operationAnchor = (operation: string) =>
  operation.toLowerCase().replace(/[^\w-]/gu, "");
