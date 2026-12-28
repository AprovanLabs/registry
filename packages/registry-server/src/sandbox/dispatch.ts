import type { SandboxRunOptions } from "./quickjs.js";
import type { CallContext } from "../config/types.js";
import type { Dispatcher } from "../dispatch/index.js";

/** Routes guest tool calls into the shared dispatch pipeline. */
export function sandboxDispatcher(dispatcher: Dispatcher, ctx: CallContext): SandboxRunOptions["dispatch"] {
  return async (namespace, path, args, profile, call) => {
    // Positional args follow the SDK call convention: a single object
    // argument is the operation's named args.
    const argObject =
      args.length === 1 && typeof args[0] === "object" && args[0] !== null
        ? (args[0] as Record<string, unknown>)
        : args.length === 0
          ? {}
          : { args };
    const result = await dispatcher.dispatch(ctx, namespace, path, argObject, {
      ...(profile !== undefined ? { profile } : {}),
      ...(call?.options !== undefined ? { options: call.options } : {}),
      ...(call ? { signal: call.signal } : {}),
    });
    // The guest boundary is JSON strings; buffer stream results.
    if (result.kind === "stream") return new Response(result.stream).text();
    return result.data;
  };
}
