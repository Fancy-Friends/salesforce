/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/sobject-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/sobject-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * List Salesforce objects — List every object in the org the user can see,
 * with what each allows (describeGlobal).
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_describeGlobal.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_SOBJECT_LIST_KIND = "@particle-academy/salesforce_sobject_list";
export const SALESFORCE_SOBJECT_LIST_OPERATION = "sobject_list";

export const SALESFORCE_SOBJECT_LIST_META = salesforceMeta("action", "list the org's objects", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_describeGlobal.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_SOBJECT_LIST_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.sobjects",
    "type": "array",
    "description": "One entry per object: name, label, custom, createable, updateable, queryable and more."
  }
];

export const salesforceSobjectListKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_SOBJECT_LIST_META, {
  name: SALESFORCE_SOBJECT_LIST_KIND,
  aliases: ["salesforce_sobject_list"],
  label: "List Salesforce objects",
  description: "List every object in the org the user can see, with what each allows (describeGlobal).",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_SOBJECT_LIST_OUTPUT,
  configSchema: [],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_SOBJECT_LIST_META, config as Record<string, unknown>, "list the org's objects"),
});
