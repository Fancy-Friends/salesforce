# GENERATED FILE — do not edit.
#
# Emitted from provider/manifest.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/manifest.json (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

"""Salesforce for Python.

The service descriptor, its faker, its delivery contract, and one function
per operation — plain HTTP on the stdlib, no vendor SDK and no runtime
dependency.
"""

from __future__ import annotations

from ._fake import FakeValues
from .actions.composite import composite
from .actions.limits_get import limits_get
from .actions.query import query
from .actions.query_all import query_all
from .actions.query_more import query_more
from .actions.recent_list import recent_list
from .actions.record_create import record_create
from .actions.record_delete import record_delete
from .actions.record_deleted_list import record_deleted_list
from .actions.record_get import record_get
from .actions.record_update import record_update
from .actions.record_updated_list import record_updated_list
from .actions.record_upsert import record_upsert
from .actions.search import search
from .actions.sobject_describe import sobject_describe
from .actions.sobject_list import sobject_list
from .faker import respond
from .service import BASE_URLS, CONNECTOR_API_VERSION, REQUIRES, SANDBOX, SERVICE, TITLE, descriptor

__version__ = "0.1.0"

__all__ = [
    "BASE_URLS",
    "CONNECTOR_API_VERSION",
    "REQUIRES",
    "SANDBOX",
    "SERVICE",
    "TITLE",
    "FakeValues",
    "composite",
    "descriptor",
    "limits_get",
    "query",
    "query_all",
    "query_more",
    "recent_list",
    "record_create",
    "record_delete",
    "record_deleted_list",
    "record_get",
    "record_update",
    "record_updated_list",
    "record_upsert",
    "respond",
    "search",
    "sobject_describe",
    "sobject_list",
]
