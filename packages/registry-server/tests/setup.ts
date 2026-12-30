// Suites stub the global fetch. Outbound requests follow that stub here;
// tests/outbound.test.ts covers the guarded transport itself.
import { setGuardedFetchForTesting } from "../src/net/outbound.js";

setGuardedFetchForTesting((url, init) => globalThis.fetch(url, init));
