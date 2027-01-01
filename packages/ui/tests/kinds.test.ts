/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ + triggers/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ + triggers/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import { SALESFORCE_KINDS } from "../src/index.js";

test("every kind carries the two connector fields, in the same order, with the same keys", () => {
  // Uniformity is the feature. An agent that has configured one connector has configured all of them.
  for (const kind of SALESFORCE_KINDS) {
    const keys = (kind.configSchema ?? []).map((field) => field.key);
    assert.equal(keys[0], "connection", `${kind.name} does not lead with the connection field`);
    assert.equal(keys[1], "mode", `${kind.name} does not follow with the mode field`);
    assert.equal(new Set(keys).size, keys.length, `${kind.name} has a duplicate config key`);
  }
});

test("every kind declares what it emits", () => {
  // An undeclared shape means an author types a path into the next node and hopes; a wrong path resolves to null at run time and the run stays green.
  for (const kind of SALESFORCE_KINDS) {
    assert.ok((kind.outputShape ?? []).length > 0, `${kind.name} declares no outputShape`);
  }
});

test("the registry names are exactly what the manifest says", () => {
  assert.deepEqual(SALESFORCE_KINDS.map((kind) => kind.name), [
    "@particle-academy/salesforce_composite",
    "@particle-academy/salesforce_limits_get",
    "@particle-academy/salesforce_query_all",
    "@particle-academy/salesforce_query_more",
    "@particle-academy/salesforce_query",
    "@particle-academy/salesforce_recent_list",
    "@particle-academy/salesforce_record_create",
    "@particle-academy/salesforce_record_delete",
    "@particle-academy/salesforce_record_deleted_list",
    "@particle-academy/salesforce_record_get",
    "@particle-academy/salesforce_record_update",
    "@particle-academy/salesforce_record_updated_list",
    "@particle-academy/salesforce_record_upsert",
    "@particle-academy/salesforce_search",
    "@particle-academy/salesforce_sobject_describe",
    "@particle-academy/salesforce_sobject_list"
  ]);
});
