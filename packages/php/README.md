# Salesforce

[![Fancified](art/fancified.svg)](https://particle.academy)

Salesforce as **four imported, versioned packages**, one per runtime: PHP (plain,
with a Laravel facade when Laravel is there), Node, Python, and a `ui` package for
[fancy-flow][flow]. Each works standalone, in any project; fancy-flow is optional.
Not vendored source: a copy cannot be upgraded, and third-party APIs change.

[flow]: https://github.com/Particle-Academy/fancy-flow

| Runtime | Package | Install |
|---|---|---|
| PHP 8.4+, any project (Laravel facade included) | `particle-academy/salesforce-php` | `composer require particle-academy/salesforce-php` |
| Node | `@particle-academy/salesforce-js` | `npm install @particle-academy/salesforce-js` |
| Python 3.11+ | `fancy-salesforce` | `pip install fancy-salesforce` |
| fancy-flow authoring surface | `@particle-academy/salesforce-ui` | `npm install @particle-academy/salesforce-ui` |

The `ui` package is the fancy-flow editor surface and is React on every host — a
PHP or Python project using fancy-flow installs it *and* its own runtime package,
and never the `js` one. Without fancy-flow you do not need it.

## Use it

Each package stands on its own. None of them needs a framework, and [fancy-flow][flow]
is optional: it is what the `ui` package plugs into, not something the runtime
packages depend on. Every example below runs in `fake` mode, so it works on a fresh
install before you have an account; drop the mode (or set it to `live`) and pass
credentials to reach Salesforce.

### PHP — any project

```php
use ParticleAcademy\Salesforce\SalesforceClient;

$client = new SalesforceClient(mode: 'fake');

$result = $client->queryAll([
    'q' => 'SELECT Id, Name FROM Account WHERE LastModifiedDate = TODAY',
]);

$result->data; // the payload
```

One method per operation, or `$client->call('query_all', [...])` by name. A real
call takes `new SalesforceClient(mode: 'live', credentials: [...])`. Composer installs no
Laravel package for this.

### PHP — with Laravel

The service provider and the facade are discovered automatically; nothing else changes.

```php
use ParticleAcademy\Salesforce\Laravel\Salesforce;

$result = Salesforce::queryAll([
    'q' => 'SELECT Id, Name FROM Account WHERE LastModifiedDate = TODAY',
]);
```

Credentials and the mode are read from `config('connectors.salesforce')`, filled from the
environment (`SALESFORCE_MODE` and the credential variables);
`php artisan vendor:publish --tag=salesforce-config` copies the file to
`config/connectors/salesforce.php`. In a test, `Salesforce::fake()`
answers every call from the faker and records it for `assertSent`.

### Node

```ts
import { salesforceQueryAll } from "@particle-academy/salesforce-js";

const result = await salesforceQueryAll({ config: {
  "q": "SELECT Id, Name FROM Account WHERE LastModifiedDate = TODAY"
}, mode: "fake" });
```

### Python

```python
from fancy_salesforce import query_all

result = query_all({
    "q": "SELECT Id, Name FROM Account WHERE LastModifiedDate = TODAY",
}, mode="fake")
```

## What it costs you

One dependency: `@particle-academy/fancy-connector-core` (or
`particle-academy/fancy-connector-core` on Composer), which the `js` and `php`
packages pull in themselves. The Python package has **zero** runtime
dependencies.

**No Salesforce SDK.** Plain HTTP, deliberately: a vendor SDK is third-party code
subject to the kit's full approval bar, and one per provider is hundreds of
dependencies nobody is tracking.

## Setting it up

Everything below is generated from `provider/manifest.json`, so it cannot disagree with what the packages do.

### On Salesforce's side

1. **Create an External Client App with OAuth** — In Setup, open External Client App Manager and create a new app. Enable OAuth, set the callback URL to **your host's OAuth redirect URL**, select the scopes "Manage user data via APIs (api)" and "Perform requests at any time (refresh_token, offline_access)". It must be an External Client App: Salesforce has blocked creating new connected apps since Spring '26. On any app created since July 2026, PKCE (S256), refresh token rotation and a 30-day idle expiry for refresh tokens are switched on and cannot be turned off. ([help.salesforce.com](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5))
2. **Copy the consumer key and secret** — On the app's Settings tab, under OAuth Settings, open Consumer Key and Secret and copy both. ([help.salesforce.com](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5))
3. **Store the instance host with the tokens** — When an org finishes the OAuth flow, the token response carries instance_url (https://acme.my.salesforce.com). Store its HOST -- acme.my.salesforce.com -- as the connection's instance host, beside the access and refresh tokens. Every API call for that org goes there. Refresh tokens ROTATE: every refresh returns a new one, which must replace the stored one before anything else happens. Never retry a refresh whose answer was not stored, and never refresh one connection twice at once -- a used refresh token sent again revokes the whole grant, and the user has to sign in again. A refresh token unused for 30 days expires. ([help.salesforce.com](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5))
4. **Connect an org and check a read** — Sign in to a Salesforce org through **your app's name**'s OAuth flow, then run a read. ([developer.salesforce.com](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm))

Every step in full — who does it, what to paste, which credentials it yields, and how you know it worked — is in [SETUP.md](SETUP.md).

### Credentials

A Salesforce connection holds 5 values.

**Two kinds of value, and mixing them up matters.** A `provider` credential is ONE value for the whole installation — an OAuth app's client secret serves every connected account. An `account` credential is one per connected account. A host that stores the second where it stores the first lets one account's credentials reach another's.

| Field | Scope | Secret | Where it comes from |
|---|---|---|---|
| **Consumer key** | per installation | not secret | From your External Client App's OAuth settings. ONE value for the whole installation -- the same app serves every connected org. |
| **Consumer secret** | per installation | **secret** | From the same page. Used to exchange the code and to refresh; never sent with an API request. |
| **Access token** | per connected account | **secret** | Obtained by the host's OAuth exchange, PER CONNECTED ORG. Its lifetime is the org's session timeout, and the token response does not say how long that is -- refresh on a 401 rather than on a clock. |
| **Instance host** | per connected account | not secret | The HOST of instance_url from the token response -- acme.my.salesforce.com, with no https:// and no path. Every API call goes here, and anything that is not a *.my.salesforce.com hostname is refused before the token is sent. |
| **Refresh token** *(optional)* | per connected account | **secret** | Also per org. Mints access tokens until the grant is revoked or the app's refresh token policy expires it. |

### Authorising

Salesforce uses OAuth2 (authorization_code). The package DECLARES the exchange; the HOST performs it — a consent screen needs a browser, a redirect URI and somewhere to persist the result, and all three belong to the host.

- **Authorize URL** — https://login.salesforce.com/services/oauth2/authorize
- **Token URL** — https://login.salesforce.com/services/oauth2/token
- **Scopes** — `api`, `refresh_token`
- **Access token lifetime** — not documented by the provider. The host must retain the refresh token and refresh in response to expiry rather than scheduling from an invented TTL.
- **PKCE is REQUIRED** (`S256`). Generate a verifier per authorization, send its challenge on the authorize call, and send the verifier itself on the token exchange — so it has to survive between two separate requests. Without it the exchange is refused outright.

**The refresh tokens ROTATE, and they are single use.** Every refresh returns a new one and spends the one submitted, so replaying a spent token revokes the ENTIRE grant — the user is signed out, with nothing in the failure that says why.

Two consequences, both of which a host gets wrong by default:

1. **Do not RETRY a failed refresh with the same token.** A response that arrived but was not persisted — a crash between the reply and the write — turns the reflexive retry into a replay.
2. **Do not refresh CONCURRENTLY.** Two workers refreshing at once means one of them replays.

Persist the returned token before using the access token it came with.

### The estate

Salesforce has a test estate on the same host, reached with credentials from a SEPARATE test account you register. Selecting sandbox mode uses those credentials.

> Salesforce's test estate is a SANDBOX ORG or a free Developer Edition org: a separate org with its own users, data and OAuth grant, at its own host (acme--dev.sandbox.my.salesforce.com). The host is the connection's credential, so a sandbox is a different connection, not a different URL in this definition. A production token pointed at a node marked sandbox still reaches production -- the host it was issued for decides.

## What it can do

### Actions

#### `composite` — Salesforce composite request

Run up to 25 REST subrequests in one call, where later ones can use earlier results (@{refId.id}), optionally all-or-nothing.

`POST /services/data/v68.0/composite` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `compositeRequest` | yes | A JSON array of subrequests, each with method, url, referenceId and (for a write) body -- for example [{"method": "POST", "url": "/services/data/v68.0/sobjects/Account", "referenceId": "acct", "body": {"Name": "Acme"}}]. |
| `allOrNone` | no | Roll every subrequest back when one fails. |

#### `limits_get` — Salesforce org limits

Read the org's limits and what remains of each, such as the daily API request allowance.

`GET /services/data/v68.0/limits` · reads only — safe to replay

Takes no input.

#### `query_all` — Query Salesforce including deleted

Run a SOQL query that also returns deleted and archived records (queryAll).

`GET /services/data/v68.0/queryAll` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `q` | yes | A SOQL query. Salesforce answers at most 2,000 records per page; the rest are fetched with query_more. |

#### `query_more` — Next page of a Salesforce query

Fetch the next page of a query or queryAll result.

`GET /services/data/v68.0/query/{cursor}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `cursor` | yes | The LAST segment of the previous page's nextRecordsUrl (01gD0000002HU6KIAW-2000). |

#### `query` — Query Salesforce (SOQL)

Run a SOQL query and return the first page of matching records.

`GET /services/data/v68.0/query` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `q` | yes | A SOQL query. Salesforce answers at most 2,000 records per page; the rest are fetched with query_more. |

#### `recent_list` — Recently viewed Salesforce records

List the records the connected user most recently viewed or referenced.

`GET /services/data/v68.0/recent` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `limit` | no | How many records to return, at most 200. |

#### `record_create` — Create Salesforce record

Create a record of any object -- Account, Contact, Lead, Opportunity, Case or a custom object -- with typed field values.

`POST /services/data/v68.0/sobjects/{sobject}/` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `fields` | yes | The new record as a JSON object of field API name to value, for example {"Name": "Acme", "NumberOfEmployees": 40}. Values keep their JSON types -- a number, a boolean, null -- which is what Salesforce expects for number, checkbox and cleared fields. |

#### `record_delete` — Delete Salesforce record

Delete one record of any object. It goes to the org's Recycle Bin.

`DELETE /services/data/v68.0/sobjects/{sobject}/{recordId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `recordId` | yes | The record's 15- or 18-character id, from record_create's data.id or a query. |

#### `record_deleted_list` — List deleted Salesforce records

List records of one object deleted in a time window (up to 15 days back).

`GET /services/data/v68.0/sobjects/{sobject}/deleted/` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `start` | yes | ISO 8601 start of the window, with a time zone. |
| `end` | yes | ISO 8601 end of the window, with a time zone. |

#### `record_get` — Get Salesforce record

Read one record of any object, with the fields you name.

`GET /services/data/v68.0/sobjects/{sobject}/{recordId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `recordId` | yes | The record's 15- or 18-character id, from record_create's data.id or a query. |
| `fields` | no | Comma-separated field API names. Blank returns every field the user can read. |

#### `record_update` — Update Salesforce record

Change fields on one record of any object. Fields you leave out are unchanged.

`PATCH /services/data/v68.0/sobjects/{sobject}/{recordId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `recordId` | yes | The record's 15- or 18-character id, from record_create's data.id or a query. |
| `fields` | yes | The fields to change, as a JSON object of field API name to value. null clears a field. For example {"Name": "Acme", "NumberOfEmployees": 40}. |

#### `record_updated_list` — List updated Salesforce records

List the ids of records of one object updated in a time window (up to 30 days back).

`GET /services/data/v68.0/sobjects/{sobject}/updated/` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `start` | yes | ISO 8601 start of the window, with a time zone. |
| `end` | yes | ISO 8601 end of the window, with a time zone. |

#### `record_upsert` — Upsert Salesforce record

Create or update one record by an external id field: updated when a record has that value, created when none does.

`PATCH /services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |
| `externalIdField` | yes | The API name of a field marked External ID on the object (or Id). |
| `externalId` | yes | The value to match on. |
| `fields` | yes | The record's fields as a JSON object. Do not repeat the external id field here. For example {"Name": "Acme", "NumberOfEmployees": 40}. |

#### `search` — Search Salesforce (SOSL)

Run a SOSL search across objects and return the matching records.

`GET /services/data/v68.0/search` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `q` | yes | A SOSL search string. |

#### `sobject_describe` — Describe a Salesforce object

Read one object's full metadata: every field with its type, whether it is required, and its picklist values.

`GET /services/data/v68.0/sobjects/{sobject}/describe` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `sobject` | yes | The object's API name: Account, Contact, Lead, Opportunity, or a custom object such as Invoice__c. |

#### `sobject_list` — List Salesforce objects

List every object in the org the user can see, with what each allows (describeGlobal).

`GET /services/data/v68.0/sobjects` · reads only — safe to replay

Takes no input.

## Run it before you have credentials

Every operation ships a **faker**, whether or not Salesforce has a sandbox. Set a
node's mode to `fake` and it returns the shape Salesforce actually publishes — the
same field names, deterministically — so you can wire the downstream nodes before
touching an account, a key, or a network.

## This repository is generated

`provider/` is the source. Everything under `packages/` is emitted from it and
**must not be hand-edited** — CI regenerates and diffs on every push, and the
next protocol sync destroys anything it finds. See [`AGENTS.md`](AGENTS.md).

## Two namespaces, which do not match on purpose

The repo is `github.com/Fancy-Friends/salesforce`; the packages publish under
`particle-academy`. Nothing derives one from the other — the names come from
weaver's `friends.json` and nowhere else.

## Licence

MIT.
