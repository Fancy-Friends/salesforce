# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/composite.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/composite.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Run up to 25 REST subrequests in one call, where later ones can use earlier
results (@{refId.id}), optionally all-or-nothing.

POST /services/data/v68.0/composite —
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

import json
from typing import Any

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "composite"
METHOD = "POST"
PATH = "/services/data/v68.0/composite"
SIDE_EFFECTS = "unsafe-to-replay"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    _compositerequest = config.get("compositeRequest")
    if _compositerequest is None or _compositerequest == "":
        raise ConnectorConfigError(
            "composite: \"compositeRequest\" is required (Subrequests)."
        )
    if isinstance(_compositerequest, str) and _compositerequest != "":
        try:
            json.loads(_compositerequest)
        except ValueError as _error:
            raise ConnectorConfigError(
                "composite: \"compositeRequest\" must be JSON: "
                f"{_error}"
            ) from _error

    out: dict[str, Any] = {}
    _value = config.get("compositeRequest")
    if _value is not None and _value != "":
        out["compositeRequest"] = json.loads(_value) if isinstance(_value, str) else _value
    _value = config.get("allOrNone")
    if _value is not None and _value != "":
        out["allOrNone"] = bool(_value)

    return out


def composite(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Run up to 25 REST subrequests in one call, where later ones can use earlier results
    (@{refId.id}), optionally all-or-nothing.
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
