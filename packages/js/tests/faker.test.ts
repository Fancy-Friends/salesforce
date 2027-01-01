/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/fixtures/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/fixtures/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * The golden fixtures.
 *
 * Deterministic on purpose: the same seed produces the same bytes in
 * TypeScript, PHP and Python, so this file and its twins in the other packages
 * assert the SAME values. That turns the faker into a parity test rather than
 * a convenience — which matters, because cross-runtime drift does not fail
 * loudly. It completes, down one path, with no error.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { fakeRequest } from "@particle-academy/fancy-connector-core";

import { salesforceFaker } from "../src/faker.js";

test("composite fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("composite", fakeRequest("salesforce", "composite", config));

  assert.deepEqual(faked, {
    "compositeResponse": [
      {
        "body": {
          "id": "2f52acd423ca27b080",
          "success": true,
          "errors": []
        },
        "httpHeaders": {},
        "httpStatusCode": 201,
        "referenceId": "acct"
      }
    ]
  });
});

test("limits_get fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("limits_get", fakeRequest("salesforce", "limits_get", config));

  assert.deepEqual(faked, {
    "DailyApiRequests": {
      "Max": 15000,
      "Remaining": 14998
    }
  });
});

test("query_all fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("query_all", fakeRequest("salesforce", "query_all", config));

  assert.deepEqual(faked, {
    "totalSize": 1,
    "done": true,
    "records": [
      {
        "attributes": {
          "type": "Account",
          "url": "8a97c11c243b70860f"
        },
        "Id": "ed7069fce9bca2bbc0",
        "Name": "Acme"
      }
    ]
  });
});

test("query_more fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("query_more", fakeRequest("salesforce", "query_more", config));

  assert.deepEqual(faked, {
    "totalSize": 1,
    "done": true,
    "records": [
      {
        "attributes": {
          "type": "Account",
          "url": "cf7e29d042c1b2b2e6"
        },
        "Id": "56531fab816aca78dc",
        "Name": "Acme"
      }
    ]
  });
});

test("query fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("query", fakeRequest("salesforce", "query", config));

  assert.deepEqual(faked, {
    "totalSize": 1,
    "done": true,
    "records": [
      {
        "attributes": {
          "type": "Account",
          "url": "5031071d6a8171f4d3"
        },
        "Id": "f30be2ca650e490329",
        "Name": "Acme"
      }
    ]
  });
});

test("recent_list fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("recent_list", fakeRequest("salesforce", "recent_list", config));

  assert.deepEqual(faked, [
    {
      "attributes": {
        "type": "Account",
        "url": "c62715cdb74a57c24b"
      },
      "Id": "d260e40012f0ed70e4",
      "Name": "Acme"
    }
  ]);
});

test("record_create fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_create", fakeRequest("salesforce", "record_create", config));

  assert.deepEqual(faked, {
    "id": "b8e2f6d321245c2ffe",
    "success": true,
    "errors": []
  });
});

test("record_delete fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_delete", fakeRequest("salesforce", "record_delete", config));

  assert.deepEqual(faked, {});
});

test("record_deleted_list fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_deleted_list", fakeRequest("salesforce", "record_deleted_list", config));

  assert.deepEqual(faked, {
    "deletedRecords": [
      {
        "id": "6edb7e3022b2a97e84",
        "deletedDate": "2027-01-01T00:00:00.000+0000"
      }
    ],
    "earliestDateAvailable": "2026-12-17T00:00:00.000+0000",
    "latestDateCovered": "2027-01-01T00:00:00.000+0000"
  });
});

test("record_get fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_get", fakeRequest("salesforce", "record_get", config));

  assert.deepEqual(faked, {
    "attributes": {
      "type": "Account",
      "url": "caa895eadaa285e0c9"
    },
    "Id": "eab1a447191c403bb2",
    "Name": "Acme"
  });
});

test("record_update fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_update", fakeRequest("salesforce", "record_update", config));

  assert.deepEqual(faked, {});
});

test("record_updated_list fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_updated_list", fakeRequest("salesforce", "record_updated_list", config));

  assert.deepEqual(faked, {
    "ids": [
      "21846f8922d62fd302"
    ],
    "latestDateCovered": "2027-01-01T00:00:00.000+0000"
  });
});

test("record_upsert fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("record_upsert", fakeRequest("salesforce", "record_upsert", config));

  assert.deepEqual(faked, {
    "id": "420559fece674103ee",
    "success": true,
    "errors": [],
    "created": true
  });
});

test("search fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("search", fakeRequest("salesforce", "search", config));

  assert.deepEqual(faked, {
    "searchRecords": [
      {
        "attributes": {
          "type": "Account",
          "url": "f97d1f140969f93bff"
        },
        "Id": "7ab50928a99cf8e0e6",
        "Name": "Acme"
      }
    ]
  });
});

test("sobject_describe fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("sobject_describe", fakeRequest("salesforce", "sobject_describe", config));

  assert.deepEqual(faked, {
    "name": "Account",
    "label": "Account",
    "fields": [
      {
        "name": "Name",
        "label": "Account Name",
        "type": "string",
        "nillable": false,
        "createable": true,
        "updateable": true
      }
    ]
  });
});

test("sobject_list fakes the shape Salesforce publishes", () => {
  const config = {};

  const faked = salesforceFaker("sobject_list", fakeRequest("salesforce", "sobject_list", config));

  assert.deepEqual(faked, {
    "encoding": "UTF-8",
    "maxBatchSize": 200,
    "sobjects": [
      {
        "name": "Account",
        "label": "Account",
        "custom": false,
        "createable": true,
        "updateable": true,
        "queryable": true
      }
    ]
  });
});

test("an operation with no fixture throws rather than inventing a shape", () => {
  assert.throws(() => salesforceFaker("no_such_operation", fakeRequest("salesforce", "no_such_operation", {})), /no fake response/);
});
