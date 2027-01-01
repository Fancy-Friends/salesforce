/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-updated-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-updated-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * List the ids of records of one object updated in a time window (up to 30
 * days back).
 *
 * GET /services/data/v68.0/sobjects/{sobject}/updated/ —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getupdated.htm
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

export const RECORD_UPDATED_LIST_OPERATION = "record_updated_list";

export type RecordUpdatedListOptions = {
  /** The node's resolved config. Keys: sobject, start, end. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function salesforceRecordUpdatedList(options: RecordUpdatedListOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.sobject === undefined || config.sobject === null || config.sobject === "") {
    throw new Error(`record_updated_list: "sobject" is required (Object).`);
  }

  if (config.start === undefined || config.start === null || config.start === "") {
    throw new Error(`record_updated_list: "start" is required (Start).`);
  }

  if (config.end === undefined || config.end === null || config.end === "") {
    throw new Error(`record_updated_list: "end" is required (End).`);
  }

  return callConnector(SALESFORCE, {
    operation: RECORD_UPDATED_LIST_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/services/data/v68.0/sobjects/${encodeURIComponent(String(config.sobject))}/updated/`,
      query: {
        "start": String(config.start),
        "end": String(config.end),
      },
    },
  });
}
