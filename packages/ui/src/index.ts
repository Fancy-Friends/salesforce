/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Salesforce's node kinds for fancy-flow.
 *
 * Install this on every host. The TypeScript executors live in the js
 * package's `./flow` subpath; PHP and Python hosts run their own and need only
 * this.
 */

export * from "./service.js";
export * from "./kinds/composite.js";
export * from "./kinds/limits-get.js";
export * from "./kinds/query-all.js";
export * from "./kinds/query-more.js";
export * from "./kinds/query.js";
export * from "./kinds/recent-list.js";
export * from "./kinds/record-create.js";
export * from "./kinds/record-delete.js";
export * from "./kinds/record-deleted-list.js";
export * from "./kinds/record-get.js";
export * from "./kinds/record-update.js";
export * from "./kinds/record-updated-list.js";
export * from "./kinds/record-upsert.js";
export * from "./kinds/search.js";
export * from "./kinds/sobject-describe.js";
export * from "./kinds/sobject-list.js";

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { salesforceCompositeKind } from "./kinds/composite.js";
import { salesforceLimitsGetKind } from "./kinds/limits-get.js";
import { salesforceQueryAllKind } from "./kinds/query-all.js";
import { salesforceQueryMoreKind } from "./kinds/query-more.js";
import { salesforceQueryKind } from "./kinds/query.js";
import { salesforceRecentListKind } from "./kinds/recent-list.js";
import { salesforceRecordCreateKind } from "./kinds/record-create.js";
import { salesforceRecordDeleteKind } from "./kinds/record-delete.js";
import { salesforceRecordDeletedListKind } from "./kinds/record-deleted-list.js";
import { salesforceRecordGetKind } from "./kinds/record-get.js";
import { salesforceRecordUpdateKind } from "./kinds/record-update.js";
import { salesforceRecordUpdatedListKind } from "./kinds/record-updated-list.js";
import { salesforceRecordUpsertKind } from "./kinds/record-upsert.js";
import { salesforceSearchKind } from "./kinds/search.js";
import { salesforceSobjectDescribeKind } from "./kinds/sobject-describe.js";
import { salesforceSobjectListKind } from "./kinds/sobject-list.js";

/** Every Salesforce kind, for a host that registers the lot. */
export const SALESFORCE_KINDS: NodeKindDefinition[] = [
  salesforceCompositeKind,
  salesforceLimitsGetKind,
  salesforceQueryAllKind,
  salesforceQueryMoreKind,
  salesforceQueryKind,
  salesforceRecentListKind,
  salesforceRecordCreateKind,
  salesforceRecordDeleteKind,
  salesforceRecordDeletedListKind,
  salesforceRecordGetKind,
  salesforceRecordUpdateKind,
  salesforceRecordUpdatedListKind,
  salesforceRecordUpsertKind,
  salesforceSearchKind,
  salesforceSobjectDescribeKind,
  salesforceSobjectListKind,
];
