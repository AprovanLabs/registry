import type { CommentList, OrganizationList, SearchResults, TicketList, TicketResponse, UserList, UserResponse } from "./schemas.js";

export type ZendeskClient = {
  /**
   * Returns a list of all tickets in the Zendesk account. Tickets are sorted by creation date in descending order by default. Use pagination parameters to retrieve large result sets.
   */
  listTickets: (input: {
    /** Page number for pagination */
    page?: number;
    /** Number of tickets per page (max 100) */
    per_page?: number;
    /** Field to sort results by */
    sort_by?: "created_at" | "updated_at" | "priority" | "status" | "ticket_type";
    /** Sort direction */
    sort_order?: "asc" | "desc";
  }) => Promise<TicketList>;

  /**
   * Create a new support ticket. You can set the subject, description, priority, type, requester, assignee, tags, and custom fields. A ticket must have at minimum a subject or description.
   */
  createTicket: (input: {
    ticket: { subject?: string; comment?: { body?: string; html_body?: string }; requester_id?: number; assignee_id?: number; group_id?: number; organization_id?: number; priority?: "urgent" | "high" | "normal" | "low"; status?: "new" | "open" | "pending" | "hold" | "solved"; type?: "problem" | "incident" | "question" | "task"; tags?: (string)[] };
  }) => Promise<TicketResponse>;

  /**
   * Returns the details of a specific ticket by its ID, including subject, description, status, priority, requester, assignee, tags, and custom field values.
   */
  getTicket: (input: {
    /** The ticket ID */
    ticketId: number;
  }) => Promise<TicketResponse>;

  /**
   * Update one or more properties of a ticket. You can change the subject, status, priority, assignee, tags, and other fields. Only include the fields you want to change.
   */
  updateTicket: (input: {
    ticket: { subject?: string; status?: "new" | "open" | "pending" | "hold" | "solved" | "closed"; priority?: "urgent" | "high" | "normal" | "low"; assignee_id?: number; tags?: (string)[]; comment?: { body?: string; public?: boolean } };
    /** The ticket ID */
    ticketId: number;
  }) => Promise<TicketResponse>;

  /**
   * Permanently delete a ticket and all its associated comments. This action cannot be undone. Deleted tickets are moved to the account's deleted tickets list for 30 days before permanent deletion.
   */
  deleteTicket: (input: {
    /** The ticket ID */
    ticketId: number;
  }) => Promise<undefined>;

  /**
   * Returns all comments on a ticket, including public replies and internal notes. Comments are sorted by creation date in ascending order.
   */
  listTicketComments: (input: {
    /** The ticket ID */
    ticketId: number;
    /** Page number */
    page?: number;
    /** Comments per page */
    per_page?: number;
  }) => Promise<CommentList>;

  /**
   * Returns a list of users in the account. Includes end-users (customers), agents, and administrators. Use filters to narrow results by role or organization.
   */
  listUsers: (input: {
    /** Filter by user role */
    role?: "end-user" | "agent" | "admin";
    page?: number;
    per_page?: number;
  }) => Promise<UserList>;

  /**
   * Returns the profile of a specific user including their name, email, role, organization membership, and custom user fields.
   */
  getUser: (input: {
    /** The user ID */
    userId: number;
  }) => Promise<UserResponse>;

  /**
   * Returns all organizations in the account. Organizations group users together and can be used to manage shared tickets and visibility rules.
   */
  listOrganizations: (input: {
    page?: number;
    per_page?: number;
  }) => Promise<OrganizationList>;

  /**
   * Search tickets, users, organizations, groups, and other Zendesk objects using Zendesk's search syntax. Supports filtering by field values, date ranges, and full-text search.
   */
  search: (input: {
    /** Search query using Zendesk search syntax (e.g. 'type:ticket status:open priority:high') */
    query: string;
    /** Field to sort results by */
    sort_by?: string;
    /** Sort direction */
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
  }) => Promise<SearchResults>;
};

export * from "./schemas.js";
