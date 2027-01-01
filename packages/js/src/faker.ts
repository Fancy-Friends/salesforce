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
 * The Salesforce faker.
 *
 * Shapes, not behaviour: the goal is that a downstream node sees the field
 * NAMES Salesforce actually publishes, so an author can wire {{ $json.data.id
 * }} against a fake and have it keep working against the real thing.
 *
 * Deterministic — same inputs, same output. A faker returning a fresh uuid
 * every call cannot be asserted on, so its fixtures degrade to "it did not
 * throw", which is the assertion that catches nothing.
 */

import type { ConnectorFaker, FakeRequest } from "@particle-academy/fancy-connector-core";

function fakeComposite({ config, fake }: FakeRequest): unknown {
  return {
    "compositeResponse": [
      {
        "body": {
          "id": fake.hex(18),
          "success": true,
          "errors": [],
        },
        "httpHeaders": {},
        "httpStatusCode": 201,
        "referenceId": "acct",
      },
    ],
  };
}

function fakeLimitsGet({ config, fake }: FakeRequest): unknown {
  return {
    "DailyApiRequests": {
      "Max": 15000,
      "Remaining": 14998,
    },
  };
}

function fakeQueryAll({ config, fake }: FakeRequest): unknown {
  const boundRecordId = fake.hex(18);

  return {
    "totalSize": 1,
    "done": true,
    "records": [
      {
        "attributes": {
          "type": "Account",
          "url": fake.hex(18),
        },
        "Id": boundRecordId,
        "Name": "Acme",
      },
    ],
  };
}

function fakeQueryMore({ config, fake }: FakeRequest): unknown {
  const boundRecordId = fake.hex(18);

  return {
    "totalSize": 1,
    "done": true,
    "records": [
      {
        "attributes": {
          "type": "Account",
          "url": fake.hex(18),
        },
        "Id": boundRecordId,
        "Name": "Acme",
      },
    ],
  };
}

function fakeQuery({ config, fake }: FakeRequest): unknown {
  const boundRecordId = fake.hex(18);

  return {
    "totalSize": 1,
    "done": true,
    "records": [
      {
        "attributes": {
          "type": "Account",
          "url": fake.hex(18),
        },
        "Id": boundRecordId,
        "Name": "Acme",
      },
    ],
  };
}

function fakeRecentList({ config, fake }: FakeRequest): unknown {
  const boundRecordId = fake.hex(18);

  return [
    {
      "attributes": {
        "type": "Account",
        "url": fake.hex(18),
      },
      "Id": boundRecordId,
      "Name": "Acme",
    },
  ];
}

function fakeRecordCreate({ config, fake }: FakeRequest): unknown {
  return {
    "id": fake.hex(18),
    "success": true,
    "errors": [],
  };
}

function fakeRecordDelete({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeRecordDeletedList({ config, fake }: FakeRequest): unknown {
  return {
    "deletedRecords": [
      {
        "id": fake.hex(18),
        "deletedDate": "2027-01-01T00:00:00.000+0000",
      },
    ],
    "earliestDateAvailable": "2026-12-17T00:00:00.000+0000",
    "latestDateCovered": "2027-01-01T00:00:00.000+0000",
  };
}

function fakeRecordGet({ config, fake }: FakeRequest): unknown {
  const boundRecordId = fake.hex(18);

  return {
    "attributes": {
      "type": "Account",
      "url": fake.hex(18),
    },
    "Id": boundRecordId,
    "Name": "Acme",
  };
}

function fakeRecordUpdate({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeRecordUpdatedList({ config, fake }: FakeRequest): unknown {
  return {
    "ids": [
      fake.hex(18),
    ],
    "latestDateCovered": "2027-01-01T00:00:00.000+0000",
  };
}

function fakeRecordUpsert({ config, fake }: FakeRequest): unknown {
  return {
    "id": fake.hex(18),
    "success": true,
    "errors": [],
    "created": true,
  };
}

function fakeSearch({ config, fake }: FakeRequest): unknown {
  const boundRecordId = fake.hex(18);

  return {
    "searchRecords": [
      {
        "attributes": {
          "type": "Account",
          "url": fake.hex(18),
        },
        "Id": boundRecordId,
        "Name": "Acme",
      },
    ],
  };
}

function fakeSobjectDescribe({ config, fake }: FakeRequest): unknown {
  return {
    "name": "Account",
    "label": "Account",
    "fields": [
      {
        "name": "Name",
        "label": "Account Name",
        "type": "string",
        "nillable": false,
        "createable": true,
        "updateable": true,
      },
    ],
  };
}

function fakeSobjectList({ config, fake }: FakeRequest): unknown {
  return {
    "encoding": "UTF-8",
    "maxBatchSize": 200,
    "sobjects": [
      {
        "name": "Account",
        "label": "Account",
        "custom": false,
        "createable": true,
        "updateable": true,
        "queryable": true,
      },
    ],
  };
}

export const salesforceFaker: ConnectorFaker = (operation, request) => {
  switch (operation) {
    case "composite":
      return fakeComposite(request);

    case "limits_get":
      return fakeLimitsGet(request);

    case "query_all":
      return fakeQueryAll(request);

    case "query_more":
      return fakeQueryMore(request);

    case "query":
      return fakeQuery(request);

    case "recent_list":
      return fakeRecentList(request);

    case "record_create":
      return fakeRecordCreate(request);

    case "record_delete":
      return fakeRecordDelete(request);

    case "record_deleted_list":
      return fakeRecordDeletedList(request);

    case "record_get":
      return fakeRecordGet(request);

    case "record_update":
      return fakeRecordUpdate(request);

    case "record_updated_list":
      return fakeRecordUpdatedList(request);

    case "record_upsert":
      return fakeRecordUpsert(request);

    case "search":
      return fakeSearch(request);

    case "sobject_describe":
      return fakeSobjectDescribe(request);

    case "sobject_list":
      return fakeSobjectList(request);

    default:
      // A faker asked for an operation it has no shape for must SAY so. Making
      // something up would produce a green run whose output silently has none
      // of the fields the author is about to reference.
      throw new Error(
        `salesforce: no fake response is defined for "${operation}". ` +
          "Add a fixture under provider/fixtures/ and regenerate — a connector without a faker " +
          "cannot be developed against, tested, or demonstrated.",
      );
  }
};
