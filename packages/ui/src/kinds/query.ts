/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/query.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/query.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Query Salesforce (SOQL) — Run a SOQL query and return the first page of
 * matching records.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_QUERY_KIND = "@particle-academy/salesforce_query";
export const SALESFORCE_QUERY_OPERATION = "query";

export const SALESFORCE_QUERY_META = salesforceMeta("action", "run a SOQL query", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_QUERY_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.totalSize",
    "type": "number",
    "description": "How many records match in total, across every page."
  },
  {
    "path": "data.done",
    "type": "boolean",
    "description": "TRUE when this page is the last. When FALSE, pass data.nextRecordsUrl to query_more."
  },
  {
    "path": "data.records",
    "type": "array",
    "description": "The matching records, each with an `attributes` object (type and url) beside the selected fields."
  },
  {
    "path": "data.nextRecordsUrl",
    "type": "string",
    "description": "Present only when done is FALSE: the cursor for query_more."
  }
];

export const salesforceQueryKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_QUERY_META, {
  name: SALESFORCE_QUERY_KIND,
  aliases: ["salesforce_query"],
  label: "Query Salesforce (SOQL)",
  description: "Run a SOQL query and return the first page of matching records.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_QUERY_OUTPUT,
  configSchema: [
    {
      "type": "textarea",
      "key": "q",
      "label": "SOQL query",
      "required": true,
      "placeholder": "SELECT Id, Name FROM Account WHERE LastModifiedDate = TODAY",
      "description": "A SOQL query. Salesforce answers at most 2,000 records per page; the rest are fetched with query_more."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_QUERY_META, config as Record<string, unknown>, "run a SOQL query"),
});
