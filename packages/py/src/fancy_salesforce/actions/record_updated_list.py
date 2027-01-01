# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/record-updated-list.json by weaver's
# generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/record-updated-list.json (or weaver's template/) and
# regenerate:
#
# npm run provider -- salesforce

"""List the ids of records of one object updated in a time window (up to 30
days back).

GET /services/data/v68.0/sobjects/{sobject}/updated/ —
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getupdated.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "record_updated_list"
METHOD = "GET"
PATH = "/services/data/v68.0/sobjects/{sobject}/updated/"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the form body for one call, failing loudly and specifically."""
    if config.get("sobject") is None or config.get("sobject") == "":
        raise ConnectorConfigError(
            "record_updated_list: \"sobject\" is required (Object)."
        )

    if config.get("start") is None or config.get("start") == "":
        raise ConnectorConfigError(
            "record_updated_list: \"start\" is required (Start)."
        )

    if config.get("end") is None or config.get("end") == "":
        raise ConnectorConfigError(
            "record_updated_list: \"end\" is required (End)."
        )

    out: dict[str, Any] = {}
    _value = config.get("start")
    if _value is None or _value == "":
        raise ConnectorConfigError("record_updated_list: \"start\" is required.")

    out["start"] = str(_value)
    _value = config.get("end")
    if _value is None or _value == "":
        raise ConnectorConfigError("record_updated_list: \"end\" is required.")

    out["end"] = str(_value)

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
        + "/updated/"
    )

def record_updated_list(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """List the ids of records of one object updated in a time window (up to 30 days back)."""
    return call(
        descriptor(),
        operation=OPERATION,
        method=METHOD,
        path=PATH,
        form=body(config),
        config=config,
        credentials=credentials,
        mode=mode,
        connection_id=connection_id,
        attempts=attempts,
    )
