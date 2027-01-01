/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-update.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-update.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Update Salesforce record — Change fields on one record of any object. Fields
 * you leave out are unchanged.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_update_fields.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_UPDATE_KIND = "@particle-academy/salesforce_record_update";
export const SALESFORCE_RECORD_UPDATE_OPERATION = "record_update";

export const SALESFORCE_RECORD_UPDATE_META = salesforceMeta("action", "update a record", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_update_fields.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_UPDATE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Salesforce answers 204 with no body, so this is the only thing published."
  }
];

export const salesforceRecordUpdateKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_UPDATE_META, {
  name: SALESFORCE_RECORD_UPDATE_KIND,
  aliases: ["salesforce_record_update"],
  label: "Update Salesforce record",
  description: "Change fields on one record of any object. Fields you leave out are unchanged.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: SALESFORCE_RECORD_UPDATE_OUTPUT,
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
    },
    {
      "type": "json",
      "key": "fields",
      "label": "Fields",
      "required": true,
      "description": "The fields to change, as a JSON object of field API name to value. null clears a field. For example {\"Name\": \"Acme\", \"NumberOfEmployees\": 40}."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECORD_UPDATE_META, config as Record<string, unknown>, "update a record"),
});
