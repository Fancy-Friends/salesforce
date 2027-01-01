/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-deleted-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-deleted-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * List deleted Salesforce records — List records of one object deleted in a
 * time window (up to 15 days back).
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getdeleted.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_DELETED_LIST_KIND = "@particle-academy/salesforce_record_deleted_list";
export const SALESFORCE_RECORD_DELETED_LIST_OPERATION = "record_deleted_list";

export const SALESFORCE_RECORD_DELETED_LIST_META = salesforceMeta("action", "list records deleted in a window", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getdeleted.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_DELETED_LIST_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.deletedRecords",
    "type": "array",
    "description": "Each deleted record's id and deletedDate."
  },
  {
    "path": "data.latestDateCovered",
    "type": "string",
    "description": "The last time the answer covers. Start the next window here."
  }
];

export const salesforceRecordDeletedListKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_DELETED_LIST_META, {
  name: SALESFORCE_RECORD_DELETED_LIST_KIND,
  aliases: ["salesforce_record_deleted_list"],
  label: "List deleted Salesforce records",
  description: "List records of one object deleted in a time window (up to 15 days back).",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_RECORD_DELETED_LIST_OUTPUT,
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
      "key": "start",
      "label": "Start",
      "required": true,
      "placeholder": "2027-01-01T00:00:00+00:00",
      "description": "ISO 8601 start of the window, with a time zone."
    },
    {
      "type": "text",
      "key": "end",
      "label": "End",
      "required": true,
      "placeholder": "2027-01-02T00:00:00+00:00",
      "description": "ISO 8601 end of the window, with a time zone."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECORD_DELETED_LIST_META, config as Record<string, unknown>, "list records deleted in a window"),
});
