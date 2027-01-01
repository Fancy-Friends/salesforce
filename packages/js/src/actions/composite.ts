/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/composite.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/composite.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Run up to 25 REST subrequests in one call, where later ones can use earlier
 * results (@{refId.id}), optionally all-or-nothing.
 *
 * POST /services/data/v68.0/composite —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm
 *
 * Notice what is NOT here: no key, no base URL, no mode check, no retry loop,
 * no fake/real branch. This describes the request; callConnector resolves the
 * connection, picks the estate, and either calls Salesforce or calls the
 * faker.
 *
 * sideEffects: unsafe-to-replay.
 */

import {
  callConnector,
  type ConnectorResult,
  type RequestedMode,
  type Transport,
} from "@particle-academy/fancy-connector-core";
import { SALESFORCE } from "../service.js";

export const COMPOSITE_OPERATION = "composite";

export type CompositeOptions = {
  /** The node's resolved config. Keys: compositeRequest, allOrNone. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function salesforceComposite(options: CompositeOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.compositeRequest === undefined || config.compositeRequest === null || config.compositeRequest === "") {
    throw new Error(`composite: "compositeRequest" is required (Subrequests).`);
  }
  if (typeof config.compositeRequest === "string" && config.compositeRequest !== "") {
    try {
      JSON.parse(config.compositeRequest);
    } catch (error) {
      throw new Error(`composite: "compositeRequest" must be JSON: ${(error as Error).message}`);
    }
  }

  return callConnector(SALESFORCE, {
    operation: COMPOSITE_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "POST",
      path: "/services/data/v68.0/composite",
      json: {
        ...(config.compositeRequest !== undefined && config.compositeRequest !== null && config.compositeRequest !== "" ? { "compositeRequest": typeof config.compositeRequest === "string" ? JSON.parse(config.compositeRequest) : config.compositeRequest } : {}),
        ...(config.allOrNone !== undefined && config.allOrNone !== null && config.allOrNone !== "" ? { "allOrNone": Boolean(config.allOrNone) } : {}),
      },
    },
  });
}
