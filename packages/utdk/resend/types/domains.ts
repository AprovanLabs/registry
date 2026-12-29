import type { CreateDomainResponse, DeleteDomainResponse, Domain, DomainCapabilities, DomainClaim, DomainConnectLinkResponse, ListDomainsResponse, UpdateDomainResponseSuccess, VerifyDomainResponse } from "./schemas.js";

export type DomainsOperations = {
  /**
   * Retrieve a list of domains
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListDomainsResponse>;

  /**
   * Create a new domain
   */
  create: (input: {
    /** The name of the domain you want to create. */
    name: string;
    /** The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1 */
    region?: "us-east-1" | "eu-west-1" | "sa-east-1" | "ap-northeast-1";
    /** For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld). */
    custom_return_path?: string;
    /** Track the open rate of each email. */
    open_tracking?: boolean;
    /** Track clicks within the body of each HTML email. */
    click_tracking?: boolean;
    /** TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent. */
    tls?: "opportunistic" | "enforced";
    capabilities?: DomainCapabilities;
    /** The subdomain to use for click and open tracking. */
    tracking_subdomain?: string;
  }) => Promise<CreateDomainResponse>;

  /**
   * Retrieve a single domain
   */
  get: (input: {
    /** The ID of the domain. */
    domain_id: string;
  }) => Promise<Domain>;

  /**
   * Update an existing domain
   */
  update: (input: {
    /** Track the open rate of each email. */
    open_tracking?: boolean;
    /** Track clicks within the body of each HTML email. */
    click_tracking?: boolean;
    /** enforced | opportunistic. */
    tls?: "opportunistic" | "enforced";
    capabilities?: DomainCapabilities;
    /** The subdomain to use for click and open tracking. */
    tracking_subdomain?: string;
    /** The ID of the domain. */
    domain_id: string;
  }) => Promise<UpdateDomainResponseSuccess>;

  /**
   * Remove an existing domain
   */
  remove: (input: {
    /** The ID of the domain. */
    domain_id: string;
  }) => Promise<DeleteDomainResponse>;

  /**
   * Triggers verification of the domain's DNS records including DKIM, SPF, and the tracking CNAME (if a tracking subdomain is configured). Pass `scope` to limit the check to specific records.
   */
  verify: (input: {
    /** Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked. */
    scope?: ("forge")[];
    /** The ID of the domain. */
    domain_id: string;
  }) => Promise<VerifyDomainResponse>;

  /**
   * Put a domain's sending on Resend Forge. The domain must be a sending domain: receive-only domains, domains on a dedicated IP, and domains with legacy DKIM get a `forge_unavailable` error. The response includes the DNS record Forge needs. Add it to your DNS and call the verify domain endpoint with `scope: ["forge"]`, then poll the retrieve domain endpoint until the Forge record's `status` is `verified`. The domain keeps sending through its current records while the Forge record verifies, so there is no interruption. Calling this endpoint again just returns the current state.
   */
  enableForge: (input: {
    /** The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records. */
    custom_return_path?: string;
    /** The ID of the domain. */
    domain_id: string;
  }) => Promise<Domain>;

  /**
   * Returns a Domain Connect link for a domain. The link opens the domain's DNS provider, where the domain owner signs in and approves the records Resend needs. When Domain Connect can't set up the domain at its DNS provider, the response has `supported: false` and no links.
   */
  getConnectLink: (input: {
    /** The ID of the domain. */
    domain_id: string;
  }) => Promise<DomainConnectLinkResponse>;

  /**
   * Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain.
   */
  createClaim: (input: {
    /** The name of the domain you want to claim. */
    name: string;
    /** The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1 */
    region?: "us-east-1" | "eu-west-1" | "sa-east-1" | "ap-northeast-1";
    /** For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld). */
    custom_return_path?: string;
    /** Track the open rate of each email. */
    open_tracking?: boolean;
    /** Track clicks within the body of each HTML email. */
    click_tracking?: boolean;
    /** The subdomain to use for click and open tracking. */
    tracking_subdomain?: string;
  }) => Promise<DomainClaim>;

  /**
   * Retrieve the latest claim for the placeholder domain created by the claim.
   */
  getClaim: (input: {
    /** The ID of the placeholder domain created by the claim. */
    domain_id: string;
  }) => Promise<DomainClaim>;

  /**
   * Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint.
   */
  verifyClaim: (input: {
    /** The ID of the placeholder domain created by the claim. */
    domain_id: string;
  }) => Promise<DomainClaim>;
};
