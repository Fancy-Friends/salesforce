# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/record-delete.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/record-delete.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Delete one record of any object. It goes to the org's Recycle Bin.

DELETE /services/data/v68.0/sobjects/{sobject}/{recordId} —
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_delete_record.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "record_delete"
METHOD = "DELETE"
PATH = "/services/data/v68.0/sobjects/{sobject}/{recordId}"
SIDE_EFFECTS = "idempotent"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the form body for one call, failing loudly and specifically."""
    if config.get("sobject") is None or config.get("sobject") == "":
        raise ConnectorConfigError(
            "record_delete: \"sobject\" is required (Object)."
        )

    if config.get("recordId") is None or config.get("recordId") == "":
        raise ConnectorConfigError(
            "record_delete: \"recordId\" is required (Record id)."
        )

    out: dict[str, Any] = {}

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
        + quote(str(config.get("recordId") or ""), safe="")
    )

def record_delete(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Delete one record of any object. It goes to the org's Recycle Bin."""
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
