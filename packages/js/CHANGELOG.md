# Changelog

All notable changes to `@particle-academy/salesforce-ui`, `@particle-academy/salesforce-js`,
`particle-academy/salesforce-php` and `fancy-salesforce`.

The four packages share one version, because they are generated from one
`provider/` definition and a version that meant something different in each
would be a version nobody could reason about.

## [0.1.0] — 2027-01-01

### Added

- **The first Salesforce connector**, against the REST API at version 68.0
  (Winter '27). Every operation works on ANY object — Account, Contact, Lead,
  Opportunity, Case, or a custom object such as `Invoice__c` — named by its
  API name in `sobject`:

  | Operation | Call |
  |---|---|
  | `record_create` | `POST sobjects/{sobject}/` |
  | `record_get` | `GET sobjects/{sobject}/{recordId}`, with the `fields` you name |
  | `record_update` | `PATCH sobjects/{sobject}/{recordId}` |
  | `record_upsert` | `PATCH sobjects/{sobject}/{externalIdField}/{externalId}` |
  | `record_delete` | `DELETE sobjects/{sobject}/{recordId}` |
  | `query`, `query_all`, `query_more` | SOQL, including deleted records, and the next page |
  | `search` | SOSL |
  | `sobject_list`, `sobject_describe` | every object in the org, and one object's fields |
  | `record_updated_list`, `record_deleted_list` | ids changed in a time window |
  | `composite` | up to 25 subrequests in one call |
  | `limits_get`, `recent_list` | the org's limits, and recently viewed records |

- **The record is the body, with its types.** `fields` is a JSON object —
  `{"Name": "Acme", "NumberOfEmployees": 40, "IsActive__c": true}` — sent as
  the request body itself, so a number stays a number and a checkbox a
  boolean. An array or a plain value is refused by name before any request.

- **Every call goes to the connected org's own host.** Store the HOST of the
  token response's `instance_url` (`acme.my.salesforce.com`) as the
  connection's `instanceHost`. Anything that is not a `*.my.salesforce.com`
  hostname — a scheme, a port, a path, another domain, a legacy
  `na1.salesforce.com` — is refused in every runtime before the access token
  is sent.

- **OAuth is declared for the host to run**: authorization code with PKCE
  (S256), scopes `api` and `refresh_token`. **Refresh tokens ROTATE** — locked
  on for every app created since July 2026 — so a host must never retry a
  refresh whose reply it did not store, and never refresh one connection
  twice at once: a replayed token revokes the whole grant. The token
  response carries no lifetime; refresh on a 401.

- **Any PHP project, Laravel or not.** `ParticleAcademy\Salesforce\SalesforceClient`
  takes its mode and credentials as plain constructor values and has one
  method per operation — `(new SalesforceClient(mode: 'fake'))->queryAll([...])`
  — or `call('query_all', [...])` by name. It needs no framework; Laravel is
  suggested, never required. With Laravel, the `Salesforce` facade, its
  `fake()` and the service provider are that same client underneath.
  `Laravel\SalesforceClient` remains as a deprecated alias taking the old
  settings array.
- **A CI job that keeps it true**: the package is installed into an empty
  project with no dev dependencies, and fails if a `laravel/*` or
  `illuminate/*` package came along, if Illuminate is used outside
  `src/Laravel/`, or if a fake call through the plain client does not answer.
- **The README shows one call four ways** — plain PHP, the Laravel facade,
  Node, Python — and says what is true: each package stands alone, and
  fancy-flow is optional.

### Not yet

- Triggers. Salesforce delivers change events over the Pub/Sub API (gRPC)
  or CometD, not plain HTTP webhooks, so the first trigger will be a poll.
- The OAuth token calls as operations (refresh, revoke): they authenticate
  differently from every other call, and that path does not fill the
  org's host yet.
- Bulk API 2.0, the Tooling, Metadata and UI APIs, approvals, and the rest of
  the REST surface — full coverage is the goal, and this release is its core.
