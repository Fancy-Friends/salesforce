/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-create.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-create.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Create Salesforce record — Create a record of any object -- Account,
 * Contact, Lead, Opportunity, Case or a custom object -- with typed field
 * values.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_create.htm
 *
 * `unsafe-to-replay`.
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_CREATE_KIND = "@particle-academy/salesforce_record_create";
export const SALESFORCE_RECORD_CREATE_OPERATION = "record_create";

export const SALESFORCE_RECORD_CREATE_META = salesforceMeta("action", "create a record", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_create.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_CREATE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.id",
    "type": "string",
    "description": "The new record's 18-character id."
  },
  {
    "path": "data.success",
    "type": "boolean",
    "description": "TRUE when the record was created."
  },
  {
    "path": "data.errors",
    "type": "array",
    "description": "Empty on success."
  }
];

export const salesforceRecordCreateKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_CREATE_META, {
  name: SALESFORCE_RECORD_CREATE_KIND,
  aliases: ["salesforce_record_create"],
  label: "Create Salesforce record",
  description: "Create a record of any object -- Account, Contact, Lead, Opportunity, Case or a custom object -- with typed field values.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "unsafe-to-replay",
  outputShape: SALESFORCE_RECORD_CREATE_OUTPUT,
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
      "type": "json",
      "key": "fields",
      "label": "Fields",
      "required": true,
      "description": "The new record as a JSON object of field API name to value, for example {\"Name\": \"Acme\", \"NumberOfEmployees\": 40}. Values keep their JSON types -- a number, a boolean, null -- which is what Salesforce expects for number, checkbox and cleared fields."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECORD_CREATE_META, config as Record<string, unknown>, "create a record"),
});
