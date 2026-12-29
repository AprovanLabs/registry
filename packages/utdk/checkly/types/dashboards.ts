import type { Dashboard, DashboardTagList, DashboardsList, Keys, Width } from "./schemas.js";

export type DashboardsOperations = {
  /**
   * Lists all current dashboards in your account.
   */
  list: (input: {
    /** Limit the number of results */
    limit?: number;
    /** Page number */
    page?: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<DashboardsList>;

  /**
   * Creates a new dashboard. Will return a 409 when attempting to create a dashboard with a custom URL or custom domain that is already taken.
   */
  create: (input: {
    /** A subdomain name under "checklyhq.com". Needs to be unique across all users. */
    customUrl?: string;
    /** A custom user domain, e.g. "status.example.com". See the docs on updating your DNS and SSL usage. */
    customDomain?: string;
    /** A URL pointing to an image file. */
    logo?: string;
    /** A URL pointing to an image file used as dashboard favicon. */
    favicon?: string;
    /** A URL link to redirect when dashboard logo is clicked on. */
    link?: string;
    /** A piece of text displayed at the top of your dashboard. */
    header: string;
    /** A piece of text displayed below the header or title of your dashboard. */
    description?: string;
    width?: Width;
    /** How often to refresh the dashboard in seconds. */
    refreshRate?: 60 | 300 | 600;
    /** Determines of pagination is on or off. */
    paginate?: boolean;
    /** How often to trigger pagination in seconds. */
    paginationRate?: 30 | 60 | 300;
    /** Sort checks by status with failing checks first. */
    sortByStatus?: boolean;
    /** Number of checks displayed per page. */
    checksPerPage?: number;
    /** When to use AND operator for tags lookup. */
    useTagsAndOperator?: boolean;
    /** Show or hide the tags on the dashboard. */
    hideTags?: boolean;
    /** Enable or disable incidents on the dashboard. */
    enableIncidents?: boolean;
    /** Expand or collapse checks on the dashboard. */
    expandChecks?: boolean;
    tags?: DashboardTagList;
    /** Show or hide header and description on the dashboard. */
    showHeader?: boolean;
    /** Show or hide check run links on the dashboard. */
    showCheckRunLinks?: boolean;
    /** Show or hide group names on the dashboard. */
    showGroupNames?: boolean;
    /** Custom CSS to be applied to the dashboard. */
    customCSS?: string;
    /** Determines if the dashboard is public or private. */
    isPrivate?: boolean;
    /** Show or hide the P95 stats on the dashboard. */
    showP95?: boolean;
    /** Show or hide the P99 stats on the dashboard. */
    showP99?: boolean;
    keys?: Keys;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Dashboard>;

  /**
   * Show details of a specific dashboard.<br><br><b>Rate-limiting is applied to this endpoint, you can send 10 requests / 20 seconds at most.<b>
   */
  get: (input: {
    dashboardId: string;
    type?: "customUrl" | "customDomain";
  }) => Promise<Dashboard>;

  /**
   * Updates a dashboard. Will return a 409 when attempting to create a dashboard with a custom URL or custom domain that is already taken.
   */
  replace: (input: {
    /** A custom user domain, e.g. "status.example.com". See the docs on updating your DNS and SSL usage. */
    customDomain?: string;
    /** A subdomain name under "checklyhq.com". Needs to be unique across all users. */
    customUrl?: string;
    /** A URL pointing to an image file. */
    logo?: string;
    /** A URL pointing to an image file used as dashboard favicon. */
    favicon?: string;
    /** A URL link to redirect when dashboard logo is clicked on. */
    link?: string;
    /** A piece of text displayed below the header or title of your dashboard. */
    description?: string;
    width?: Width;
    /** How often to refresh the dashboard in seconds. */
    refreshRate?: 60 | 300 | 600;
    /** Determines of pagination is on or off. */
    paginate?: boolean;
    /** How often to trigger pagination in seconds. */
    paginationRate?: 30 | 60 | 300;
    /** Sort checks by status with failing checks first. */
    sortByStatus?: boolean;
    /** Number of checks displayed per page. */
    checksPerPage?: number;
    /** When to use AND operator for tags lookup. */
    useTagsAndOperator?: boolean;
    /** Show or hide the tags on the dashboard. */
    hideTags?: boolean;
    /** Enable or disable incidents on the dashboard. */
    enableIncidents?: boolean;
    /** Expand or collapse checks on the dashboard. */
    expandChecks?: boolean;
    tags?: DashboardTagList;
    /** Show or hide header and description on the dashboard. */
    showHeader?: boolean;
    /** Show or hide check run links on the dashboard. */
    showCheckRunLinks?: boolean;
    /** Show or hide group names on the dashboard. */
    showGroupNames?: boolean;
    /** Custom CSS to be applied to the dashboard. */
    customCSS?: string;
    /** Determines if the dashboard is public or private. */
    isPrivate?: boolean;
    /** Show or hide the P95 stats on the dashboard. */
    showP95?: boolean;
    /** Show or hide the P99 stats on the dashboard. */
    showP99?: boolean;
    keys?: Keys;
    /** A piece of text displayed at the top of your dashboard. */
    header?: string;
    dashboardId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Dashboard>;

  /**
   * Permanently removes a dashboard.
   */
  delete: (input: {
    dashboardId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<undefined>;
};
