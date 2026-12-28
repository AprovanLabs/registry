/**
 * Implementations an embedding host supplies for compat entries that declare
 * `host: true`. Without one, such an entry is skipped by fallback resolution
 * and reported unavailable.
 */

import type { InjectableCredential } from "../credentials/types.js";
import type { ProviderModule } from "../executor/index.js";
import { ServiceError, type CoreServiceTool, type ServiceContext } from "../kernel/index.js";
import { assertProbeAvailable, type AvailabilityProbeRunner } from "./availability-probe.js";
import { findInterface, type InterfaceCatalog, type InterfaceCompat } from "./types.js";

/** What the dispatcher resolved for one host call. */
export interface HostCallBinding {
  interface: string;
  provider: string;
  profile?: string;
  /** Profile options merged with the call's options. */
  options: Record<string, unknown>;
  baseUrl?: string;
  credential?: InjectableCredential;
}

interface HostImplementationBase {
  /** Contract id, such as `vfs`. */
  interface: string;
  /** The compat entry's `provider`. */
  provider: string;
  /** Descriptors to advertise; defaults to the module's or the contract's. */
  tools?: CoreServiceTool[];
}

export type HostImplementation = HostImplementationBase &
  (
    | {
        call: (
          ctx: ServiceContext,
          operation: string,
          args: Record<string, unknown>,
          binding: HostCallBinding,
        ) => Promise<unknown>;
        module?: undefined;
      }
    | {
        /** An adapter module run by the provider executor with the resolved credential. */
        module: ProviderModule;
        call?: undefined;
      }
  );

export class HostImplementations {
  private readonly byKey = new Map<string, HostImplementation>();

  constructor(catalog: InterfaceCatalog, implementations: readonly HostImplementation[] = []) {
    for (const implementation of implementations) {
      const { interface: id, provider } = implementation;
      const entry = findInterface(catalog, id)?.compat.find((compat) => compat.provider === provider);
      if (!entry?.host) {
        throw new Error(`hostImplementations: ${id} has no host entry named ${provider}`);
      }
      if (!implementation.call === !implementation.module) {
        throw new Error(`hostImplementations: ${id}/${provider} needs exactly one of call or module`);
      }
      const key = `${id}\0${provider}`;
      if (this.byKey.has(key)) throw new Error(`hostImplementations: ${id}/${provider} is registered twice`);
      this.byKey.set(key, implementation);
    }
  }

  get(id: string, provider: string): HostImplementation | undefined {
    return this.byKey.get(`${id}\0${provider}`);
  }
}

/** Why this server cannot run `entry`, or undefined when it can. */
export async function compatUnavailability(
  deps: { hostImplementations?: HostImplementations; runAvailabilityProbe?: AvailabilityProbeRunner },
  id: string,
  entry: InterfaceCompat,
): Promise<ServiceError | undefined> {
  if (entry.unavailable) return new ServiceError(`${id} resolves to ${entry.provider}: ${entry.unavailable}`, 501);
  if (entry.host && !deps.hostImplementations?.get(id, entry.provider)) {
    return new ServiceError(
      `${id} resolves to ${entry.provider}, which runs in an embedding host, and this server has no host implementation for it.`,
      501,
    );
  }
  if (entry.availabilityProbe) {
    try {
      await assertProbeAvailable(entry.availabilityProbe, deps.runAvailabilityProbe, `${id} / ${entry.provider}`);
    } catch (err) {
      if (err instanceof ServiceError) return err;
      throw err;
    }
  }
  return undefined;
}
