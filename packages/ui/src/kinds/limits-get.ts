/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/limits-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/limits-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Salesforce org limits — Read the org's limits and what remains of each, such
 * as the daily API request allowance.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_LIMITS_GET_KIND = "@particle-academy/salesforce_limits_get";
export const SALESFORCE_LIMITS_GET_OPERATION = "limits_get";

export const SALESFORCE_LIMITS_GET_META = salesforceMeta("action", "read the org's limits", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_LIMITS_GET_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.DailyApiRequests",
    "type": "object",
    "description": "Max and Remaining for the rolling 24-hour API request allowance."
  }
];

export const salesforceLimitsGetKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_LIMITS_GET_META, {
  name: SALESFORCE_LIMITS_GET_KIND,
  aliases: ["salesforce_limits_get"],
  label: "Salesforce org limits",
  description: "Read the org's limits and what remains of each, such as the daily API request allowance.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_LIMITS_GET_OUTPUT,
  configSchema: [],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_LIMITS_GET_META, config as Record<string, unknown>, "read the org's limits"),
});
