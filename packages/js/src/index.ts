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
 * Salesforce for Node.
 *
 * The service descriptor, its faker, its delivery contract, and one function
 * per operation — plain HTTP, no vendor SDK.
 *
 * The fancy-flow executors and runnable node kinds live behind the `./flow`
 * subpath, so a host with no workflow engine pays nothing for them.
 */

export * from "./service.js";
export * from "./faker.js";
export * from "./actions/composite.js";
export * from "./actions/limits-get.js";
export * from "./actions/query-all.js";
export * from "./actions/query-more.js";
export * from "./actions/query.js";
export * from "./actions/recent-list.js";
export * from "./actions/record-create.js";
export * from "./actions/record-delete.js";
export * from "./actions/record-deleted-list.js";
export * from "./actions/record-get.js";
export * from "./actions/record-update.js";
export * from "./actions/record-updated-list.js";
export * from "./actions/record-upsert.js";
export * from "./actions/search.js";
export * from "./actions/sobject-describe.js";
export * from "./actions/sobject-list.js";
