"""
Salesforce — the published PyPI wheel.

GENERATED — do not edit. Fix weaver's template/ and regenerate.

Runs against the PUBLISHED wheel, installed by name into a fresh venv.
Every other test here imports from ../src and cannot see the packaging —
a missing py.typed or an unshipped module passes there and breaks for
every user.
"""

from importlib.metadata import requires

from fancy_salesforce._fake import FakeValues, seed_for_call
from fancy_salesforce.faker import respond

GOLDENS = [
    {
        "operation": "composite",
        "config": {},
        "expected": {
            "compositeResponse": [
                {
                    "body": {
                        "id": "2f52acd423ca27b080",
                        "success": True,
                        "errors": [],
                    },
                    "httpHeaders": {},
                    "httpStatusCode": 201,
                    "referenceId": "acct",
                },
            ],
        },
    },
    {
        "operation": "limits_get",
        "config": {},
        "expected": {
            "DailyApiRequests": {
                "Max": 15000,
                "Remaining": 14998,
            },
        },
    },
    {
        "operation": "query_all",
        "config": {},
        "expected": {
            "totalSize": 1,
            "done": True,
            "records": [
                {
                    "attributes": {
                        "type": "Account",
                        "url": "8a97c11c243b70860f",
                    },
                    "Id": "ed7069fce9bca2bbc0",
                    "Name": "Acme",
                },
            ],
        },
    },
    {
        "operation": "query_more",
        "config": {},
        "expected": {
            "totalSize": 1,
            "done": True,
            "records": [
                {
                    "attributes": {
                        "type": "Account",
                        "url": "cf7e29d042c1b2b2e6",
                    },
                    "Id": "56531fab816aca78dc",
                    "Name": "Acme",
                },
            ],
        },
    },
    {
        "operation": "query",
        "config": {},
        "expected": {
            "totalSize": 1,
            "done": True,
            "records": [
                {
                    "attributes": {
                        "type": "Account",
                        "url": "5031071d6a8171f4d3",
                    },
                    "Id": "f30be2ca650e490329",
                    "Name": "Acme",
                },
            ],
        },
    },
    {
        "operation": "recent_list",
        "config": {},
        "expected": [
            {
                "attributes": {
                    "type": "Account",
                    "url": "c62715cdb74a57c24b",
                },
                "Id": "d260e40012f0ed70e4",
                "Name": "Acme",
            },
        ],
    },
    {
        "operation": "record_create",
        "config": {},
        "expected": {
            "id": "b8e2f6d321245c2ffe",
            "success": True,
            "errors": [],
        },
    },
    {
        "operation": "record_delete",
        "config": {},
        "expected": {},
    },
    {
        "operation": "record_deleted_list",
        "config": {},
        "expected": {
            "deletedRecords": [
                {
                    "id": "6edb7e3022b2a97e84",
                    "deletedDate": "2027-01-01T00:00:00.000+0000",
                },
            ],
            "earliestDateAvailable": "2026-12-17T00:00:00.000+0000",
            "latestDateCovered": "2027-01-01T00:00:00.000+0000",
        },
    },
    {
        "operation": "record_get",
        "config": {},
        "expected": {
            "attributes": {
                "type": "Account",
                "url": "caa895eadaa285e0c9",
            },
            "Id": "eab1a447191c403bb2",
            "Name": "Acme",
        },
    },
    {
        "operation": "record_update",
        "config": {},
        "expected": {},
    },
    {
        "operation": "record_updated_list",
        "config": {},
        "expected": {
            "ids": [
                "21846f8922d62fd302",
            ],
            "latestDateCovered": "2027-01-01T00:00:00.000+0000",
        },
    },
    {
        "operation": "record_upsert",
        "config": {},
        "expected": {
            "id": "420559fece674103ee",
            "success": True,
            "errors": [],
            "created": True,
        },
    },
    {
        "operation": "search",
        "config": {},
        "expected": {
            "searchRecords": [
                {
                    "attributes": {
                        "type": "Account",
                        "url": "f97d1f140969f93bff",
                    },
                    "Id": "7ab50928a99cf8e0e6",
                    "Name": "Acme",
                },
            ],
        },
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
                    "nillable": False,
                    "createable": True,
                    "updateable": True,
                },
            ],
        },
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
                    "custom": False,
                    "createable": True,
                    "updateable": True,
                    "queryable": True,
                },
            ],
        },
    },
]


def main() -> None:
    # Zero runtime dependencies is a design constraint, checked on the
    # INSTALLED distribution rather than on the pyproject that claimed it.
    declared = requires("fancy-salesforce")
    assert not declared, f"expected no runtime dependencies, got {declared}"
    print("  ok   zero runtime dependencies on the installed distribution")

    for golden in GOLDENS:
        operation, config = golden["operation"], golden["config"]
        fake = FakeValues(seed_for_call("salesforce", operation, config))
        faked = respond(operation, {"config": config, "fake": fake})

        assert faked == golden["expected"], (
            f"the PUBLISHED wheel produced different bytes for {operation} than the repo does"
        )
        print(f"  ok   {operation}")

    print(f"\n  {len(GOLDENS)} operations verified against the published wheel.")


if __name__ == "__main__":
    main()
