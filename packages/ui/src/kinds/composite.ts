/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/composite.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/composite.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Salesforce composite request — Run up to 25 REST subrequests in one call,
 * where later ones can use earlier results (@{refId.id}), optionally
 * all-or-nothing.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm
 *
 * `unsafe-to-replay`.
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_COMPOSITE_KIND = "@particle-academy/salesforce_composite";
export const SALESFORCE_COMPOSITE_OPERATION = "composite";

export const SALESFORCE_COMPOSITE_META = salesforceMeta("action", "run several requests in one call", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_COMPOSITE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.compositeResponse",
    "type": "array",
    "description": "One result per subrequest: body, httpHeaders, httpStatusCode and referenceId."
  }
];

export const salesforceCompositeKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_COMPOSITE_META, {
  name: SALESFORCE_COMPOSITE_KIND,
  aliases: ["salesforce_composite"],
  label: "Salesforce composite request",
  description: "Run up to 25 REST subrequests in one call, where later ones can use earlier results (@{refId.id}), optionally all-or-nothing.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "unsafe-to-replay",
  outputShape: SALESFORCE_COMPOSITE_OUTPUT,
  configSchema: [
    {
      "type": "json",
      "key": "compositeRequest",
      "label": "Subrequests",
      "required": true,
      "description": "A JSON array of subrequests, each with method, url, referenceId and (for a write) body -- for example [{\"method\": \"POST\", \"url\": \"/services/data/v68.0/sobjects/Account\", \"referenceId\": \"acct\", \"body\": {\"Name\": \"Acme\"}}]."
    },
    {
      "type": "switch",
      "key": "allOrNone",
      "label": "All or none",
      "description": "Roll every subrequest back when one fails."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_COMPOSITE_META, config as Record<string, unknown>, "run several requests in one call"),
});
