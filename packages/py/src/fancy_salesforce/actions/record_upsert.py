# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/record-upsert.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/record-upsert.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Create or update one record by an external id field: updated when a record
has that value, created when none does.

PATCH /services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}
—
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_upsert.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

import json
from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "record_upsert"
METHOD = "PATCH"
PATH = "/services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}"
SIDE_EFFECTS = "idempotent"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("sobject") is None or config.get("sobject") == "":
        raise ConnectorConfigError(
            "record_upsert: \"sobject\" is required (Object)."
        )

    if config.get("externalIdField") is None or config.get("externalIdField") == "":
        raise ConnectorConfigError(
            "record_upsert: \"externalIdField\" is required (External id field)."
        )

    if config.get("externalId") is None or config.get("externalId") == "":
        raise ConnectorConfigError(
            "record_upsert: \"externalId\" is required (External id)."
        )

    _fields = config.get("fields")
    if _fields is None or _fields == "":
        raise ConnectorConfigError(
            "record_upsert: \"fields\" is required (Fields)."
        )
    if isinstance(_fields, str) and _fields != "":
        try:
            json.loads(_fields)
        except ValueError as _error:
            raise ConnectorConfigError(
                "record_upsert: \"fields\" must be JSON: "
                f"{_error}"
            ) from _error
    if _fields is not None and _fields != "":
        _parsed = json.loads(_fields) if isinstance(_fields, str) else _fields
        if not isinstance(_parsed, dict):
            raise ConnectorConfigError(
                "record_upsert: \"fields\" must be a JSON object — its keys become the request "
                "body."
            )

    out: dict[str, Any] = {}
    _value = config.get("fields")
    if _value is not None and _value != "":
        out.update(json.loads(_value) if isinstance(_value, str) else _value)

    return out



def path(config: dict[str, Any]) -> str:
    """The request path, with each config value URL-ENCODED into it.

    `PATH` above is the TEMPLATE, which is what the descriptor advertises;
    this is what a caller sends. A value interpolated raw changes WHICH URL is
    called — a range like `Sheet1!A:B`, or a sheet named `Q1/Q2` — and the
    provider answers 404 about the document rather than about the encoding.
    """
    return (
        "/services/data/v68.0/sobjects/"
        + quote(str(config.get("sobject") or ""), safe="")
        + "/"
        + quote(str(config.get("externalIdField") or ""), safe="")
        + "/"
        + quote(str(config.get("externalId") or ""), safe="")
    )

def record_upsert(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Create or update one record by an external id field: updated when a record has that value,
    created when none does.
    """
    return call(
        descriptor(),
        operation=OPERATION,
        method=METHOD,
        path=PATH,
        json_body=body(config),
        config=config,
        credentials=credentials,
        mode=mode,
        connection_id=connection_id,
        attempts=attempts,
    )
