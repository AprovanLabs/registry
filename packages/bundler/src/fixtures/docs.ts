import { type UnitKind } from "@utdk/docs";
import type { ProviderManifest } from "@utdk/protocol";

export function fixtureManifest(): ProviderManifest {
  return {
    protocolVersion: 1,
    namespace: "acme",
    title: "Acme API",
    description:
      "Acme manages widgets for small teams. " +
      "It also tracks orders placed against those widgets. ".repeat(3),
    baseUrl: "https://api.acme.dev/v1",
    auth: {
      kind: "bearer",
      fields: [
        { id: "token", label: "Token", in: "header", name: "Authorization", prefix: "Bearer " },
      ],
    },
    tools: [
      {
        namespace: "acme",
        operation: "listWidgets",
        summary: "List widgets",
        effect: "observation",
        inputSchema: {
          type: "object",
          properties: {
            limit: { type: "integer", description: "Page size." },
            state: { type: "string", enum: ["open", "closed"] },
          },
        },
        outputSchema: {
          type: "object",
          properties: { data: { type: "array", items: { type: "object" } } },
        },
        pagination: { type: "offset", limitParam: "limit", offsetParam: "offset" },
      },
      {
        namespace: "acme",
        operation: "getWidget",
        summary: "Get a widget",
        effect: "observation",
        inputSchema: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
        outputSchema: {
          type: "object",
          properties: { id: { type: "string" }, name: { type: "string" } },
        },
      },
      {
        namespace: "acme",
        operation: "createWidget",
        summary: "Create a widget",
        effect: "action",
        inputSchema: {
          type: "object",
          required: ["name"],
          properties: { name: { type: "string" } },
        },
        outputSchema: { type: "object", properties: { id: { type: "string" } } },
      },
    ],
  };
}

const call = { operation: "listWidgets", args: { limit: 5 }, read: ["data"] };

export function fixtureContent(id: string, kind: UnitKind): Record<string, unknown> {
  switch (kind) {
    case "overview":
      return {
        summary: "Acme lets teams create, browse, and look up the widgets they sell.",
        audience: "Backend developers building store fronts.",
        capabilities: ["List all widgets", "Look up one widget", "Create new widgets"],
      };
    case "quickstart":
      return {
        connect: "Create a token in the Acme dashboard.",
        call,
        result: "The result lists the first five widgets.",
      };
    case "authentication":
      return {
        summary: "Acme authenticates requests with a bearer token.",
        setup: ["Open the Acme dashboard."],
        scopes: [],
      };
    case "guides":
      return {
        guides: ["browse", "filter", "sync"].map((guide) => ({
          id: guide,
          title: `Guide to ${guide} widgets`,
          summary: `How to ${guide} widgets in Acme.`,
          steps: [
            {
              title: "List widgets",
              body: "Fetch the first page of widgets.",
              call: { operation: "listWidgets", as: "page", args: { limit: 5 } },
            },
            {
              title: "Open a widget",
              body: "Fetch the first widget from that page.",
              call: {
                operation: "getWidget",
                as: "widget",
                args: {},
                bind: { id: "page.data[0].id" },
              },
              show: ["widget.name"],
            },
          ],
        })),
      };
    case "concepts":
      return {
        pagination: "Lists use offset pagination with a limit.",
        errors: "Unknown widgets return a not found error.",
        rateLimits: "Back off when Acme reports a rate limit.",
        webhooks: "Acme has no webhooks, so poll for changes.",
      };
    case "groups":
      return {
        groups: [
          {
            id: "widgets",
            title: "Widgets",
            summary: "Manage widgets in your catalog.",
            operations: fixtureManifest().tools.map((tool) => tool.operation),
          },
        ],
      };
    case "operation": {
      const operation = id.slice("operations/".length);
      const args =
        operation === "getWidget"
          ? { id: "wdg_1" }
          : operation === "createWidget"
            ? { name: "Blue widget" }
            : operation === "listWidgets"
              ? { limit: 10, state: "open" }
              : {};
      return {
        summary: `Performs ${operation} on the catalog.`,
        example: { args, read: [operation === "listWidgets" ? "data" : "id"] },
      };
    }
  }
}
