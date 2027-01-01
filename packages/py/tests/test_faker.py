# GENERATED FILE — do not edit.
#
# Emitted from provider/fixtures/ by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/fixtures/ (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""The golden fixtures — the SAME values the TypeScript and PHP packages
assert.

Bit-for-bit identical is the claim, and this is what checks it for Python.
Cross-runtime drift does not fail loudly on its own: it completes, down one
path, with no error.
"""

import pytest

from fancy_salesforce._fake import FakeValues, seed_for_call
from fancy_salesforce.faker import respond


def test_composite_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "composite", config))

    faked = respond("composite", {"config": config, "fake": fake})

    assert faked == {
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
    }


def test_limits_get_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "limits_get", config))

    faked = respond("limits_get", {"config": config, "fake": fake})

    assert faked == {
        "DailyApiRequests": {
            "Max": 15000,
            "Remaining": 14998,
        },
    }


def test_query_all_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "query_all", config))

    faked = respond("query_all", {"config": config, "fake": fake})

    assert faked == {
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
    }


def test_query_more_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "query_more", config))

    faked = respond("query_more", {"config": config, "fake": fake})

    assert faked == {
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
    }


def test_query_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "query", config))

    faked = respond("query", {"config": config, "fake": fake})

    assert faked == {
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
    }


def test_recent_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "recent_list", config))

    faked = respond("recent_list", {"config": config, "fake": fake})

    assert faked == [
        {
            "attributes": {
                "type": "Account",
                "url": "c62715cdb74a57c24b",
            },
            "Id": "d260e40012f0ed70e4",
            "Name": "Acme",
        },
    ]


def test_record_create_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_create", config))

    faked = respond("record_create", {"config": config, "fake": fake})

    assert faked == {
        "id": "b8e2f6d321245c2ffe",
        "success": True,
        "errors": [],
    }


def test_record_delete_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_delete", config))

    faked = respond("record_delete", {"config": config, "fake": fake})

    assert faked == {}


def test_record_deleted_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_deleted_list", config))

    faked = respond("record_deleted_list", {"config": config, "fake": fake})

    assert faked == {
        "deletedRecords": [
            {
                "id": "6edb7e3022b2a97e84",
                "deletedDate": "2027-01-01T00:00:00.000+0000",
            },
        ],
        "earliestDateAvailable": "2026-12-17T00:00:00.000+0000",
        "latestDateCovered": "2027-01-01T00:00:00.000+0000",
    }


def test_record_get_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_get", config))

    faked = respond("record_get", {"config": config, "fake": fake})

    assert faked == {
        "attributes": {
            "type": "Account",
            "url": "caa895eadaa285e0c9",
        },
        "Id": "eab1a447191c403bb2",
        "Name": "Acme",
    }


def test_record_update_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_update", config))

    faked = respond("record_update", {"config": config, "fake": fake})

    assert faked == {}


def test_record_updated_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_updated_list", config))

    faked = respond("record_updated_list", {"config": config, "fake": fake})

    assert faked == {
        "ids": [
            "21846f8922d62fd302",
        ],
        "latestDateCovered": "2027-01-01T00:00:00.000+0000",
    }


def test_record_upsert_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "record_upsert", config))

    faked = respond("record_upsert", {"config": config, "fake": fake})

    assert faked == {
        "id": "420559fece674103ee",
        "success": True,
        "errors": [],
        "created": True,
    }


def test_search_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "search", config))

    faked = respond("search", {"config": config, "fake": fake})

    assert faked == {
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
    }


def test_sobject_describe_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "sobject_describe", config))

    faked = respond("sobject_describe", {"config": config, "fake": fake})

    assert faked == {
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


def test_sobject_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("salesforce", "sobject_list", config))

    faked = respond("sobject_list", {"config": config, "fake": fake})

    assert faked == {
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


def test_an_operation_with_no_fixture_raises_rather_than_inventing_a_shape() -> None:
    fake = FakeValues(seed_for_call("salesforce", "no_such_operation", {}))

    with pytest.raises(ValueError, match="no fake response"):
        respond("no_such_operation", {"config": {}, "fake": fake})
