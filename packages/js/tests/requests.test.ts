/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * What Salesforce actually receives.
 *
 * Every assertion below is about the request rather than the response, and
 * none of it touches the network: the transport is a stub that records what it
 * was handed.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import type { PreparedRequest } from "@particle-academy/fancy-connector-core";

import { salesforceComposite } from "../src/actions/composite.js";
import { salesforceLimitsGet } from "../src/actions/limits-get.js";
import { salesforceQueryAll } from "../src/actions/query-all.js";
import { salesforceQueryMore } from "../src/actions/query-more.js";
import { salesforceQuery } from "../src/actions/query.js";
import { salesforceRecentList } from "../src/actions/recent-list.js";
import { salesforceRecordCreate } from "../src/actions/record-create.js";
import { salesforceRecordDelete } from "../src/actions/record-delete.js";
import { salesforceRecordDeletedList } from "../src/actions/record-deleted-list.js";
import { salesforceRecordGet } from "../src/actions/record-get.js";
import { salesforceRecordUpdate } from "../src/actions/record-update.js";
import { salesforceRecordUpdatedList } from "../src/actions/record-updated-list.js";
import { salesforceRecordUpsert } from "../src/actions/record-upsert.js";
import { salesforceSearch } from "../src/actions/search.js";
import { salesforceSobjectDescribe } from "../src/actions/sobject-describe.js";
import { salesforceSobjectList } from "../src/actions/sobject-list.js";

/** Capture the prepared request instead of sending it. */
function capture() {
  const seen: PreparedRequest[] = [];

  return {
    seen,
    transport: async (request: PreparedRequest) => {
      seen.push(request);

      return { status: 200, body: JSON.stringify({ id: "captured" }), headers: {} };
    },
  };
}

const CREDENTIALS = {
  "clientId": "test_clientId",
  "clientSecret": "test_clientSecret",
  "accessToken": "test_accessToken",
  "instanceHost": "test.my.salesforce.com",
  "refreshToken": "test_refreshToken"
};

test("composite sends POST /services/data/v68.0/composite", async () => {
  const { seen, transport } = capture();

  await salesforceComposite({
    config: {
      "compositeRequest": "[{\"type\":\"section\",\"text\":{\"type\":\"mrkdwn\",\"text\":\"Ticket *42*\"}}]",
      "allOrNone": true
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/composite"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "compositeRequest": [
      {
        "type": "section",
        "text": {
          "type": "mrkdwn",
          "text": "Ticket *42*"
        }
      }
    ],
    "allOrNone": true
  });
});

test("limits_get sends GET /services/data/v68.0/limits", async () => {
  const { seen, transport } = capture();

  await salesforceLimitsGet({
    config: {},
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/limits"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("query_all sends GET /services/data/v68.0/queryAll", async () => {
  const { seen, transport } = capture();

  await salesforceQueryAll({
    config: {
      "q": "example-q"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/queryAll"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "q": "example-q"
    },
  );
});

test("query_more sends GET /services/data/v68.0/query/{cursor}", async () => {
  const { seen, transport } = capture();

  await salesforceQueryMore({
    config: {
      "cursor": "example-cursor"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/query/example-cursor"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("query sends GET /services/data/v68.0/query", async () => {
  const { seen, transport } = capture();

  await salesforceQuery({
    config: {
      "q": "example-q"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/query"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "q": "example-q"
    },
  );
});

test("recent_list sends GET /services/data/v68.0/recent", async () => {
  const { seen, transport } = capture();

  await salesforceRecentList({
    config: {
      "limit": 200
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/recent"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "limit": "200"
    },
  );
});

test("record_create sends POST /services/data/v68.0/sobjects/{sobject}/", async () => {
  const { seen, transport } = capture();

  await salesforceRecordCreate({
    config: {
      "sobject": "example-sobject",
      "fields": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("record_delete sends DELETE /services/data/v68.0/sobjects/{sobject}/{recordId}", async () => {
  const { seen, transport } = capture();

  await salesforceRecordDelete({
    config: {
      "sobject": "example-sobject",
      "recordId": "example-recordId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "DELETE");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/example-recordId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("record_deleted_list sends GET /services/data/v68.0/sobjects/{sobject}/deleted/", async () => {
  const { seen, transport } = capture();

  await salesforceRecordDeletedList({
    config: {
      "sobject": "example-sobject",
      "start": "example-start",
      "end": "example-end"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/deleted/"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "start": "example-start",
      "end": "example-end"
    },
  );
});

test("record_get sends GET /services/data/v68.0/sobjects/{sobject}/{recordId}", async () => {
  const { seen, transport } = capture();

  await salesforceRecordGet({
    config: {
      "sobject": "example-sobject",
      "recordId": "example-recordId",
      "fields": "example-fields"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/example-recordId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "fields": "example-fields"
    },
  );
});

test("record_update sends PATCH /services/data/v68.0/sobjects/{sobject}/{recordId}", async () => {
  const { seen, transport } = capture();

  await salesforceRecordUpdate({
    config: {
      "sobject": "example-sobject",
      "recordId": "example-recordId",
      "fields": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PATCH");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/example-recordId"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("record_updated_list sends GET /services/data/v68.0/sobjects/{sobject}/updated/", async () => {
  const { seen, transport } = capture();

  await salesforceRecordUpdatedList({
    config: {
      "sobject": "example-sobject",
      "start": "example-start",
      "end": "example-end"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/updated/"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "start": "example-start",
      "end": "example-end"
    },
  );
});

test("record_upsert sends PATCH /services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}", async () => {
  const { seen, transport } = capture();

  await salesforceRecordUpsert({
    config: {
      "sobject": "example-sobject",
      "externalIdField": "example-externalIdField",
      "externalId": "example-externalId",
      "fields": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PATCH");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/example-externalIdField/example-externalId"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("search sends GET /services/data/v68.0/search", async () => {
  const { seen, transport } = capture();

  await salesforceSearch({
    config: {
      "q": "example-q"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/search"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "q": "example-q"
    },
  );
});

test("sobject_describe sends GET /services/data/v68.0/sobjects/{sobject}/describe", async () => {
  const { seen, transport } = capture();

  await salesforceSobjectDescribe({
    config: {
      "sobject": "example-sobject"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects/example-sobject/describe"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("sobject_list sends GET /services/data/v68.0/sobjects", async () => {
  const { seen, transport } = capture();

  await salesforceSobjectList({
    config: {},
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/services/data/v68.0/sobjects"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("the credential is placed the way the provider wants it", async () => {
  const { seen, transport } = capture();

  await salesforceComposite({
    config: {
      "compositeRequest": "[{\"type\":\"section\",\"text\":{\"type\":\"mrkdwn\",\"text\":\"Ticket *42*\"}}]",
      "allOrNone": true
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen[0]!.headers.Authorization, "Bearer test_accessToken");
});

test("a missing required field is refused BEFORE anything is sent", async () => {
  // Nothing was attempted, so there is nothing to classify — and the message names
  // the field, rather than letting the provider answer three frames later with
  // "invalid request".
  const { seen, transport } = capture();

  await assert.rejects(
    salesforceComposite({
      config: {
        "allOrNone": true
      },
      credentials: CREDENTIALS,
      mode: "live",
      transport,
    }),
    new RegExp("compositeRequest"),
  );

  assert.equal(seen.length, 0, "the request must not have been sent");
});
