/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/query-all.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/query-all.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Run a SOQL query that also returns deleted and archived records (queryAll).
 *
 * GET /services/data/v68.0/queryAll —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_queryall.htm
 *
 * Notice what is NOT here: no key, no base URL, no mode check, no retry loop,
 * no fake/real branch. This describes the request; callConnector resolves the
 * connection, picks the estate, and either calls Salesforce or calls the
 * faker.
 */

import {
  callConnector,
  type ConnectorResult,
  type RequestedMode,
  type Transport,
} from "@particle-academy/fancy-connector-core";
import { SALESFORCE } from "../service.js";

export const QUERY_ALL_OPERATION = "query_all";

export type QueryAllOptions = {
  /** The node's resolved config. Keys: q. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function salesforceQueryAll(options: QueryAllOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.q === undefined || config.q === null || config.q === "") {
    throw new Error(`query_all: "q" is required (SOQL query).`);
  }

  return callConnector(SALESFORCE, {
    operation: QUERY_ALL_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: "/services/data/v68.0/queryAll",
      query: {
        "q": String(config.q),
      },
    },
  });
}
