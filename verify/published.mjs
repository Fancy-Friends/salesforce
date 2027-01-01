/*
 * Salesforce — the published npm packages.
 *
 * GENERATED — do not edit. Fix weaver's template/ and regenerate.
 *
 * This runs against the PUBLISHED package, installed by name from the
 * registry into a project that has never seen this repo. Every other test
 * here imports from ../src and therefore cannot see the packaging.
 */

import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { salesforceFaker } from "@particle-academy/salesforce-js";
import { SALESFORCE_KINDS } from "@particle-academy/salesforce-ui";
import { fakeRequest } from "@particle-academy/fancy-connector-core";

/*
 * WHERE did that come from?
 *
 * Node resolves a bare specifier from the importing MODULE's directory, not
 * the working directory. So running this script across from a checkout
 * resolves out of the REPO's node_modules and silently tests the source
 * again — which it did, and passed, before CI caught it.
 *
 * Two things are checked, because neither is enough alone: that the package
 * came from an INSTALL rather than from source, and that this script is not
 * sitting inside the provider repo it is supposed to be testing.
 */
const resolved = import.meta.resolve("@particle-academy/salesforce-js");
const here = dirname(fileURLToPath(import.meta.url));

assert.ok(
  !existsSync(join(here, "..", "packages", "js", "package.json")),
  `${here} is inside the provider repo, so a bare import resolves the repo's ` +
    "own node_modules. Copy this script into a project that installed the " +
    "published package and run it there.",
);
assert.match(resolved, /node_modules/, `resolved ${resolved}, which is not an installed package`);
console.log(`  ok   resolved from ${resolved}`);

const GOLDENS = [
  {
    "operation": "composite",
    "config": {},
    "expected": {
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
    }
  },
  {
    "operation": "limits_get",
    "config": {},
    "expected": {
      "DailyApiRequests": {
        "Max": 15000,
        "Remaining": 14998
      }
    }
  },
  {
    "operation": "query_all",
    "config": {},
    "expected": {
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
    }
  },
  {
    "operation": "query_more",
    "config": {},
    "expected": {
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
    }
  },
  {
    "operation": "query",
    "config": {},
    "expected": {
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
    }
  },
  {
    "operation": "recent_list",
    "config": {},
    "expected": [
      {
        "attributes": {
          "type": "Account",
          "url": "c62715cdb74a57c24b"
        },
        "Id": "d260e40012f0ed70e4",
        "Name": "Acme"
      }
    ]
  },
  {
    "operation": "record_create",
    "config": {},
    "expected": {
      "id": "b8e2f6d321245c2ffe",
      "success": true,
      "errors": []
    }
  },
  {
    "operation": "record_delete",
    "config": {},
    "expected": {}
  },
  {
    "operation": "record_deleted_list",
    "config": {},
    "expected": {
      "deletedRecords": [
        {
          "id": "6edb7e3022b2a97e84",
          "deletedDate": "2027-01-01T00:00:00.000+0000"
        }
      ],
      "earliestDateAvailable": "2026-12-17T00:00:00.000+0000",
      "latestDateCovered": "2027-01-01T00:00:00.000+0000"
    }
  },
  {
    "operation": "record_get",
    "config": {},
    "expected": {
      "attributes": {
        "type": "Account",
        "url": "caa895eadaa285e0c9"
      },
      "Id": "eab1a447191c403bb2",
      "Name": "Acme"
    }
  },
  {
    "operation": "record_update",
    "config": {},
    "expected": {}
  },
  {
    "operation": "record_updated_list",
    "config": {},
    "expected": {
      "ids": [
        "21846f8922d62fd302"
      ],
      "latestDateCovered": "2027-01-01T00:00:00.000+0000"
    }
  },
  {
    "operation": "record_upsert",
    "config": {},
    "expected": {
      "id": "420559fece674103ee",
      "success": true,
      "errors": [],
      "created": true
    }
  },
  {
    "operation": "search",
    "config": {},
    "expected": {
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
    }
  },
  {
    "operation": "sobject_describe",
    "config": {},
    "expected": {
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
    }
  },
  {
    "operation": "sobject_list",
    "config": {},
    "expected": {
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
    }
  }
];

for (const { operation, config, expected } of GOLDENS) {
  const faked = salesforceFaker(operation, fakeRequest("salesforce", operation, config));

  assert.deepEqual(
    faked,
    expected,
    `the PUBLISHED package produced different bytes for ${operation} than the repo does`,
  );
  console.log(`  ok   ${operation}`);
}

// The ui package is a separate tarball, and js depends on it by its
// published name — so this also proves that dependency resolves.
assert.equal(SALESFORCE_KINDS.length, 16);
for (const kind of SALESFORCE_KINDS) {
  const keys = kind.configSchema.map((field) => field.key);
  assert.equal(keys[0], "connection");
  assert.equal(keys[1], "mode");
  assert.ok(kind.outputShape.length > 0, `${kind.name} declares no output shape`);
}
console.log(`  ok   ui kinds resolve from ${"@particle-academy/salesforce-ui"}`);

console.log(`\n  ${GOLDENS.length} operations verified against the published packages.`);
