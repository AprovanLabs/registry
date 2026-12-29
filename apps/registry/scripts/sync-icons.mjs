#!/usr/bin/env node
/**
 * Fills in missing provider icons under public/brand/<provider>.<svg|png|ico>.
 *
 * Usage: pnpm icons:sync [provider...] [--force]
 *
 * Without arguments it checks every provider and keeps icons that already
 * exist. Each provider resolves, in order, from:
 *   1. scripts/icon-sources.json (`logo:<name>`, `simple:<slug>`, `site:<url>`, `url:<file>`)
 *   2. SVG Logos (https://github.com/gilbarbara/logos), when the icon is roughly square
 *   3. Simple Icons, filled with the brand color
 *   4. the icon declared on the provider's website
 * Providers with no match keep the initials fallback.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const providersRoot = path.resolve(appRoot, "../../packages/utdk");
const outRoot = path.join(appRoot, "public", "brand");
const sources = JSON.parse(
  readFileSync(path.join(appRoot, "scripts", "icon-sources.json"), "utf8")
);
const EXTENSIONS = ["svg", "png", "webp", "ico"];
const CDN = "https://cdn.jsdelivr.net/npm";

const args = process.argv.slice(2);
const force = args.includes("--force");
const requested = args.filter((arg) => !arg.startsWith("--"));

function providers(dir = providersRoot, found = new Map()) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (
      !entry.isDirectory() ||
      entry.name.startsWith(".") ||
      ["dist", "node_modules", "types"].includes(entry.name)
    )
      continue;
    const child = path.join(dir, entry.name);
    const file = path.join(child, "package.json");
    if (existsSync(file)) {
      const pkg = JSON.parse(readFileSync(file, "utf8"));
      const id =
        pkg.utdk?.namespace ??
        pkg.utdk?.provider ??
        path.relative(providersRoot, child).split(path.sep).join("/");
      if (id !== "common") found.set(id, pkg);
    }
    providers(child, found);
  }
  return found;
}

async function get(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36",
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

let logosPromise;
const loadLogos = () =>
  (logosPromise ??= get(`${CDN}/@iconify-json/logos@1/icons.json`).then((r) => r.json()));
let simplePromise;
const loadSimple = () =>
  (simplePromise ??= get(`${CDN}/simple-icons@16/data/simple-icons.json`)
    .then((r) => r.json())
    .then((list) => new Map(list.map((icon) => [icon.slug, icon]))));

async function logo(name, { exact = false } = {}) {
  const set = await loadLogos();
  const alias = set.aliases?.[name];
  const icon = set.icons[name] ?? (alias && { ...set.icons[alias.parent], ...alias });
  if (!icon?.body) return null;
  const width = icon.width ?? set.width;
  const height = icon.height ?? set.height;
  if (!exact && (width / height > 1.6 || width / height < 0.6)) return null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${icon.body}</svg>\n`;
  return { ext: "svg", data: Buffer.from(svg), from: `logo:${name}` };
}

async function simple(slug) {
  const icon = (await loadSimple()).get(slug);
  if (!icon) return null;
  const raw = await (await get(`${CDN}/simple-icons@16/icons/${slug}.svg`)).text();
  // Keep very light brand colors visible on the white tile.
  const rgb = [0, 2, 4].map((i) => parseInt(icon.hex.slice(i, i + 2), 16));
  const fill = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2] > 200 ? "111111" : icon.hex;
  const svg = raw
    .replace(/ role="img"/, "")
    .replace(/<title>.*?<\/title>/, "")
    .replace("<path ", `<path fill="#${fill}" `);
  return { ext: "svg", data: Buffer.from(`${svg.trim()}\n`), from: `simple:${slug}` };
}

function sniff(data) {
  if (data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (data.subarray(0, 4).toString() === "RIFF" && data.subarray(8, 12).toString() === "WEBP")
    return "webp";
  if (data.readUInt32LE(0) === 0x00010000) return "ico";
  const head = data.subarray(0, 1024).toString().trim();
  if (/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(head))
    return "svg";
  return null;
}

async function file(url) {
  const data = Buffer.from(await (await get(url)).arrayBuffer());
  if (data.length < 16 || data.length > 200_000) return null;
  const ext = sniff(data);
  if (!ext) return null;
  if (ext === "svg") {
    const svg = data.toString();
    if (/<script|<foreignObject|\son\w+=/i.test(svg)) return null;
    // Icons always sit on a white tile, so drop favicon dark-mode overrides.
    const light = svg
      .replace(
        /@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*\{(?:[^{}]|\{[^{}]*\})*\}/gi,
        ""
      )
      .replace(/<style>\s*<\/style>/g, "");
    return { ext, data: Buffer.from(`${light.trim()}\n`), from: `url:${url}` };
  }
  return { ext, data, from: `url:${url}` };
}

function attr(tag, name) {
  return new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i")
    .exec(tag)
    ?.slice(1)
    .find((v) => v !== undefined);
}

async function site(url) {
  const response = await get(url);
  const html = (await response.text()).slice(0, 500_000);
  const candidates = [];
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    const rel = (attr(tag, "rel") ?? "").toLowerCase().split(/\s+/);
    const href = attr(tag, "href");
    if (
      !href ||
      !rel.some((token) =>
        ["icon", "apple-touch-icon", "apple-touch-icon-precomposed"].includes(token)
      )
    )
      continue;
    const target = new URL(href.replace(/&amp;/g, "&"), response.url).href;
    const size =
      parseInt(attr(tag, "sizes") ?? "", 10) ||
      (rel.some((token) => token.startsWith("apple")) ? 180 : 32);
    const svg = /\.svg(\?|$)/i.test(target) || attr(tag, "type") === "image/svg+xml";
    candidates.push({ target, rank: svg ? 1000 : Math.min(size, 256) });
  }
  candidates.sort((a, b) => b.rank - a.rank);
  candidates.push({ target: new URL("/favicon.ico", response.url).href });
  for (const { target } of candidates) {
    const icon = await file(target).catch(() => null);
    if (icon) return icon;
  }
  return null;
}

async function fromSource(source) {
  const [kind, ...rest] = source.split(":");
  const value = rest.join(":");
  if (kind === "logo") return logo(value, { exact: true });
  if (kind === "simple") return simple(value);
  if (kind === "site") return site(value);
  if (kind === "url") return file(value);
  throw new Error(`Unknown icon source ${source}`);
}

async function discover(id, pkg) {
  const dashed = id.replace(/\//g, "-");
  for (const name of [`${dashed}-icon`, `${dashed}-2020`, dashed]) {
    const icon = await logo(name);
    if (icon) return icon;
  }
  const icon = await simple(id.replace(/[^a-z0-9]/g, ""));
  if (icon) return icon;
  const parent = id.includes("/") ? id.split("/")[0] : null;
  if (parent) {
    const inherited =
      (sources[parent] && (await fromSource(sources[parent]))) ||
      (await logo(`${parent}-icon`)) ||
      (await simple(parent));
    if (inherited) return inherited;
  }
  const home = pkg.utdk?.branding?.site ?? pkg.homepage;
  if (!home || !/^https?:\/\//.test(home)) return null;
  const host = new URL(home).hostname;
  // Documentation and API hosts often carry another product's favicon.
  const apex = host.replace(/^(www|api|docs?|dev|developers?|developer)\./, "");
  return (await site(`https://${apex}`).catch(() => null)) ?? (await site(home).catch(() => null));
}

const existing = (id) =>
  EXTENSIONS.map((ext) => path.join(outRoot, `${id}.${ext}`)).filter(existsSync);

const all = providers();
const ids = requested.length ? requested : [...all.keys()].sort();
let added = 0;
const missing = [];
for (const id of ids) {
  const pkg = all.get(id);
  if (!pkg) throw new Error(`Unknown provider ${id}`);
  if (!force && existing(id).length) continue;
  const icon = await (sources[id] ? fromSource(sources[id]) : discover(id, pkg)).catch((error) => {
    console.warn(`${id}: ${error.message}`);
    return null;
  });
  if (!icon) {
    missing.push(id);
    continue;
  }
  for (const old of existing(id)) rmSync(old);
  const target = path.join(outRoot, `${id}.${icon.ext}`);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, icon.data);
  added += 1;
  console.log(`${id} <- ${icon.from}`);
}
console.log(
  `${added} icons added; ${missing.length} without an icon${missing.length ? `: ${missing.join(", ")}` : ""}`
);
