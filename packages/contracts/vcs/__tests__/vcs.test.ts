import { assertContractDescriptors, registerConformance, type ContractCall } from "@utdk/protocol/conformance";
import { describe, expect, it } from "vitest";
import { vcsConformance } from "../conformance.js";
import { clampDiff, DIFF_TRUNCATION_MARKER, MAX_DIFF_BYTES, requireNumber, requireReviewEvent, requireString, vcsToolDescriptors } from "../index.js";

describe("vcs contract", () => {
  it("declares output schemas", () => {
    assertContractDescriptors(vcsToolDescriptors("vcs"));
  });

  it("validates arguments", () => {
    expect(requireString({ owner: "o" }, "owner", "op")).toBe("o");
    expect(() => requireNumber({ number: 1.5 }, "number", "op")).toThrow(/positive integer/u);
    expect(() => requireReviewEvent({ event: "x" }, "op")).toThrow(/approve/u);
  });

  it("marks truncated diffs", () => {
    expect(clampDiff("a")).toBe("a");
    expect(clampDiff("a".repeat(MAX_DIFF_BYTES + 1)).endsWith(DIFF_TRUNCATION_MARKER)).toBe(true);
  });
});

const pr = { number: 1, title: "t", state: "open", sourceBranch: "head", targetBranch: "main", draft: false, url: "u" };

const memory: ContractCall = async (operation, args) => {
  requireString(args, "owner", operation);
  requireString(args, "repo", operation);
  if (["pullRequests.get", "pullRequests.diff", "pullRequests.comment", "pullRequests.review"].includes(operation)) {
    requireNumber(args, "number", operation);
  }
  switch (operation) {
    case "repos.get":
      return { owner: "o", name: "r", fullName: "o/r", defaultBranch: "main", private: false, url: "u" };
    case "branches.get":
      return { name: args["branch"], sha: "abc" };
    case "files.get":
      return { path: args["path"], ref: args["ref"], content: "x", encoding: "utf8", size: 1 };
    case "pullRequests.get":
      return pr;
    case "pullRequests.list":
      return [pr];
    case "pullRequests.diff":
      return "diff";
    case "pullRequests.create":
      return { ...pr, title: args["title"], sourceBranch: args["sourceBranch"], targetBranch: args["targetBranch"] };
    case "pullRequests.comment":
      return { id: "1", body: args["body"] };
    default:
      requireReviewEvent(args, operation);
      return { id: "1", state: "COMMENTED" };
  }
};

registerConformance(
  { describe, it },
  "memory vcs",
  vcsConformance(() => ({ call: memory }), { owner: "o", repo: "r", pullRequest: 1, file: "README", headBranch: "head" }),
);
