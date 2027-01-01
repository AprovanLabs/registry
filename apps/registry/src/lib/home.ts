/**
 * What the home page shows. Every example names a real operation in the
 * catalog, and its details come from that operation's descriptor.
 */
import type { ToolArgs } from "@utdk/protocol";
import { getApiEntries, getApis } from "@/lib/apis";
import { brandIcon } from "@/lib/brand-icons";
import type { ApiCardData } from "@/lib/browse";
import { CATEGORIES } from "@/lib/categories";
import { citation, type PageClaim } from "@/lib/claims";
import { getContracts } from "@/lib/contracts";
import { CREDENTIAL_FREE_ALLOWLIST } from "@/lib/credential-free";
import { getToolFeed } from "@/lib/flow-data";
import { highlight } from "@/lib/markdown";
import type { RegistryEntry } from "@/lib/registry";
import { toolPath } from "@/lib/schema-form";
import { apiHref, docHref, operationAnchor, tryHref } from "@/lib/site";
import { VERIFICATION, type VerificationStatus } from "@/lib/verification";

type Choice = { id: string; operation: string; task: string; args: ToolArgs };

export const CALL_EXAMPLES: Choice[] = [
  {
    id: "github",
    operation: "repos.get",
    task: "Look up a repository",
    args: { owner: "octocat", repo: "Hello-World" },
  },
  {
    id: "stripe",
    operation: "getInvoices",
    task: "List open invoices",
    args: { status: "open", limit: 10 },
  },
  {
    id: "slack",
    operation: "chatPostMessage",
    task: "Post a message",
    args: { channel: "C06M4R7T2KD", text: "Deploy finished." },
  },
  {
    id: "google/calendar",
    operation: "calendarEventsList",
    task: "List upcoming events",
    args: { calendarId: "primary", maxResults: 5 },
  },
  {
    id: "todoist",
    operation: "createTask",
    task: "Add a task",
    args: { content: "Review the launch plan", due_string: "tomorrow" },
  },
];

/** Operations shown under a read-only grant. */
export const ACCESS_EXAMPLES = {
  id: "github",
  operations: ["repos.get", "pulls.list", "issues.listForRepo", "issues.create", "repos.delete"],
};

export const CLAIM_EXAMPLE = { id: "aws/dynamodb", claim: "atomic-transaction" };

export type CallExample = {
  id: string;
  name: string;
  icon: string | null;
  task: string;
  /** Highlighted HTML of the call. */
  code: string;
  read: boolean;
  /** Where the server puts the credential, such as `Authorization: Bearer ••••`. */
  credential: string;
  request: string;
  href: string;
  /** Set when anyone can run this call in the browser. */
  tryHref: string | null;
};

const literal = (value: unknown) => JSON.stringify(value);

/** One argument per line, so every example has the same shape. */
export function exampleCode(alias: string, operation: string, args: ToolArgs): string {
  const lines = Object.entries(args).map(([key, value]) => `  ${key}: ${literal(value)},`);
  return `await ${toolPath(alias, operation)}({\n${lines.join("\n")}\n});`;
}

function referenceHref(entry: RegistryEntry, operation: string): string {
  const group = entry.api.groups.find((g) => g.operations.includes(operation));
  return group
    ? docHref(entry.providerPath, group.slug, operationAnchor(operation))
    : apiHref(entry.providerPath);
}

async function callExample(pick: Choice, entries: RegistryEntry[]): Promise<CallExample | null> {
  const entry = entries.find((e) => e.providerPath === pick.id);
  const feed = entry && (await getToolFeed(pick.id));
  const tool = feed?.tools.find((t) => t.operation === pick.operation);
  const field = feed?.connection.auth?.fields?.[0];
  if (!entry || !feed || !tool?.http || !field || field.in !== "header") return null;
  const open = CREDENTIAL_FREE_ALLOWLIST.some(
    (p) => p.provider === pick.id && p.operations.includes(pick.operation)
  );
  return {
    id: pick.id,
    name: entry.api.name,
    icon: feed.connection.icon,
    task: pick.task,
    code: highlight(exampleCode(feed.connection.alias, pick.operation, pick.args)),
    read: tool.effect === "observation",
    credential: `${field.name}: ${field.prefix ?? ""}••••`,
    request: tool.http,
    href: referenceHref(entry, pick.operation),
    tryHref: open ? tryHref(pick.id, pick.operation) : null,
  };
}

/** The same call in each way a self-hosted server accepts it. */
function transports({ id, operation, args }: Choice) {
  const inline = (value: unknown) =>
    JSON.stringify(value).replace(/":/g, '": ').replace(/,"/g, ', "');
  const mcp = [
    "{",
    '  "name": "call_tool",',
    '  "arguments": {',
    `    "tool_name": "${id}.${operation}",`,
    `    "arguments": { ${inline(args).slice(1, -1)} }`,
    "  }",
    "}",
  ].join("\n");
  const call = exampleCode(id, operation, args);
  return {
    typescript: highlight(
      `import { createRegistryClient } from "@utdk/remote";\n\nconst registry = createRegistryClient({\n  baseUrl: "http://localhost:4000",\n});\nconst tools = await registry.tools();\n\nconst result = ${call}`
    ),
    mcp: highlight(mcp),
    http: highlight(
      `curl -X POST \\\n  http://localhost:4000/tools/${encodeURIComponent(id)}/${operation} \\\n  -H 'content-type: application/json' \\\n  -d '${inline({ args })}'`
    ),
  };
}

export async function getHome() {
  const [apis, entries, contracts] = await Promise.all([
    getApis(),
    getApiEntries(),
    getContracts(),
  ]);
  const byId = new Map(apis.map((api) => [api.id, api]));
  const pick = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);

  const calls = (await Promise.all(CALL_EXAMPLES.map((c) => callExample(c, entries)))).filter(
    (c): c is CallExample => c !== null
  );

  const accessEntry = entries.find((e) => e.providerPath === ACCESS_EXAMPLES.id);
  const access = ACCESS_EXAMPLES.operations.flatMap((operation) => {
    const tool = accessEntry?.tools?.manifest.tools.find((t) => t.operation === operation);
    return tool ? [{ operation, read: tool.effect === "observation" }] : [];
  });

  const categories = CATEGORIES.map((category) => {
    const members = apis.filter((api) => api.category === category.id);
    const known = pick(WELL_KNOWN).filter((api) => api.category === category.id);
    const ordered = [...new Set<ApiCardData>([...known, ...members])];
    return { ...category, count: members.length, sample: ordered.slice(0, 4) };
  }).filter((category) => category.count > 0);

  const statuses = (Object.keys(VERIFICATION) as VerificationStatus[])
    .map((status) => ({
      status,
      ...VERIFICATION[status],
      count: apis.filter((api) => api.status === status).length,
    }))
    .filter((row) => row.count > 0);

  const claims = entries.flatMap((entry) =>
    entry.docs.flatMap((page) =>
      (page.claims ?? [])
        .filter((claim) => !claim.stale)
        .map((claim: PageClaim) => ({
          claim,
          id: entry.providerPath,
          name: entry.api.name,
          href: docHref(entry.providerPath, page.slug, claim.anchor),
        }))
    )
  );
  const shown =
    claims.find((c) => c.id === CLAIM_EXAMPLE.id && c.claim.id === CLAIM_EXAMPLE.claim) ??
    claims[0];
  const claim = shown && {
    ...shown,
    cited: citation(shown.claim),
    // The citation gets its own line.
    text: shown.claim.text.replace(/\s*See \[[^\]]+\]\([^)]+\)\.?\s*$/u, ""),
  };
  const claimOwners = [...new Set(claims.map((c) => c.name))];

  // Only interfaces that several providers implement without an embedding host.
  const interfaces = contracts
    .map((contract) => ({
      id: contract.id,
      label: contract.label,
      operation: contract.operations[0]?.name,
      providers: contract.compat
        .filter((c) => c.available && !c.host)
        .map((c) => ({
          id: c.provider,
          name: (c.providerPath && byId.get(c.providerPath)?.name) || c.label || c.provider,
          icon: c.providerPath ? brandIcon(c.providerPath) : null,
        })),
    }))
    .filter((c) => c.operation && c.providers.length > 1)
    .sort((a, b) => b.providers.length - a.providers.length);

  return {
    apis: apis.length,
    operations: apis.reduce((sum, api) => sum + api.operations, 0),
    wellKnown: pick(WELL_KNOWN),
    calls,
    access:
      accessEntry && access.length
        ? {
            name: accessEntry.api.name,
            id: ACCESS_EXAMPLES.id,
            icon: brandIcon(ACCESS_EXAMPLES.id),
            rows: access,
          }
        : null,
    transports: transports(CALL_EXAMPLES[0]!),
    categories,
    statuses,
    claim,
    claimCount: claims.length,
    claimOwners,
    interfaces,
  };
}

/** Recognizable APIs, shown first on the home page. */
const WELL_KNOWN = [
  "github",
  "stripe",
  "slack",
  "notion",
  "google/calendar",
  "openai",
  "figma",
  "linear",
  "discord",
  "google/gmail",
  "anthropic",
  "hubspot",
  "spotify",
  "airtable",
  "jira",
  "twilio",
  "salesforce",
  "datadog",
  "aws/dynamodb",
  "supabase",
  "plaid",
  "zendesk",
  "vercel",
  "sentry",
  "intercom",
  "gemini",
  "elevenlabs",
  "postgres",
  "s3",
  "resend",
  "google/youtube",
  "coingecko",
  "mercury",
  "weather-gov",
  "crossref",
];
