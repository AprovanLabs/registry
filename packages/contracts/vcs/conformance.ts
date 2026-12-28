import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import {
  vcsToolDescriptors,
  type VcsBranch,
  type VcsComment,
  type VcsFileContent,
  type VcsPullRequest,
  type VcsRepo,
  type VcsRepoRef,
  type VcsReview,
} from "./index.js";

/** A repository the implementation under test can reach. */
export interface VcsConformanceFixture extends VcsRepoRef {
  /** An open pull request in that repository. */
  pullRequest: number;
  /** A UTF-8 file on the default branch. */
  file: string;
  /** A branch a new pull request may be opened from. */
  headBranch: string;
}

/** Cases every `@utdk/vcs` implementation passes. */
export function vcsConformance(factory: ConformanceFactory, fixture: VcsConformanceFixture): ConformanceCase[] {
  const suite = conformanceSuite(vcsToolDescriptors("vcs"), factory);
  const repo = { owner: fixture.owner, repo: fixture.repo };
  const pr = { ...repo, number: fixture.pullRequest };

  suite.test("reads a repository, its default branch, and a file", async (call) => {
    const found = await call<VcsRepo>("repos.get", repo);
    equal(found.fullName, `${repo.owner}/${repo.repo}`, "repository name");
    const branch = await call<VcsBranch>("branches.get", { ...repo, branch: found.defaultBranch });
    equal(branch.name, found.defaultBranch, "branch name");
    check(branch.sha, "a branch points at a commit");
    const file = await call<VcsFileContent>("files.get", { ...repo, path: fixture.file, ref: found.defaultBranch });
    equal([file.path, file.ref, file.encoding], [fixture.file, found.defaultBranch, "utf8"], "file");
    equal(new TextEncoder().encode(file.content).length, file.size, "file size");
  });

  suite.test("reads, lists, and diffs pull requests", async (call) => {
    const found = await call<VcsPullRequest>("pullRequests.get", pr);
    equal([found.number, found.state], [pr.number, "open"], "pull request");
    const open = await call<VcsPullRequest[]>("pullRequests.list", repo);
    check(open.some((one) => one.number === pr.number), "the open pull request is listed");
    const diff = await call<string>("pullRequests.diff", pr);
    check(diff.length > 0, "a diff has content");
  });

  suite.test("comments on, reviews, and opens pull requests", async (call) => {
    const comment = await call<VcsComment>("pullRequests.comment", { ...pr, body: "conformance" });
    equal(comment.body, "conformance", "comment body");
    const review = await call<VcsReview>("pullRequests.review", { ...pr, event: "comment", body: "conformance" });
    check(review.id && review.state, "a review has an id and state");
    const { defaultBranch } = await call<VcsRepo>("repos.get", repo);
    const created = await call<VcsPullRequest>("pullRequests.create", {
      ...repo,
      title: "conformance",
      sourceBranch: fixture.headBranch,
      targetBranch: defaultBranch,
    });
    equal([created.title, created.sourceBranch, created.targetBranch], ["conformance", fixture.headBranch, defaultBranch], "created pull request");
  });

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("repos.get", { owner: repo.owner }), 400, "missing repo");
    await rejects(call("pullRequests.get", { ...repo, number: 0 }), 400, "invalid number");
    await rejects(call("pullRequests.review", { ...pr, event: "maybe" }), 400, "invalid event");
  });
  return suite.cases;
}
