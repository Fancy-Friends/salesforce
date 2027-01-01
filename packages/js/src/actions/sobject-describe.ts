/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/sobject-describe.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/sobject-describe.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Read one object's full metadata: every field with its type, whether it is
 * required, and its picklist values.
 *
 * GET /services/data/v68.0/sobjects/{sobject}/describe —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm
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

export const SOBJECT_DESCRIBE_OPERATION = "sobject_describe";

export type SobjectDescribeOptions = {
  /** The node's resolved config. Keys: sobject. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function salesforceSobjectDescribe(options: SobjectDescribeOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.sobject === undefined || config.sobject === null || config.sobject === "") {
    throw new Error(`sobject_describe: "sobject" is required (Object).`);
  }

  return callConnector(SALESFORCE, {
    operation: SOBJECT_DESCRIBE_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/services/data/v68.0/sobjects/${encodeURIComponent(String(config.sobject))}/describe`,
      query: {},
    },
  });
}
