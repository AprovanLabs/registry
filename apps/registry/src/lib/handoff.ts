import { withBasePath } from "@/lib/site";

const KEY = "utdk_playground_script";

export function handOffToPlayground(code: string): void {
  const body = `return ${code}`.replace(/\n/gu, "\n  ");
  sessionStorage.setItem(KEY, `export default async function run() {\n  ${body}\n}\n`);
  window.location.assign(withBasePath("/playground/?from=try"));
}

export function takeHandoff(): string | null {
  if (new URLSearchParams(window.location.search).get("from") !== "try") return null;
  return sessionStorage.getItem(KEY);
}
