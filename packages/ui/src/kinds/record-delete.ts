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
 * Delete Salesforce record — Delete one record of any object. It goes to the
 * org's Recycle Bin.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_delete_record.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_DELETE_KIND = "@particle-academy/salesforce_record_delete";
export const SALESFORCE_RECORD_DELETE_OPERATION = "record_delete";

export const SALESFORCE_RECORD_DELETE_META = salesforceMeta("action", "delete a record", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_delete_record.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_DELETE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Salesforce answers 204 with no body, so this is the only thing published."
  }
];

export const salesforceRecordDeleteKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_DELETE_META, {
  name: SALESFORCE_RECORD_DELETE_KIND,
  aliases: ["salesforce_record_delete"],
  label: "Delete Salesforce record",
  description: "Delete one record of any object. It goes to the org's Recycle Bin.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: SALESFORCE_RECORD_DELETE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "sobject",
      "label": "Object",
      "required": true,
      "placeholder": "Account",
      "description": "The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c."
    },
    {
      "type": "text",
      "key": "recordId",
      "label": "Record id",
      "required": true,
      "description": "The record's 15- or 18-character id, from record_create's data.id or a query."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECORD_DELETE_META, config as Record<string, unknown>, "delete a record"),
});
