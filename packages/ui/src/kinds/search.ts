/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/search.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/search.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Search Salesforce (SOSL) — Run a SOSL search across objects and return the
 * matching records.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_SEARCH_KIND = "@particle-academy/salesforce_search";
export const SALESFORCE_SEARCH_OPERATION = "search";

export const SALESFORCE_SEARCH_META = salesforceMeta("action", "run a SOSL search", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_SEARCH_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.searchRecords",
    "type": "array",
    "description": "The matching records, each with its `attributes` type."
  }
];

export const salesforceSearchKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_SEARCH_META, {
  name: SALESFORCE_SEARCH_KIND,
  aliases: ["salesforce_search"],
  label: "Search Salesforce (SOSL)",
  description: "Run a SOSL search across objects and return the matching records.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_SEARCH_OUTPUT,
  configSchema: [
    {
      "type": "textarea",
      "key": "q",
      "label": "SOSL search",
      "required": true,
      "placeholder": "FIND {Acme} IN NAME FIELDS RETURNING Account(Id, Name), Contact(Id, Name)",
      "description": "A SOSL search string."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_SEARCH_META, config as Record<string, unknown>, "run a SOSL search"),
});
