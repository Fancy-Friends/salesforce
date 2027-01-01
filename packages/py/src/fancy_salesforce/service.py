# GENERATED FILE — do not edit.
#
# Emitted from provider/manifest.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/manifest.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Salesforce, as one service descriptor shared by every Salesforce operation.

The Python twin of the js and php packages' service modules.

## The sandbox trap, written down where it is used

Salesforce's test estate is a SANDBOX ORG or a free Developer Edition org: a
separate org with its own users, data and OAuth grant, at its own host
(acme--dev.sandbox.my.salesforce.com). The host is the connection's
credential, so a sandbox is a different connection, not a different URL in
this definition. A production token pointed at a node marked sandbox still
reaches production -- the host it was issued for decides.
"""

from __future__ import annotations

from ._runtime import ConnectorConfigError, PreparedRequest, ServiceDescriptor
from .faker import respond

# The connector API version this package was GENERATED against. A literal,
# never imported: an imported constant lets an upgrade rewrite the very claim
# it exists to detect, after which the copy agrees with itself forever.
CONNECTOR_API_VERSION = 1

SERVICE = "salesforce"
TITLE = "Salesforce"
SANDBOX = "separate-account"
BASE_URLS = {
    "live": "https://{instance_host}",
    "sandbox": "https://{instance_host}",
}

"""Credential keys a remote call cannot proceed without."""
REQUIRES = [
    "accessToken",
    "instanceHost",
]


def authorize(
    credentials: dict[str, str | None],
    request: PreparedRequest,
    mode: str,
) -> None:
    """Apply Salesforce's auth scheme to an outgoing request.
    
    The token is valid at ONE org's host, which Salesforce names in the token
    response as instance_url (https://acme.my.salesforce.com). The host is a
    CREDENTIAL of the connection, and because it decides where the bearer token
    is sent it is held to hostAllow in every runtime before a request leaves: a
    stored value of anything but a *.my.salesforce.com hostname is refused by
    name. Store the HOST of instance_url -- no scheme, no path. ONE suffix
    covers every org type, because each is a partition under it: production
    acme.my.salesforce.com, a sandbox acme--dev.sandbox.my.salesforce.com,
    scratch, develop (Developer Edition), demo, patch and trailblaze orgs, and
    Government Cloud (help: xcloud.domain_name_url_formats,
    xcloud.domain_name_partitioned_domains). A legacy instanced host
    (na1.salesforce.com) is refused on purpose: the release update "Update
    Instanced URLs in API Traffic" requires the org's My Domain, enforced in
    production from January 2027. NOT allowed, because no Salesforce page was
    found naming them: a salesforce.mil (Government Cloud Plus - Defense) host
    and Salesforce on Alibaba Cloud -- each is one verified suffix away when an
    org needs it.
    """
    import re as _re

    _allowed = (
        ".my.salesforce.com",
    )
    _host = str(credentials.get("instanceHost") or "")
    if not _re.fullmatch(r"[A-Za-z0-9-]+(?:[.][A-Za-z0-9-]+)+", _host) or not any(
        _host.lower().endswith(suffix) for suffix in _allowed
    ):
        raise ConnectorConfigError(
            "Salesforce: \"instanceHost\" is not a host this connector may call — expected a "
            "hostname ending in \".my.salesforce.com\", with no scheme, port or path."
        )
    request.url = request.url.replace("{instance_host}", _host.lower())
    request.url = request.url.replace("%7Binstance_host%7D", _host.lower())

    request.headers["Authorization"] = f"Bearer {credentials.get('accessToken') or ''}"


def descriptor() -> ServiceDescriptor:
    """The Salesforce service, for the Python runtime."""
    return ServiceDescriptor(
        service=SERVICE,
        title=TITLE,
        sandbox=SANDBOX,
        base_urls=BASE_URLS,
        requires=REQUIRES,
        authorize=authorize,
        faker=respond,
        idempotency_header=None,
    )
