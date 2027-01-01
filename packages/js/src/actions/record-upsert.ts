/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-upsert.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-upsert.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Create or update one record by an external id field: updated when a record
 * has that value, created when none does.
 *
 * PATCH /services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}
 * —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_upsert.htm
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

export const RECORD_UPSERT_OPERATION = "record_upsert";

export type RecordUpsertOptions = {
  /** The node's resolved config. Keys: sobject, externalIdField, externalId, fields. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function salesforceRecordUpsert(options: RecordUpsertOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.sobject === undefined || config.sobject === null || config.sobject === "") {
    throw new Error(`record_upsert: "sobject" is required (Object).`);
  }

  if (config.externalIdField === undefined || config.externalIdField === null || config.externalIdField === "") {
    throw new Error(`record_upsert: "externalIdField" is required (External id field).`);
  }

  if (config.externalId === undefined || config.externalId === null || config.externalId === "") {
    throw new Error(`record_upsert: "externalId" is required (External id).`);
  }

  if (config.fields === undefined || config.fields === null || config.fields === "") {
    throw new Error(`record_upsert: "fields" is required (Fields).`);
  }
  if (typeof config.fields === "string" && config.fields !== "") {
    try {
      JSON.parse(config.fields);
    } catch (error) {
      throw new Error(`record_upsert: "fields" must be JSON: ${(error as Error).message}`);
    }
  }
  if (config.fields !== undefined && config.fields !== null && config.fields !== "") {
    const parsed: unknown = typeof config.fields === "string" ? JSON.parse(config.fields) : config.fields;
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("record_upsert: \"fields\" must be a JSON object — its keys become the request body.");
    }
  }

  return callConnector(SALESFORCE, {
    operation: RECORD_UPSERT_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "PATCH",
      path: `/services/data/v68.0/sobjects/${encodeURIComponent(String(config.sobject))}/${encodeURIComponent(String(config.externalIdField))}/${encodeURIComponent(String(config.externalId))}`,
      json: {
        ...(config.fields !== undefined && config.fields !== null && config.fields !== "" ? ((typeof config.fields === "string" ? JSON.parse(config.fields) : config.fields) as Record<string, unknown>) : {}),
      },
    },
  });
}
