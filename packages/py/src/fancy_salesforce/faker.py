# GENERATED FILE — do not edit.
#
# Emitted from provider/fixtures/ by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/fixtures/ (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""The Salesforce faker.

Bit-for-bit identical to the TypeScript and PHP fakers: the same FNV-1a seed
and the same xorshift32 sequence, so a golden fixture asserts the exact
faked payload and ALL THREE runtimes have to produce it. That turns the
faker into a parity test rather than a convenience — which matters, because
cross-runtime drift does not fail loudly. It completes, down one path, with
no error.
"""

from __future__ import annotations

from typing import Any

from ._fake import FakeValues


def _as_number(value: Any) -> float | None:
    """The coercion an `"as": "integer" | "number"` config binding uses: a value
    that IS a number, never int(float(...))'s uncaught ValueError on one that
    merely looks like text (a text field's auto-generated example, before an
    author has typed a real one).
    """
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _composite(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "compositeResponse": [
            {
                "body": {
                    "id": fake.hex(18),
                    "success": True,
                    "errors": [],
                },
                "httpHeaders": {},
                "httpStatusCode": 201,
                "referenceId": "acct",
            },
        ],
    }


def _limits_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "DailyApiRequests": {
            "Max": 15000,
            "Remaining": 14998,
        },
    }


def _query_all(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_record_id = fake.hex(18)

    return {
        "totalSize": 1,
        "done": True,
        "records": [
            {
                "attributes": {
                    "type": "Account",
                    "url": fake.hex(18),
                },
                "Id": bound_record_id,
                "Name": "Acme",
            },
        ],
    }


def _query_more(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_record_id = fake.hex(18)

    return {
        "totalSize": 1,
        "done": True,
        "records": [
            {
                "attributes": {
                    "type": "Account",
                    "url": fake.hex(18),
                },
                "Id": bound_record_id,
                "Name": "Acme",
            },
        ],
    }


def _query(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_record_id = fake.hex(18)

    return {
        "totalSize": 1,
        "done": True,
        "records": [
            {
                "attributes": {
                    "type": "Account",
                    "url": fake.hex(18),
                },
                "Id": bound_record_id,
                "Name": "Acme",
            },
        ],
    }


def _recent_list(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_record_id = fake.hex(18)

    return [
        {
            "attributes": {
                "type": "Account",
                "url": fake.hex(18),
            },
            "Id": bound_record_id,
            "Name": "Acme",
        },
    ]


def _record_create(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": fake.hex(18),
        "success": True,
        "errors": [],
    }


def _record_delete(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _record_deleted_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "deletedRecords": [
            {
                "id": fake.hex(18),
                "deletedDate": "2027-01-01T00:00:00.000+0000",
            },
        ],
        "earliestDateAvailable": "2026-12-17T00:00:00.000+0000",
        "latestDateCovered": "2027-01-01T00:00:00.000+0000",
    }


def _record_get(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_record_id = fake.hex(18)

    return {
        "attributes": {
            "type": "Account",
            "url": fake.hex(18),
        },
        "Id": bound_record_id,
        "Name": "Acme",
    }


def _record_update(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _record_updated_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "ids": [
            fake.hex(18),
        ],
        "latestDateCovered": "2027-01-01T00:00:00.000+0000",
    }


def _record_upsert(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": fake.hex(18),
        "success": True,
        "errors": [],
        "created": True,
    }


def _search(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_record_id = fake.hex(18)

    return {
        "searchRecords": [
            {
                "attributes": {
                    "type": "Account",
                    "url": fake.hex(18),
                },
                "Id": bound_record_id,
                "Name": "Acme",
            },
        ],
    }


def _sobject_describe(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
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
    }


def _sobject_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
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
    }


def respond(operation: str, request: dict[str, Any]) -> Any:
    """Dispatch to the fixture for one operation."""
    config: dict[str, Any] = request.get("config") or {}
    fake: FakeValues = request["fake"]

    if operation == "composite":
        return _composite(config, fake)

    if operation == "limits_get":
        return _limits_get(config, fake)

    if operation == "query_all":
        return _query_all(config, fake)

    if operation == "query_more":
        return _query_more(config, fake)

    if operation == "query":
        return _query(config, fake)

    if operation == "recent_list":
        return _recent_list(config, fake)

    if operation == "record_create":
        return _record_create(config, fake)

    if operation == "record_delete":
        return _record_delete(config, fake)

    if operation == "record_deleted_list":
        return _record_deleted_list(config, fake)

    if operation == "record_get":
        return _record_get(config, fake)

    if operation == "record_update":
        return _record_update(config, fake)

    if operation == "record_updated_list":
        return _record_updated_list(config, fake)

    if operation == "record_upsert":
        return _record_upsert(config, fake)

    if operation == "search":
        return _search(config, fake)

    if operation == "sobject_describe":
        return _sobject_describe(config, fake)

    if operation == "sobject_list":
        return _sobject_list(config, fake)

    # A faker asked for an operation it has no shape for must SAY so. Making
    # something up would produce a green run whose output silently has none of
    # the fields the author is about to reference.
    raise ValueError(
        f'salesforce: no fake response is defined for "{operation}". '
        "Add a fixture under provider/fixtures/ and regenerate — a connector without a faker "
        "cannot be developed against, tested, or demonstrated."
    )
