# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/ by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/ (or weaver's template/) and regenerate:
#
# npm run provider -- salesforce

from .composite import composite
from .limits_get import limits_get
from .query import query
from .query_all import query_all
from .query_more import query_more
from .recent_list import recent_list
from .record_create import record_create
from .record_delete import record_delete
from .record_deleted_list import record_deleted_list
from .record_get import record_get
from .record_update import record_update
from .record_updated_list import record_updated_list
from .record_upsert import record_upsert
from .search import search
from .sobject_describe import sobject_describe
from .sobject_list import sobject_list

__all__ = [
    "composite",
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
    "search",
    "sobject_describe",
    "sobject_list",
]
