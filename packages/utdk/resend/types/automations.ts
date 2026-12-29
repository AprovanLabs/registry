import type { Automation, AutomationConnection, AutomationRun, AutomationStep, CancelAutomationRunResponse, CreateAutomationResponse, DeleteAutomationResponse, DuplicateAutomationResponse, ListAutomationRunsResponse, ListAutomationsResponse, PatchAutomationResponse, RetryAutomationRunResponse, StopAutomationResponse } from "./schemas.js";

export type AutomationsOperations = {
  /**
   * Retrieve a list of automations
   */
  list: (input: {
    /** Filter automations by status.  - `enabled`: the automation is on, and new runs start when its trigger event is received. - `disabled`: the automation is off, and no runs start or are in progress. - `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.  */
    status?: "enabled" | "disabled" | "draining";
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListAutomationsResponse>;

  /**
   * Create an automation
   */
  create: (input: {
    /** The name of the automation. */
    name: string;
    /** The initial status of the automation. Defaults to `disabled`. */
    status?: "enabled" | "disabled";
    /** The steps that compose the automation workflow. Must include at least one `trigger` step. */
    steps: (AutomationStep)[];
    /** The connections between steps in the automation graph. */
    connections: (AutomationConnection)[];
  }) => Promise<CreateAutomationResponse>;

  /**
   * Retrieve a single automation
   */
  get: (input: {
    /** The ID of the automation. */
    automation_id: string;
  }) => Promise<Automation>;

  /**
   * Update an automation
   */
  update: (input: {
    /** The name of the automation. */
    name?: string;
    /** The status of the automation. Setting `enabled` on a `disabled` or `draining` automation checks and publishes its latest workflow, including any unpublished draft, then turns it on. Setting `enabled` on an automation that is already `enabled` with a published workflow changes nothing, and an unpublished draft stays unpublished. */
    status?: "enabled" | "disabled";
    /** The steps that compose the automation workflow. Must be provided together with `connections`. */
    steps?: (AutomationStep)[];
    /** The connections between steps in the automation graph. Must be provided together with `steps`. */
    connections?: (AutomationConnection)[];
    /** The ID of the automation. */
    automation_id: string;
  }) => Promise<PatchAutomationResponse>;

  /**
   * Delete an automation
   */
  remove: (input: {
    /** The ID of the automation. */
    automation_id: string;
  }) => Promise<DeleteAutomationResponse>;

  /**
   * Creates a copy of an automation. The copy starts `disabled` and runs only after it is enabled.
   */
  duplicate: (input: {
    /** The ID of the automation. */
    automation_id: string;
  }) => Promise<DuplicateAutomationResponse>;

  /**
   * Stops an automation so no new runs start. By default, runs in progress and runs waiting on the plan's automation run limit are cancelled. Set `drain` to `true` to let runs in progress finish instead.
   */
  stop: (input: {
    /** How to handle runs in progress.  - `false`: the automation becomes `disabled`. Runs in progress and runs waiting on the plan's automation run limit are cancelled. - `true`: no new runs start and runs in progress finish. The automation becomes `draining`, then `disabled` when its last run ends. If no run is in progress, it becomes `disabled` right away.  */
    drain?: boolean;
    /** The ID of the automation. */
    automation_id: string;
  }) => Promise<StopAutomationResponse>;

  /**
   * Retrieve a list of automation runs
   */
  listRuns: (input: {
    /** The ID of the automation. */
    automation_id: string;
    /** Filter runs by status. Comma-separated list of: running, completed, failed, cancelled, quota_exceeded, skipped. */
    status?: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListAutomationRunsResponse>;

  /**
   * Retrieve a single automation run
   */
  getRun: (input: {
    /** The ID of the automation. */
    automation_id: string;
    /** The ID of the automation run. */
    run_id: string;
  }) => Promise<AutomationRun>;

  /**
   * Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished.
   */
  cancelRun: (input: {
    /** The ID of the automation. */
    automation_id: string;
    /** The ID of the automation run. */
    run_id: string;
  }) => Promise<CancelAutomationRunResponse>;

  /**
   * Retries a run that stopped at the plan's automation run limit, or a run that failed with an internal error in the last 30 days. A run that failed because of its setup, such as an unverified domain or a missing template, would fail the same way again, so fix the automation instead. The automation must be enabled.
   */
  retryRun: (input: {
    /** The ID of the automation. */
    automation_id: string;
    /** The ID of the automation run. */
    run_id: string;
  }) => Promise<RetryAutomationRunResponse>;
};
