/** URL rules for the host contract. No dependencies, so build-time code can use them. */

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

/** An absolute https URL, or an http URL on this machine. Null for anything else. */
export function safeUrl(value: unknown): URL | null {
  if (typeof value !== "string" || !/^https?:\/\//iu.test(value)) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.username || url.password) return null;
  if (url.protocol === "https:") return url;
  return url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname) ? url : null;
}

/** The origin `PUBLIC_HOST_URL` names. Throws when it is missing or is not a usable origin. */
export function parseHostOrigin(value: string | undefined): string {
  if (!value) throw new Error('PUBLIC_SESSION_MODE "host" needs PUBLIC_HOST_URL.');
  const url = safeUrl(value);
  if (!url || url.pathname !== "/" || /[?#\s]/u.test(value)) {
    throw new Error(
      `Invalid PUBLIC_HOST_URL "${value}". Use an https origin such as "https://host.example", or http on localhost.`
    );
  }
  return url.origin;
}
