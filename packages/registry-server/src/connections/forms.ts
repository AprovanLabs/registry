// Describes what a person fills in to connect each service.
import type { Connectable, ConnectField } from './types.js';
import type { Declared } from './catalog.js';

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** `warehouse_id` and `accessKeyId` read as "Warehouse ID" and "Access key ID". */
export function words(id: string): string {
  return cap(
    id
      .replace(/([a-z\d])([A-Z])/gu, '$1 $2')
      .replace(/[-_.]+/gu, ' ')
      .trim()
      .toLowerCase()
      .replace(/\b(id|url|api|arn)\b/gu, (w) => w.toUpperCase()),
  );
}

/** A readable name for a service id, spelled as in `hint` when found there. */
export const titleOf = (id: string, hint = ''): string => {
  const plain = (s: string): string =>
    s.toLowerCase().replace(/[^a-z0-9]/gu, '');
  const head = hint.split(/\s+/u).slice(0, 3);
  for (let n = 1; n <= head.length; n++) {
    const name = head.slice(0, n).join(' ');
    if (plain(name) === plain(id) && /^[A-Z0-9]/u.test(name)) return name;
  }
  return id
    .split('/')
    .map((p) => cap(p.replace(/[-_]+/gu, ' ')))
    .join(' ');
};

const field = (
  id: string,
  label = words(id),
  more: Partial<ConnectField> = {},
): ConnectField => ({ id, label, ...more });
const maybe = (id: string, placeholder?: string): ConnectField =>
  field(id, words(id), {
    optional: true,
    ...(placeholder ? { placeholder } : {}),
  });

const AWS = [
  field('accessKeyId', 'Access key ID', { plain: true }),
  field('secretAccessKey', 'Secret access key'),
  field('sessionToken', 'Session token', { optional: true }),
];

/** Hand-written adapters declare no fields, so they are listed here. */
export const ADAPTERS: Record<
  string,
  Pick<Connectable, 'summary' | 'fields' | 'settings'>
> = {
  s3: {
    summary: 'Read, write, and list objects in S3-compatible storage.',
    fields: AWS,
    settings: [
      field('bucket'),
      maybe('region', 'us-east-1'),
      maybe('prefix'),
      maybe('endpoint', 'https://…'),
    ],
  },
  sqs: {
    summary: 'Publish and read event messages through Amazon SQS.',
    fields: AWS,
    settings: [
      field('queue_url', 'Queue URL', {
        placeholder: 'https://sqs.us-east-1.amazonaws.com/…',
      }),
      maybe('topic_arn'),
      maybe('region'),
    ],
  },
  postgres: {
    summary: 'Run SQL queries on a PostgreSQL database.',
    fields: [
      field('token', 'Connection string', {
        placeholder: 'postgres://user:password@host:5432/db',
      }),
    ],
    settings: [],
  },
  snowflake: {
    summary: 'Run SQL queries on Snowflake.',
    fields: [field('token', 'Access token')],
    settings: [
      field('account', 'Account', { placeholder: 'myorg-myaccount' }),
      maybe('database'),
      maybe('schema'),
      maybe('warehouse'),
      maybe('role'),
    ],
  },
  databricks: {
    summary: 'Run SQL queries on Databricks.',
    fields: [field('token', 'Access token')],
    settings: [
      field('host', 'Workspace URL', {
        placeholder: 'https://….cloud.databricks.com',
      }),
      field('warehouse_id'),
    ],
  },
  'cloudflare/sandbox': {
    summary: 'Run code in isolated sandboxes on Cloudflare Containers.',
    fields: [field('token', 'Token')],
    settings: [
      field('baseUrl', 'Worker URL', {
        placeholder: 'https://sandbox.example.workers.dev',
      }),
    ],
  },
  'fly/sprites': {
    summary: 'Run code in isolated sandboxes on Fly.io Sprites.',
    fields: [field('token', 'API token')],
    settings: [],
  },
};

/** Interfaces that more than one service implements. */
export const GROUPS: Record<string, string> = {
  sql: 'a database',
  sandbox: 'a sandbox',
  llm: 'a model provider',
};

const NAMES: Record<string, string> = {
  ddApiKey: 'API key',
  ddApplicationKey: 'Application key',
  apcaApiKeyId: 'API key ID',
  apcaApiSecretKey: 'Secret key',
  authorization: 'Access token',
};

/** The form for a provider that declares its credential. */
export function fromManifest(id: string, d: Declared): Connectable {
  const auth = d.auth;
  const given = auth?.kind === 'none' ? [] : (auth?.fields ?? []);
  const fields: ConnectField[] =
    auth?.kind === 'none'
      ? []
      : given.length <= 1
        ? [
            field(
              given[0]?.id ?? 'token',
              {
                api_key: 'API key',
                oauth2: 'Access token',
              }[auth?.kind as string] ?? 'API token',
            ),
          ]
        : given.map((f, i) =>
            field(
              f.id,
              NAMES[f.id] ??
                (/^[A-Z][a-z]/u.test(f.label) ? f.label : words(f.id)),
              {
                ...(f.optional ? { optional: true } : {}),
                ...((auth?.kind === 'basic' && i === 0) ||
                /^(username|clientId|accessKeyId)$/u.test(f.id)
                  ? { plain: true }
                  : {}),
              },
            ),
          );
  const settings = (auth?.hostParams ?? []).map((k) => {
    const required = auth?.requiredHostParams?.includes(k) ?? false;
    const hint = d.hostDefaults[k];
    return field(k, words(k), {
      ...(required ? {} : { optional: true }),
      ...(hint ? { placeholder: hint } : {}),
    });
  });
  return {
    id,
    name: titleOf(id, d.title),
    summary: d.description,
    namespace: id,
    methods: ['key'],
    fields,
    settings,
    ...(auth?.kind === 'oauth2'
      ? {
          note: 'This service normally uses sign-in. A pasted access token works until it expires.',
        }
      : {}),
    readable: d.readable,
  };
}
