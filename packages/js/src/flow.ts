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

/**
 * Salesforce's node kinds with their TypeScript executors attached — for hosts
 * that EXECUTE on TS.
 *
 * The authoring surface in @particle-academy/salesforce-ui carries no
 * executor: the editor is React on every host, so a PHP or Python project
 * installs the ui package and never this one.
 */

import type { NodeExecutor, NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import {
  idempotencyKeyFor,
  NO_IDEMPOTENCY_KEY_WARNING,
  resolveConnection,
  triggerEvent,
  type RequestedMode,
} from "@particle-academy/fancy-connector-core";
import { SALESFORCE } from "./service.js";

import {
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
} from "@particle-academy/salesforce-ui";

import { salesforceComposite } from "./actions/composite.js";
import { salesforceLimitsGet } from "./actions/limits-get.js";
import { salesforceQueryAll } from "./actions/query-all.js";
import { salesforceQueryMore } from "./actions/query-more.js";
import { salesforceQuery } from "./actions/query.js";
import { salesforceRecentList } from "./actions/recent-list.js";
import { salesforceRecordCreate } from "./actions/record-create.js";
import { salesforceRecordDelete } from "./actions/record-delete.js";
import { salesforceRecordDeletedList } from "./actions/record-deleted-list.js";
import { salesforceRecordGet } from "./actions/record-get.js";
import { salesforceRecordUpdate } from "./actions/record-update.js";
import { salesforceRecordUpdatedList } from "./actions/record-updated-list.js";
import { salesforceRecordUpsert } from "./actions/record-upsert.js";
import { salesforceSearch } from "./actions/search.js";
import { salesforceSobjectDescribe } from "./actions/sobject-describe.js";
import { salesforceSobjectList } from "./actions/sobject-list.js";

export const salesforceCompositeExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceComposite({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce composite ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceLimitsGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceLimitsGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce limits_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceQueryAllExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceQueryAll({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce query_all ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceQueryMoreExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceQueryMore({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce query_more ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceQueryExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceQuery({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce query ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecentListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecentList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce recent_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordCreateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordCreate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_create ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordDeleteExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordDelete({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_delete ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordDeletedListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordDeletedList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_deleted_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordUpdateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordUpdate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_update ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordUpdatedListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordUpdatedList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_updated_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceRecordUpsertExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceRecordUpsert({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce record_upsert ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceSearchExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceSearch({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce search ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceSobjectDescribeExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceSobjectDescribe({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce sobject_describe ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const salesforceSobjectListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await salesforceSobjectList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `salesforce sobject_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

/** The kinds a TypeScript host registers. */
export const SALESFORCE_RUNNABLE_KINDS: NodeKindDefinition[] = [
  { ...salesforceCompositeKind, executor: salesforceCompositeExecutor },
  { ...salesforceLimitsGetKind, executor: salesforceLimitsGetExecutor },
  { ...salesforceQueryAllKind, executor: salesforceQueryAllExecutor },
  { ...salesforceQueryMoreKind, executor: salesforceQueryMoreExecutor },
  { ...salesforceQueryKind, executor: salesforceQueryExecutor },
  { ...salesforceRecentListKind, executor: salesforceRecentListExecutor },
  { ...salesforceRecordCreateKind, executor: salesforceRecordCreateExecutor },
  { ...salesforceRecordDeleteKind, executor: salesforceRecordDeleteExecutor },
  { ...salesforceRecordDeletedListKind, executor: salesforceRecordDeletedListExecutor },
  { ...salesforceRecordGetKind, executor: salesforceRecordGetExecutor },
  { ...salesforceRecordUpdateKind, executor: salesforceRecordUpdateExecutor },
  { ...salesforceRecordUpdatedListKind, executor: salesforceRecordUpdatedListExecutor },
  { ...salesforceRecordUpsertKind, executor: salesforceRecordUpsertExecutor },
  { ...salesforceSearchKind, executor: salesforceSearchExecutor },
  { ...salesforceSobjectDescribeKind, executor: salesforceSobjectDescribeExecutor },
  { ...salesforceSobjectListKind, executor: salesforceSobjectListExecutor },
];
