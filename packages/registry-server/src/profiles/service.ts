/**
 * Profile domain service — CRUD with write-time validation (tech-plan D3),
 * grants (D12), and the caller-facing error copy the UX doc makes normative.
 *
 * Validation happens at write time, not first dispatch: an interface profile
 * must name a compat provider that implements the interface; a pinned
 * credential must exist in the tenant and belong to the executing provider.
 */

import { ServiceError } from "../kernel/index.js";
import { isGrantAccess } from "../storage/grant-access.js";
import { UniqueConstraintError } from "../storage/sql-client.js";
import { findInterface, type InterfaceCatalog, type InterfaceCompat } from "../catalog/types.js";
import { compatUnavailability, type HostImplementations } from "../catalog/host.js";
import {
  assertProbeAvailable,
  type AvailabilityProbeRunner,
} from "../catalog/availability-probe.js";
import type { CredentialService } from "../credentials/service.js";
import type { CallContext } from "../config/types.js";
import type {
  GrantAccess,
  GrantStore,
  GrantSubject,
  ProfileGrantRow,
  ProfileLimits,
  ProfileRow,
  ProfileStore,
  ProfileTargetKind,
} from "../storage/types.js";

/** Any non-empty string; `default` is the reserved name for bare-namespace dispatch. */
function isValidProfileName(name: string): boolean {
  return typeof name === "string" && name.length > 0;
}

export interface ProfileCreateInput {
  name: string;
  target: { kind: "interface"; interface: string } | { kind: "provider"; provider: string };
  /** Interface targets: the executing compat provider. */
  provider?: string;
  credentialId?: string;
  options?: Record<string, unknown>;
  limits?: ProfileLimits;
}

export interface ProfileUpdateInput {
  name?: string;
  provider?: string;
  /** `null` clears the pin. */
  credentialId?: string | null;
  options?: Record<string, unknown>;
  limits?: ProfileLimits | null;
}

export class ProfileService {
  constructor(
    private readonly store: ProfileStore,
    private readonly grantStore: GrantStore,
    private readonly credentials: CredentialService,
    private readonly catalog: InterfaceCatalog,
    private readonly runAvailabilityProbe?: AvailabilityProbeRunner,
    private readonly hostImplementations?: HostImplementations,
  ) {}

  private async assertAvailable(id: string, compat: InterfaceCompat): Promise<void> {
    const unavailable = await compatUnavailability(
      {
        ...(this.hostImplementations ? { hostImplementations: this.hostImplementations } : {}),
        ...(this.runAvailabilityProbe ? { runAvailabilityProbe: this.runAvailabilityProbe } : {}),
      },
      id,
      compat,
    );
    if (unavailable) throw unavailable;
  }

  // -------------------------------------------------------------------------
  // CRUD
  // -------------------------------------------------------------------------

  async create(ctx: CallContext, input: ProfileCreateInput): Promise<ProfileRow> {
    if (!isValidProfileName(input.name)) {
      throw new ServiceError(`Invalid profile name — must be a non-empty string.`, 400);
    }
    const targetKind: ProfileTargetKind = input.target.kind;
    const targetId =
      input.target.kind === "interface" ? input.target.interface : input.target.provider;

    let executingProvider: string;
    if (input.target.kind === "interface") {
      const def = findInterface(this.catalog, targetId);
      if (!def) {
        throw new ServiceError(`Unknown interface: ${targetId}`, 404);
      }
      if (!input.provider) {
        throw new ServiceError(
          `An interface profile must name its executing provider. ${targetId} implementations: ${def.compat.map((c) => c.provider).join(", ")}`,
          400,
        );
      }
      const compat = def.compat.find((entry) => entry.provider === input.provider);
      if (!compat) {
        throw new ServiceError(
          `${input.provider} does not implement ${targetId}. Compatible: ${def.compat.map((c) => c.provider).join(", ")}`,
          400,
        );
      }
      await this.assertAvailable(targetId, compat);
      executingProvider = compat.provider;
    } else {
      if (input.provider && input.provider !== targetId) {
        throw new ServiceError(
          `A provider profile's target IS its provider — got target ${targetId} with provider ${input.provider}`,
          400,
        );
      }
      executingProvider = targetId;
      const alias = this.catalog.llmAliases.find((entry) => entry.id === targetId);
      if (alias?.availabilityProbe) {
        await assertProbeAvailable(
          alias.availabilityProbe,
          this.runAvailabilityProbe,
          alias.id,
        );
      }
    }

    // Credential existence + provider match, at write time (profiles spec
    // "Credential reference validated at write time").
    if (input.credentialId) {
      try {
        await this.credentials.resolveById(ctx.tenantId, input.credentialId, executingProvider);
      } catch (err) {
        throw new ServiceError(err instanceof Error ? err.message : String(err), 400);
      }
    }

    try {
      return await this.store.create(ctx.tenantId, {
        name: input.name,
        targetKind,
        targetId,
        ...(input.target.kind === "interface" ? { provider: executingProvider } : {}),
        ...(input.credentialId ? { credentialId: input.credentialId } : {}),
        options: input.options ?? {},
        ...(input.limits ? { limits: input.limits } : {}),
        createdBy: ctx.principal,
      });
    } catch (err) {
      if (err instanceof UniqueConstraintError) {
        throw new ServiceError(
          `A ${targetId} profile named "${input.name}" already exists in this tenant.`,
          409,
        );
      }
      throw err;
    }
  }

  async update(ctx: CallContext, id: string, patch: ProfileUpdateInput): Promise<ProfileRow> {
    const existing = await this.store.getById(ctx.tenantId, id);
    if (!existing) throw new ServiceError(`No profile with id ${id}`, 404);

    if (patch.name !== undefined && !isValidProfileName(patch.name)) {
      throw new ServiceError(
        `Invalid profile name "${patch.name}" — must be a non-empty string.`,
        400,
      );
    }

    let executingProvider =
      existing.targetKind === "interface" ? (existing.provider ?? "") : existing.targetId;
    if (patch.provider !== undefined) {
      if (existing.targetKind !== "interface") {
        throw new ServiceError("Only interface profiles carry an executing provider.", 400);
      }
      const def = findInterface(this.catalog, existing.targetId);
      const compat = def?.compat.find((entry) => entry.provider === patch.provider);
      if (!def || !compat) {
        throw new ServiceError(
          `${patch.provider} does not implement ${existing.targetId}.` +
            (def ? ` Compatible: ${def.compat.map((c) => c.provider).join(", ")}` : ""),
          400,
        );
      }
      await this.assertAvailable(existing.targetId, compat);
      executingProvider = compat.provider;
    }

    if (typeof patch.credentialId === "string") {
      try {
        await this.credentials.resolveById(ctx.tenantId, patch.credentialId, executingProvider);
      } catch (err) {
        throw new ServiceError(err instanceof Error ? err.message : String(err), 400);
      }
    }

    try {
      const updated = await this.store.update(ctx.tenantId, id, {
        ...(patch.name !== undefined ? { name: patch.name } : {}),
        ...(patch.provider !== undefined ? { provider: patch.provider } : {}),
        ...(patch.credentialId !== undefined
          ? { credentialId: patch.credentialId ?? undefined }
          : {}),
        ...(patch.options !== undefined ? { options: patch.options } : {}),
        ...(patch.limits !== undefined ? { limits: patch.limits ?? undefined } : {}),
      });
      return updated!;
    } catch (err) {
      if (err instanceof UniqueConstraintError) {
        throw new ServiceError(
          `A ${existing.targetId} profile named "${patch.name}" already exists in this tenant.`,
          409,
        );
      }
      throw err;
    }
  }

  async delete(ctx: CallContext, id: string): Promise<void> {
    const deleted = await this.store.delete(ctx.tenantId, id);
    if (!deleted) throw new ServiceError(`No profile with id ${id}`, 404);
  }

  get(ctx: CallContext, id: string): Promise<ProfileRow | undefined> {
    return this.store.getById(ctx.tenantId, id);
  }

  list(
    ctx: CallContext,
    filter?: { targetKind?: ProfileTargetKind; targetId?: string },
  ): Promise<ProfileRow[]> {
    return this.store.list(ctx.tenantId, filter);
  }

  // -------------------------------------------------------------------------
  // Grants
  // -------------------------------------------------------------------------

  /** Grants a profile, or changes the access of an existing grant. See `GrantStore.grant`. */
  async grant(
    ctx: CallContext,
    profileId: string,
    subject: GrantSubject,
    access?: GrantAccess,
  ): Promise<ProfileGrantRow> {
    if (access !== undefined && !isGrantAccess(access)) {
      throw new ServiceError('Grant access must be "read" or "all".', 400);
    }
    const profile = await this.store.getById(ctx.tenantId, profileId);
    if (!profile) throw new ServiceError(`No profile with id ${profileId}`, 404);
    return this.grantStore.grant(ctx.tenantId, profileId, subject, ctx.principal, access);
  }

  async revoke(ctx: CallContext, profileId: string, subject: GrantSubject): Promise<boolean> {
    return this.grantStore.revoke(ctx.tenantId, profileId, subject);
  }

  listGrants(ctx: CallContext, profileId: string): Promise<ProfileGrantRow[]> {
    return this.grantStore.listForProfile(ctx.tenantId, profileId);
  }

  /** The caller's subject set: user id, each group, and the actor identity. */
  static subjectsFor(ctx: CallContext): GrantSubject[] {
    const subjects: GrantSubject[] = [{ kind: "user", id: ctx.principal }];
    for (const groupId of ctx.groupIds) subjects.push({ kind: "group", id: groupId });
    if (ctx.actor) subjects.push({ kind: ctx.actor.kind, id: ctx.actor.id });
    return subjects;
  }

  /** One indexed query resolving every profile granted to this caller (D12). */
  resolveGrantedAccess(ctx: CallContext): Promise<Map<string, GrantAccess>> {
    return this.grantStore.grantedAccess(ctx.tenantId, ProfileService.subjectsFor(ctx));
  }

  /**
   * Canonical provider names reachable through this caller's profile grants.
   * Interface profiles contribute their executing compat provider; provider
   * profiles contribute their target id.
   */
  async grantedProviderNames(ctx: CallContext): Promise<Set<string>> {
    const ids = (await this.resolveGrantedAccess(ctx)).keys();
    const providers = new Set<string>();
    for (const id of ids) {
      const row = await this.store.getById(ctx.tenantId, id);
      if (!row) continue;
      if (row.targetKind === "provider") {
        providers.add(row.targetId);
      } else if (row.provider) {
        providers.add(row.provider);
      }
    }
    return providers;
  }
}
