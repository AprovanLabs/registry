export const CATEGORIES = [
  { id: "developer-tools", label: "Developer tools" },
  { id: "productivity", label: "Productivity" },
  { id: "communication", label: "Communication" },
  { id: "ai", label: "AI" },
  { id: "payments", label: "Payments and finance" },
  { id: "crm", label: "CRM and support" },
  { id: "infrastructure", label: "Infrastructure and data" },
  { id: "public-data", label: "Public data and media" },
  { id: "other", label: "Other" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

type Display = [category: CategoryId, name: string, summary: string];

/** Readable names and one-line summaries for providers whose specs describe themselves poorly. */
const DISPLAY: Record<string, Display> = {
  airtable: [
    "productivity",
    "Airtable",
    "Read and write records, tables, and fields in Airtable bases.",
  ],
  anthropic: ["ai", "Anthropic", "Generate text with Claude models through the Messages API."],
  asana: ["productivity", "Asana", "Manage tasks, projects, portfolios, and goals in Asana."],
  "cloudflare/sandbox": [
    "infrastructure",
    "Cloudflare Sandbox",
    "Run code in isolated sandboxes on Cloudflare Containers.",
  ],
  databricks: [
    "infrastructure",
    "Databricks",
    "Run SQL queries against Databricks with the Statement Execution API.",
  ],
  datadog: [
    "infrastructure",
    "Datadog",
    "Query metrics, logs, monitors, and incidents in Datadog.",
  ],
  deepgram: ["ai", "Deepgram", "Transcribe streaming audio into text with Deepgram."],
  digitalocean: [
    "infrastructure",
    "DigitalOcean",
    "Provision droplets, databases, Kubernetes, and storage on DigitalOcean.",
  ],
  discord: ["communication", "Discord", "Manage Discord servers, channels, messages, and bots."],
  dynamodb: ["infrastructure", "DynamoDB", "Store and retrieve JSON values in Amazon DynamoDB."],
  elevenlabs: ["ai", "ElevenLabs", "Generate speech, clone voices, and dub audio with ElevenLabs."],
  figma: [
    "productivity",
    "Figma",
    "Read design files, render frames, and manage comments in Figma.",
  ],
  "fly/sprites": [
    "infrastructure",
    "Fly.io Sprites",
    "Start and control persistent Linux microVMs on Fly.io.",
  ],
  front: ["crm", "Front", "Manage shared inboxes, conversations, and contacts in Front."],
  gemini: ["ai", "Google Gemini", "Generate content and embeddings with Google's Gemini models."],
  github: [
    "developer-tools",
    "GitHub",
    "Work with repositories, issues, pull requests, and Actions on GitHub.",
  ],
  "google-cloud-run": [
    "infrastructure",
    "Google Cloud Run",
    "Deploy and manage container services and jobs on Cloud Run.",
  ],
  "google/books": [
    "public-data",
    "Google Books",
    "Search books and manage bookshelves in Google Books.",
  ],
  "google/calendar": [
    "productivity",
    "Google Calendar",
    "Read and manage calendars and events in Google Calendar.",
  ],
  "google/docs": ["productivity", "Google Docs", "Create, read, and update Google Docs documents."],
  "google/drive": [
    "productivity",
    "Google Drive",
    "Upload, find, share, and organize files in Google Drive.",
  ],
  "google/forms": ["productivity", "Google Forms", "Build Google Forms and read their responses."],
  "google/gmail": ["communication", "Gmail", "Send, read, and label email in Gmail."],
  "google/people": [
    "productivity",
    "Google People",
    "Read profiles and manage contacts with the People API.",
  ],
  "google/sheets": [
    "productivity",
    "Google Sheets",
    "Read and update spreadsheets and cell values in Google Sheets.",
  ],
  "google/slides": [
    "productivity",
    "Google Slides",
    "Create and edit Google Slides presentations.",
  ],
  "google/tasks": ["productivity", "Google Tasks", "Manage task lists and to-dos in Google Tasks."],
  "google/youtube": [
    "public-data",
    "YouTube",
    "Search videos, channels, and playlists on YouTube.",
  ],
  hubspot: ["crm", "HubSpot", "Manage contacts and CRM records in HubSpot."],
  intercom: [
    "crm",
    "Intercom",
    "Handle customer conversations, contacts, and help articles in Intercom.",
  ],
  itglue: [
    "infrastructure",
    "IT Glue",
    "Look up IT documentation, organizations, and assets in IT Glue.",
  ],
  jira: [
    "developer-tools",
    "Jira",
    "Create and track issues, projects, and workflows in Jira Cloud.",
  ],
  launchdarkly: [
    "developer-tools",
    "LaunchDarkly",
    "Control feature flags, environments, and releases in LaunchDarkly.",
  ],
  linear: ["developer-tools", "Linear", "Create and update issues, teams, and projects in Linear."],
  mercury: [
    "payments",
    "Mercury",
    "Read accounts and transactions and send payments with Mercury.",
  ],
  notion: ["productivity", "Notion", "Read and write pages, databases, and blocks in Notion."],
  openai: ["ai", "OpenAI", "Generate text, images, and audio and run assistants with OpenAI."],
  openrouteservice: [
    "public-data",
    "OpenRouteService",
    "Get directions, travel times, and geocoding from open map data.",
  ],
  petstore: [
    "developer-tools",
    "Swagger Petstore",
    "A sample API for trying out requests and exploring the catalog.",
  ],
  pipedrive: ["crm", "Pipedrive", "Manage deals, contacts, and sales pipelines in Pipedrive."],
  plaid: [
    "payments",
    "Plaid",
    "Connect bank accounts and read balances and transactions with Plaid.",
  ],
  postgres: ["infrastructure", "PostgreSQL", "Run SQL queries against a PostgreSQL database."],
  posthog: [
    "developer-tools",
    "PostHog",
    "Analyze product events, feature flags, and experiments in PostHog.",
  ],
  "postman-explore": [
    "developer-tools",
    "Postman Explore",
    "Browse public API workspaces from Postman's Explore directory.",
  ],
  s3: ["infrastructure", "Amazon S3", "Read, write, and list objects in S3-compatible storage."],
  salesforce: ["crm", "Salesforce", "Query and update records in Salesforce."],
  sendgrid: [
    "communication",
    "SendGrid",
    "Send email and manage templates and deliverability with SendGrid.",
  ],
  sentry: ["infrastructure", "Sentry", "Triage errors, events, and projects in Sentry."],
  slack: ["communication", "Slack", "Post messages and manage channels and users in Slack."],
  snowflake: ["infrastructure", "Snowflake", "Run SQL queries against Snowflake with the SQL API."],
  spotify: [
    "public-data",
    "Spotify",
    "Browse music, manage playlists, and control playback on Spotify.",
  ],
  sqs: ["infrastructure", "Amazon SQS", "Publish and read event messages through Amazon SQS."],
  stripe: [
    "payments",
    "Stripe",
    "Accept payments and manage customers, subscriptions, and invoices.",
  ],
  stytch: [
    "developer-tools",
    "Stytch",
    "Add sign-in, users, and organizations to your app with Stytch.",
  ],
  telegram: ["communication", "Telegram", "Send messages and build bots on Telegram."],
  twilio: [
    "communication",
    "Twilio",
    "Send SMS, place calls, and manage phone numbers with Twilio.",
  ],
  zendesk: ["crm", "Zendesk", "Manage support tickets and users in Zendesk."],
};

const KEYWORDS: Array<[CategoryId, RegExp]> = [
  ["ai", /\b(llm|ai|machine learning|speech|inference|embedding)/i],
  ["payments", /\b(payment|bank|billing|invoice|finance|commerce|checkout)/i],
  ["crm", /\b(crm|sales|customer|support|ticket|helpdesk)/i],
  ["communication", /\b(chat|messag|email|sms|video call|notification)/i],
  ["infrastructure", /\b(cloud|hosting|database|storage|monitoring|deploy|dns|queue)/i],
  ["productivity", /\b(task|project|calendar|document|notes|productivity|file)/i],
  ["public-data", /\b(weather|map|public|open data|news|music|media)/i],
  ["developer-tools", /\b(code|git|repository|developer|api|ci|build)/i],
];

export function displayFor(
  id: string,
  title: string,
  description: string | null
): { category: CategoryId; name: string; summary: string | null } {
  const known = DISPLAY[id];
  if (known) return { category: known[0], name: known[1], summary: known[2] };
  const text = `${id} ${title} ${description ?? ""}`;
  const category = KEYWORDS.find(([, pattern]) => pattern.test(text))?.[0] ?? "other";
  const name =
    title.replace(/\s+((REST|Web|HTTP|Cloud)\s+)?API(\s+v?\d+(\.\d+)*)?$/i, "").trim() || title;
  return { category, name, summary: description ? shortSummary(id, title, description) : null };
}

/** Trims generated boilerplate down to a single readable sentence. */
export function shortSummary(id: string, title: string, description: string): string | null {
  let text = description.replace(/\s+/g, " ").trim();
  for (const prefix of [
    `Generated UTDK provider client for ${title}.`,
    `UTDK provider clients for ${id}.`,
  ]) {
    if (text.startsWith(prefix)) text = text.slice(prefix.length).trim();
  }
  text = text.replace(
    /^Generated UTDK provider (clients?|types and OpenAPI-backed client) for .*?\.\s*/,
    ""
  );
  if (!text || /^Generated UTDK/.test(text)) return null;
  const sentence = /^(.{20,}?[.!?])(\s|$)/.exec(text)?.[1] ?? text;
  return sentence.length > 140 ? `${sentence.slice(0, 139).replace(/\s+\S*$/, "")}…` : sentence;
}

export const categoryLabel = (id: CategoryId) =>
  CATEGORIES.find((category) => category.id === id)?.label ?? "Other";

export const AUTH_LABELS: Record<string, string> = {
  none: "No key",
  bearer: "Bearer token",
  api_key: "API key",
  basic: "Basic auth",
  fields: "Multiple keys",
  oauth2: "OAuth 2.0",
};
