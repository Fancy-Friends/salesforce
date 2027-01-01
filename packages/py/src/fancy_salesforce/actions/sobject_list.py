# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/sobject-list.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/sobject-list.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""List every object in the org the user can see, with what each allows
(describeGlobal).

GET /services/data/v68.0/sobjects —
https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_describeGlobal.htm

This describes the request. `call` resolves the connection, picks the
estate, and either calls Salesforce or calls the faker.
"""

from __future__ import annotations

from typing import Any

from .._runtime import CallResult, Mode, call
from ..service import descriptor

OPERATION = "sobject_list"
METHOD = "GET"
PATH = "/services/data/v68.0/sobjects"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the form body for one call, failing loudly and specifically."""
    out: dict[str, Any] = {}

    return out


def sobject_list(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """List every object in the org the user can see, with what each allows (describeGlobal)."""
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
