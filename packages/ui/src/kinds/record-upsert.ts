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
 * Upsert Salesforce record — Create or update one record by an external id
 * field: updated when a record has that value, created when none does.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_upsert.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_UPSERT_KIND = "@particle-academy/salesforce_record_upsert";
export const SALESFORCE_RECORD_UPSERT_OPERATION = "record_upsert";

export const SALESFORCE_RECORD_UPSERT_META = salesforceMeta("action", "upsert a record", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_upsert.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_UPSERT_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.id",
    "type": "string",
    "description": "The record's id."
  },
  {
    "path": "data.created",
    "type": "boolean",
    "description": "TRUE when a record was created, FALSE when one was updated."
  },
  {
    "path": "data.success",
    "type": "boolean",
    "description": "TRUE when the write succeeded."
  }
];

export const salesforceRecordUpsertKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_UPSERT_META, {
  name: SALESFORCE_RECORD_UPSERT_KIND,
  aliases: ["salesforce_record_upsert"],
  label: "Upsert Salesforce record",
  description: "Create or update one record by an external id field: updated when a record has that value, created when none does.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: SALESFORCE_RECORD_UPSERT_OUTPUT,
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
      "key": "externalIdField",
      "label": "External id field",
      "required": true,
      "placeholder": "External_Id__c",
      "description": "The API name of a field marked External ID on the object (or Id)."
    },
    {
      "type": "text",
      "key": "externalId",
      "label": "External id",
      "required": true,
      "description": "The value to match on."
    },
    {
      "type": "json",
      "key": "fields",
      "label": "Fields",
      "required": true,
      "description": "The record's fields as a JSON object. Do not repeat the external id field here. For example {\"Name\": \"Acme\", \"NumberOfEmployees\": 40}."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECORD_UPSERT_META, config as Record<string, unknown>, "upsert a record"),
});
