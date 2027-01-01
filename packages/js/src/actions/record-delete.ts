/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-delete.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-delete.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Delete one record of any object. It goes to the org's Recycle Bin.
 *
 * DELETE /services/data/v68.0/sobjects/{sobject}/{recordId} —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_delete_record.htm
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

export const RECORD_DELETE_OPERATION = "record_delete";

export type RecordDeleteOptions = {
  /** The node's resolved config. Keys: sobject, recordId. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function salesforceRecordDelete(options: RecordDeleteOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.sobject === undefined || config.sobject === null || config.sobject === "") {
    throw new Error(`record_delete: "sobject" is required (Object).`);
  }

  if (config.recordId === undefined || config.recordId === null || config.recordId === "") {
    throw new Error(`record_delete: "recordId" is required (Record id).`);
  }

  return callConnector(SALESFORCE, {
    operation: RECORD_DELETE_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "DELETE",
      path: `/services/data/v68.0/sobjects/${encodeURIComponent(String(config.sobject))}/${encodeURIComponent(String(config.recordId))}`,
      query: {},
    },
  });
}
