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
 * List updated Salesforce records — List the ids of records of one object
 * updated in a time window (up to 30 days back).
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getupdated.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECORD_UPDATED_LIST_KIND = "@particle-academy/salesforce_record_updated_list";
export const SALESFORCE_RECORD_UPDATED_LIST_OPERATION = "record_updated_list";

export const SALESFORCE_RECORD_UPDATED_LIST_META = salesforceMeta("action", "list records updated in a window", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getupdated.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECORD_UPDATED_LIST_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.ids",
    "type": "array",
    "description": "The ids of records updated in the window."
  },
  {
    "path": "data.latestDateCovered",
    "type": "string",
    "description": "The last time the answer covers. Start the next window here, or records are missed."
  }
];

export const salesforceRecordUpdatedListKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECORD_UPDATED_LIST_META, {
  name: SALESFORCE_RECORD_UPDATED_LIST_KIND,
  aliases: ["salesforce_record_updated_list"],
  label: "List updated Salesforce records",
  description: "List the ids of records of one object updated in a time window (up to 30 days back).",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_RECORD_UPDATED_LIST_OUTPUT,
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
    summarize(SALESFORCE_RECORD_UPDATED_LIST_META, config as Record<string, unknown>, "list records updated in a window"),
});
