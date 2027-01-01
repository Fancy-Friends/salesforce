# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/query-all.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/query-all.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Run a SOQL query that also returns deleted and archived records (queryAll).

GET /services/data/v68.0/queryAll —
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_queryall.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

from typing import Any

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "query_all"
METHOD = "GET"
PATH = "/services/data/v68.0/queryAll"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the form body for one call, failing loudly and specifically."""
    if config.get("q") is None or config.get("q") == "":
        raise ConnectorConfigError(
            "query_all: \"q\" is required (SOQL query)."
        )

    out: dict[str, Any] = {}
    _value = config.get("q")
    if _value is None or _value == "":
        raise ConnectorConfigError("query_all: \"q\" is required.")

    out["q"] = str(_value)

    return out


def query_all(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Run a SOQL query that also returns deleted and archived records (queryAll)."""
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
