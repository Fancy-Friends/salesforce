/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/query-more.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/query-more.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Next page of a Salesforce query — Fetch the next page of a query or queryAll
 * result.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_QUERY_MORE_KIND = "@particle-academy/salesforce_query_more";
export const SALESFORCE_QUERY_MORE_OPERATION = "query_more";

export const SALESFORCE_QUERY_MORE_META = salesforceMeta("action", "get the next page of a query", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_QUERY_MORE_OUTPUT: OutputField[] = [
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

export const salesforceQueryMoreKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_QUERY_MORE_META, {
  name: SALESFORCE_QUERY_MORE_KIND,
  aliases: ["salesforce_query_more"],
  label: "Next page of a Salesforce query",
  description: "Fetch the next page of a query or queryAll result.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_QUERY_MORE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "cursor",
      "label": "Cursor",
      "required": true,
      "description": "The LAST segment of the previous page's nextRecordsUrl (01gD0000002HU6KIAW-2000)."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_QUERY_MORE_META, config as Record<string, unknown>, "get the next page of a query"),
});
