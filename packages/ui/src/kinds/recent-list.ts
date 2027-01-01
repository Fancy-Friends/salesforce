/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recent-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recent-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Recently viewed Salesforce records — List the records the connected user
 * most recently viewed or referenced.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_recent_items.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_RECENT_LIST_KIND = "@particle-academy/salesforce_recent_list";
export const SALESFORCE_RECENT_LIST_OPERATION = "recent_list";

export const SALESFORCE_RECENT_LIST_META = salesforceMeta("action", "list recently viewed records", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_recent_items.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_RECENT_LIST_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data",
    "type": "array",
    "description": "The records, each with attributes, Id and Name."
  }
];

export const salesforceRecentListKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_RECENT_LIST_META, {
  name: SALESFORCE_RECENT_LIST_KIND,
  aliases: ["salesforce_recent_list"],
  label: "Recently viewed Salesforce records",
  description: "List the records the connected user most recently viewed or referenced.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_RECENT_LIST_OUTPUT,
  configSchema: [
    {
      "type": "number",
      "key": "limit",
      "label": "Limit",
      "min": 1,
      "max": 200,
      "description": "How many records to return, at most 200."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_RECENT_LIST_META, config as Record<string, unknown>, "list recently viewed records"),
});
