/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Get Salesforce record — Read one record of any object, with the fields you
 * name.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_get_field_values.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_GET_KIND = "@particle-academy/salesforce_record_get";
export const SALESFORCE_RECORD_GET_OPERATION = "record_get";

export const SALESFORCE_RECORD_GET_META = salesforceMeta("action", "get a record", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_get_field_values.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_GET_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.Id",
    "type": "string",
    "description": "The record's 18-character id."
  },
  {
    "path": "data.attributes",
    "type": "object",
    "description": "The record's type and REST url."
  }
];

export const salesforceRecordGetKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_GET_META, {
  name: SALESFORCE_RECORD_GET_KIND,
  aliases: ["salesforce_record_get"],
  label: "Get Salesforce record",
  description: "Read one record of any object, with the fields you name.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_RECORD_GET_OUTPUT,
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
      "type": "text",
      "key": "fields",
      "label": "Fields",
      "placeholder": "Id,Name,Industry",
      "description": "Comma-separated field API names. Blank returns every field the user can read."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECORD_GET_META, config as Record<string, unknown>, "get a record"),
});
