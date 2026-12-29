import { VARIABLE_PATTERN } from "./paths.js";
import type { UnitKind } from "./types.js";
import type { JsonSchema } from "@utdk/protocol";

const text = (min: number, max: number): JsonSchema => ({
  type: "string",
  minLength: min,
  maxLength: max,
});
const list = (items: JsonSchema, minItems: number, maxItems: number): JsonSchema => ({
  type: "array",
  items,
  minItems,
  maxItems,
});
const object = (properties: Record<string, JsonSchema>, optional: string[] = []): JsonSchema => ({
  type: "object",
  additionalProperties: false,
  required: Object.keys(properties).filter((key) => !optional.includes(key)),
  properties,
});
const slug: JsonSchema = { type: "string", pattern: "^[a-z0-9]+(-[a-z0-9]+)*$", maxLength: 60 };
const line = text(8, 240);
const prose = text(20, 1600);
const args: JsonSchema = {
  type: "object",
  description: "Arguments for the operation, valid against its inputSchema.",
};
const variable: JsonSchema = { type: "string", pattern: VARIABLE_PATTERN };
const field = text(1, 160);
const example = {
  args,
  description: text(8, 300),
  read: { ...list(field, 1, 4), description: "Fields of this call's result, such as items[0].id." },
};
const call = object({ operation: text(1, 200), ...example }, ["description", "read"]);
const guideCall = object(
  {
    operation: text(1, 200),
    as: variable,
    args,
    bind: {
      type: "object",
      description: "Argument path to a guide input or an earlier result field, such as file.name.",
      additionalProperties: field,
    },
    description: text(8, 300),
  },
  ["description", "bind"]
);

/** The JSON shape an agent writes for each kind of unit. */
export const CONTENT_SCHEMAS: Record<UnitKind, JsonSchema> = {
  overview: object({
    summary: text(40, 600),
    audience: prose,
    capabilities: list(line, 3, 8),
  }),
  quickstart: object({
    connect: prose,
    call,
    result: prose,
  }),
  authentication: object(
    {
      summary: prose,
      setup: list(text(10, 400), 1, 8),
      scopes: list(object({ name: text(1, 120), description: line }), 0, 12),
      docsUrl: { type: "string", pattern: "^https://\\S+$" },
    },
    ["docsUrl"]
  ),
  guides: object({
    guides: list(
      object(
        {
          id: slug,
          title: text(6, 80),
          summary: text(20, 300),
          inputs: {
            type: "object",
            description: "Named values the reader supplies, reused across steps.",
            additionalProperties: { type: ["string", "number", "boolean"] },
          },
          steps: list(
            object(
              {
                title: text(4, 80),
                body: text(15, 1200),
                call: guideCall,
                show: list(field, 1, 4),
              },
              ["call", "show"]
            ),
            2,
            8
          ),
        },
        ["inputs"]
      ),
      3,
      6
    ),
  }),
  concepts: object({
    pagination: prose,
    errors: prose,
    rateLimits: prose,
    webhooks: prose,
  }),
  groups: object({
    groups: list(
      object({
        id: slug,
        title: text(2, 60),
        summary: text(10, 300),
        operations: list(text(1, 200), 1, 5000),
      }),
      1,
      200
    ),
  }),
  operation: object(
    {
      summary: line,
      notes: text(10, 1000),
      example: object(example, ["description", "read"]),
    },
    ["notes"]
  ),
};
