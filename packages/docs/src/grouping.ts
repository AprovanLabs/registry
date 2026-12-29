import type { ToolDescriptor } from "@utdk/protocol";

export type ReferenceGroup = { id: string; title: string; summary?: string; operations: string[] };

/** Largest number of operations one reference page holds. */
export const MAX_GROUP_SIZE = 60;

const HTTP_METHODS = new Set(["get", "post", "put", "patch", "delete", "head", "options"]);
const VERBS = new Set(
  `accept activate add append apply approve archive assign associate attach authenticate authorize
  batch begin build bulk calculate cancel capture change check claim clear clone close collect
  combine compare complete compose configure confirm connect convert copy count create deactivate
  delete deny describe destroy detach disable disconnect discover dismiss download duplicate edit
  enable end enumerate evaluate exchange execute expand expire export extract fetch find finish
  follow fork forward generate get grant handle identify import index infer initiate insert inspect
  install invalidate invite issue join kick leave link list load lock login logout lookup manage mark
  merge migrate modify move mute notify open opt out partial place play poll post preview process
  promote publish purge push put query queue read recall record redeem refresh regenerate register
  rehydrate reject release reload remove rename renew reorder replace replay reply report request
  resend reserve reset resolve respond restore resume retrieve retry reveal revert review revoke
  rotate run sample save schedule search select send set share shutdown sign simulate skip solve
  split start stop store stream submit subscribe swap switch sync tag test toggle track transfer
  transform translate trigger truncate unarchive unassign unblock undo unfollow unlink unlock
  unshare unsubscribe update upgrade upload upsert use validate verify view vote wait watch withdraw
  answer ban pin resolve patch pay refund rate rank`.split(/\s+/u)
);
const FILLER = new Set(
  `a an the all my your new multiple one some single current specific specified and or
  particular given existing paginated multiple`.split(/\s+/u)
);
const STOP = new Set(
  "for by of in on to from with at within under into using across between as".split(" ")
);
const MODIFIERS = new Set(
  `access active admin aggregate aggregated ai api app audio audit auth auto automated
  available beta big bulk business chat child completed crypto custom data default dedicated dev developer
  directory email external fine global incoming internal live local magic manual mobile multi online other
  outbound partial payment personal private public remote saved shared smart social standard system test third
  unified user vector web`.split(/\s+/u)
);
const NOUNS_THAT_LOOK_LIKE_VERBS = new Set([
  "batch",
  "run",
  "upload",
  "download",
  "export",
  "import",
  "sync",
  "report",
  "store",
  "tag",
  "pin",
  "ban",
  "sample",
  "schedule",
  "share",
  "test",
  "use",
  "view",
  "vote",
  "record",
  "request",
  "reply",
  "link",
  "open",
  "end",
  "change",
  "issue",
  "mark",
  "post",
  "play",
  "queue",
  "stream",
  "index",
  "rate",
  "rank",
  "split",
  "switch",
  "track",
  "watch",
  "default",
  "release",
  "answer",
  "build",
  "check",
  "contact",
  "copy",
  "count",
  "load",
  "lock",
  "partial",
  "process",
  "return",
  "review",
  "search",
  "select",
  "sign",
  "start",
  "stop",
  "transfer",
  "trigger",
  "out",
]);
const MASS = new Set(
  `about access analytics audio auth billing data freebusy health info metadata money news oauth people
  search settings setup status storage usage weather aws azure api ai`.split(/\s+/u)
);
const VERSION = /^v\d+$|^\d+$/u;

export function words(value: string): string[] {
  const raw = value
    .replace(/([bBmM]2[bBmM])V(?=\d)/gu, "$1 V")
    .replace(/([A-Z]+)([A-Z][a-z])/gu, "$1 $2")
    .replace(/([a-z])([A-Z])/gu, "$1 $2")
    .replace(/([A-Za-z])(\d)/gu, "$1 $2")
    .replace(/(\d)([A-Z][a-z])/gu, "$1 $2")
    .split(/[^A-Za-z0-9]+/u)
    .filter(Boolean);
  const out: string[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const word = raw[i]!;
    const next = raw[i + 1];
    // Rejoin acronyms the splitter breaks, such as S Objects and O Auth.
    const single = /^[A-Za-z]$/u.test(word) && !["a", "n", "z"].includes(word.toLowerCase());
    if (
      next &&
      single &&
      (/^\d/u.test(next) || (word === word.toUpperCase() && next[0] === next[0]!.toUpperCase()))
    ) {
      out.push(`${word}${next}`.toLowerCase());
      i += 1;
    } else out.push(word.toLowerCase());
  }
  return out;
}

export function slugify(value: string): string {
  return words(value).join("-") || "general";
}

export function titleize(value: string): string {
  const sentence = words(value).join(" ");
  return sentence ? sentence.charAt(0).toUpperCase() + sentence.slice(1) : "General";
}

function singular(word: string): string {
  if (MASS.has(word)) return word;
  if (word === "children") return "child";
  if (word.endsWith("ies") && word.length > 4) return `${word.slice(0, -3)}y`;
  if (/(sses|xes|ches|shes|uses|ases|ises)$/u.test(word) && !/(bases|cases|ises|ases)$/u.test(word))
    return word.slice(0, -2);
  if (word.endsWith("s") && !/(ss|us|is|ous|ics)$/u.test(word) && word.length > 3)
    return word.slice(0, -1);
  return word;
}

function plural(word: string): string {
  if (MASS.has(word) || word.length < 3) return word;
  if (word === "child") return "children";
  if (/[^aeiou]y$/u.test(word)) return `${word.slice(0, -1)}ies`;
  if (/(s|x|ch|sh)$/u.test(word)) return `${word}es`;
  return `${word}s`;
}

const SUMMARY_SKIP = new Set([
  "this",
  "that",
  "method",
  "used",
  "use",
  "allows",
  "you",
  "to",
  "can",
  "endpoint",
  "returns",
  "return",
  "operation",
  "api",
  "will",
  "is",
  "are",
  "be",
  "which",
  "when",
  "once",
  "given",
  "information",
  "info",
  "details",
  "detail",
  "list",
  "of",
  "the",
  "a",
  "an",
  "your",
  "all",
  "from",
  "in",
  "on",
  "for",
  "by",
  "with",
  "specified",
  "particular",
  "specific",
  "given",
  "new",
  "existing",
  "it",
  "its",
  "or",
  "and",
  "one",
  "more",
]);

function summaryResource(operation: string, summary: string): string[] {
  const name = operation.toLowerCase();
  const candidates = words(summary).filter(
    (word) =>
      word.length > 2 &&
      !VERBS.has(word) &&
      !SUMMARY_SKIP.has(word) &&
      name.includes(singular(word))
  );
  return candidates.slice(0, 1);
}

function resourceWords(
  tool: ToolDescriptor,
  prefix: string | undefined,
  concatenated: boolean
): string[] {
  const segments = tool.operation.split(".");
  if (segments.length > 1) {
    if (!HTTP_METHODS.has(segments[0]!.toLowerCase())) return words(segments[0]!);
    const path = segments.slice(1).filter((segment) => !VERSION.test(segment.toLowerCase()));
    // Use the noun before a batch or action segment, else the leaf's leading noun.
    const leaf = words(path.at(-1) ?? "");
    const leading = leaf[0];
    const parent = path.at(-2)?.toLowerCase();
    const grandparent = path.at(-3)?.toLowerCase();
    if (parent && VERBS.has(parent) && grandparent) return [grandparent];
    if (parent && path.length > 4) return [parent];
    if (
      parent &&
      (!leading || VERBS.has(leading) || singular(parent) === singular(leading)) &&
      path.length > 3
    )
      return [parent];
    return leading ? [leading] : leaf;
  }
  let parts = words(tool.operation);
  if (parts[0] === "deprecated") parts = parts.slice(1);
  if (prefix && parts[0] === prefix && parts.length > 1) parts = parts.slice(1);
  if (parts[0] === "api" && parts.length > 1) {
    parts = parts.slice(1);
    const version = parts.findIndex((part) => /^v\d+$/u.test(part));
    if (version > 0) return parts.slice(0, version);
  }
  parts = parts.filter((part) => !VERSION.test(part) && part !== "route");
  if (parts.length > 1 && VERBS.has(parts[0]!)) {
    let rest = parts.slice(1);
    while (
      rest.length > 1 &&
      (FILLER.has(rest[0]!) || (VERBS.has(rest[0]!) && !NOUNS_THAT_LOOK_LIKE_VERBS.has(rest[0]!)))
    ) {
      rest = rest.slice(1);
    }
    if (rest[0] === "list" && rest[1] === "of") rest = rest.slice(2);
    if (concatenated && rest.length === 1) {
      const guessed = summaryResource(rest[0]!, tool.summary);
      if (guessed.length && guessed[0] !== rest[0]) return guessed;
    }
    const stop = rest.findIndex((part) => STOP.has(part));
    const head = stop > 0 ? rest.slice(0, stop) : stop === 0 ? rest.slice(1) : rest;
    return head.filter((part) => part !== "id" && part !== "s");
  }
  const verbAt = parts.findIndex(
    (part, index) =>
      index > 0 &&
      VERBS.has(part) &&
      (!NOUNS_THAT_LOOK_LIKE_VERBS.has(part) ||
        part === "batch" ||
        part === "run" ||
        part === "upload")
  );
  return verbAt > 0 ? parts.slice(0, verbAt) : parts;
}

/** Splits oversized groups so no reference page grows unbounded. */
export function splitGroup(group: ReferenceGroup): ReferenceGroup[] {
  if (group.operations.length <= MAX_GROUP_SIZE) return [group];
  const count = Math.ceil(group.operations.length / MAX_GROUP_SIZE);
  const size = Math.ceil(group.operations.length / count);
  return Array.from({ length: count }, (_, index) => ({
    ...group,
    id: `${group.id}-${index + 1}`,
    title: `${group.title} (${index + 1} of ${count})`,
    operations: group.operations.slice(index * size, (index + 1) * size),
  }));
}

function label(parts: string[], dotted: boolean): string {
  if (dotted) return parts.join("-");
  const last = parts.length - 1;
  return parts.map((part, index) => (index === last ? plural(singular(part)) : part)).join("-");
}

/** Derives resource groups from the descriptor manifest alone. */
export function defaultGroups(namespace: string, tools: ToolDescriptor[]): ReferenceGroup[] {
  if (tools.length === 0) return [];
  const all = tools.map((tool) => tool.operation);
  if (tools.length <= 8) return [{ id: "operations", title: "Operations", operations: all }];

  const firsts = tools.map((tool) => words(tool.operation)[0]!);
  const shared = firsts[0] && firsts.every((word) => word === firsts[0]) ? firsts[0] : undefined;
  const dotted = tools.every(
    (tool) => tool.operation.includes(".") && !HTTP_METHODS.has(tool.operation.split(".")[0]!)
  );
  const prefix = shared && !VERBS.has(shared) && !dotted ? shared : undefined;

  // Names such as `postSendvideo` glue a verb and noun into one lowercase word.
  const runs = tools.map((tool) => words(tool.operation));
  const concatenated =
    runs.filter(
      (parts) => parts.length === 2 && HTTP_METHODS.has(parts[0]!) && parts[1]!.length > 6
    ).length >
      tools.length / 2 &&
    runs.filter(
      (parts) =>
        parts[1] &&
        [...VERBS].some((verb) => parts[1]!.length > verb.length + 2 && parts[1]!.startsWith(verb))
    ).length >
      tools.length / 3;
  const resources = tools.map((tool) => {
    const found = resourceWords(tool, prefix, concatenated);
    return found.length ? found : words(tool.operation);
  });
  const stem = (parts: string[], depth: number) => parts.slice(0, depth).map(singular).join("-");

  // Skip a root shared by nearly every operation.
  const rootCounts = new Map<string, number>();
  resources.forEach((parts) =>
    rootCounts.set(stem(parts, 1), (rootCounts.get(stem(parts, 1)) ?? 0) + 1)
  );
  const dominant = [...rootCounts].find(([, count]) => count > tools.length * 0.6)?.[0];
  const trimmed = resources.map((parts) =>
    !dotted && dominant && stem(parts, 1) === dominant && parts.length > 1 ? parts.slice(1) : parts
  );

  const clusters = new Map<string, number[]>();
  trimmed.forEach((parts, index) => {
    const key = stem(parts, 1);
    clusters.set(key, [...(clusters.get(key) ?? []), index]);
  });

  const groups: ReferenceGroup[] = [];
  const push = (members: number[], depth: number) => {
    const sample = trimmed[members[0]!]!.slice(0, depth);
    const id = label(sample, dotted);
    groups.push({ id, title: titleize(id), operations: members.map((i) => tools[i]!.operation) });
  };
  for (const members of clusters.values()) {
    const head = trimmed[members[0]!]![0]!;
    if (
      !dotted &&
      (members.length > MAX_GROUP_SIZE || MODIFIERS.has(head) || MODIFIERS.has(singular(head)))
    ) {
      const subs = new Map<string, number[]>();
      for (const index of members) {
        const key = stem(trimmed[index]!, 2);
        subs.set(key, [...(subs.get(key) ?? []), index]);
      }
      const rest: number[] = [];
      for (const [key, sub] of subs) {
        if (key.includes("-") && (sub.length >= 3 || (MODIFIERS.has(head) && sub.length >= 2)))
          push(sub, 2);
        else rest.push(...sub);
      }
      if (rest.length)
        push(
          rest.sort((a, b) => a - b),
          MODIFIERS.has(head) && trimmed[rest[0]!]!.length > 1 && rest.length < 3 ? 2 : 1
        );
      continue;
    }
    push(members, 1);
  }

  const minSize = tools.length > 400 ? 3 : 1;
  const singles = groups.filter((group) => group.operations.length === 1).length;
  const kept: ReferenceGroup[] = [];
  const other: string[] = [];
  for (const group of groups) {
    const size = group.operations.length;
    if (!dotted && (size < minSize || (size === 1 && singles > 6))) other.push(...group.operations);
    else kept.push(group);
  }
  if (kept.length === 0)
    return splitGroup({ id: "operations", title: "Operations", operations: all });
  kept.sort((a, b) => a.id.localeCompare(b.id));
  if (other.length) kept.push({ id: "other", title: "Other operations", operations: other.sort() });

  const seen = new Set<string>();
  return kept
    .map((group) => {
      let id = group.id;
      for (let n = 2; seen.has(id); n += 1) id = `${group.id}-g${n}`;
      seen.add(id);
      return { ...group, id };
    })
    .flatMap(splitGroup);
}
