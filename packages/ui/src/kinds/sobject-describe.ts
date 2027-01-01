/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/sobject-describe.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/sobject-describe.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Describe a Salesforce object — Read one object's full metadata: every field
 * with its type, whether it is required, and its picklist values.
 *
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { salesforceMeta } from "../service.js";

export const SALESFORCE_SOBJECT_DESCRIBE_KIND = "@particle-academy/salesforce_sobject_describe";
export const SALESFORCE_SOBJECT_DESCRIBE_OPERATION = "sobject_describe";

export const SALESFORCE_SOBJECT_DESCRIBE_META = salesforceMeta("action", "describe an object", "https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const SALESFORCE_SOBJECT_DESCRIBE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  },
  {
    "path": "data.name",
    "type": "string",
    "description": "The object's API name."
  },
  {
    "path": "data.fields",
    "type": "array",
    "description": "Every field: name, label, type, nillable, createable, updateable, picklistValues and more."
  }
];

export const salesforceSobjectDescribeKind: NodeKindDefinition = defineConnectorKind(SALESFORCE_SOBJECT_DESCRIBE_META, {
  name: SALESFORCE_SOBJECT_DESCRIBE_KIND,
  aliases: ["salesforce_sobject_describe"],
  label: "Describe a Salesforce object",
  description: "Read one object's full metadata: every field with its type, whether it is required, and its picklist values.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: SALESFORCE_SOBJECT_DESCRIBE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "sobject",
      "label": "Object",
      "required": true,
      "placeholder": "Account",
      "description": "The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(SALESFORCE_SOBJECT_DESCRIBE_META, config as Record<string, unknown>, "describe an object"),
});
