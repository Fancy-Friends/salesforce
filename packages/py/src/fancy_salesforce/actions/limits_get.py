# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/limits-get.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/limits-get.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Read the org's limits and what remains of each, such as the daily API
request allowance.

GET /services/data/v68.0/limits —
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

from typing import Any

from .._runtime import CallResult, Mode, call
from ..service import descriptor

OPERATION = "limits_get"
METHOD = "GET"
PATH = "/services/data/v68.0/limits"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the form body for one call, failing loudly and specifically."""
    out: dict[str, Any] = {}

    return out


def limits_get(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Read the org's limits and what remains of each, such as the daily API request allowance."""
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
