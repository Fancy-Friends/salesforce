/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */

/**
 * Salesforce's identity on the authoring surface, shared by every Salesforce
 * node.
 *
 * This file must import nothing from the js package: a PHP or Python project
 * installs the ui package and never that one, and the import would be a
 * dangling module the moment it did.
 *
 * ## The sandbox trap
 *
 * Salesforce's test estate is a SANDBOX ORG or a free Developer Edition org: a
 * separate org with its own users, data and OAuth grant, at its own host
 * (acme--dev.sandbox.my.salesforce.com). The host is the connection's
 * credential, so a sandbox is a different connection, not a different URL in
 * this definition. A production token pointed at a node marked sandbox still
 * reaches production -- the host it was issued for decides.
 */

import type { ConnectorDomain, ConnectorMeta } from "@particle-academy/fancy-flow/connectors";

/**
 * The connector API version this package was GENERATED against.
 *
 * A literal, never imported — an imported constant lets an upgrade rewrite the
 * very claim it exists to detect.
 */
export const CONNECTOR_API_VERSION = 1;

/** The parts of a connector's identity that belong to the SERVICE, not the node. */
export const SALESFORCE_SERVICE = {
  service: "salesforce",
  serviceTitle: "Salesforce",
  domain: "crm",
  sandbox: "separate-account",
} as const satisfies Pick<ConnectorMeta, "service" | "serviceTitle" | "domain" | "sandbox">;

/**
 * Every connector domain weaver knows, pinned against fancy-flow's union.
 *
 * A closed set copied into three codebases stays correct only while something
 * MAKES it: this line fails to compile the moment weaver carries a value
 * fancy-flow does not, including the values no provider uses yet.
 */
const WEAVER_DOMAINS: readonly ConnectorDomain[] = [
  "payments",
  "commerce",
  "messaging",
  "email",
  "crm",
  "support",
  "storage",
  "calendar",
  "productivity",
  "database",
  "devtools",
  "analytics",
  "marketing",
  "ai",
  "forms",
  "hr",
  "geo"
];
void WEAVER_DOMAINS;

/** The credentials a Salesforce connection holds. */
export const SALESFORCE_CREDENTIALS = [
  {
    "key": "clientId",
    "label": "Consumer key",
    "scope": "provider",
    "secret": false,
    "help": "From your External Client App's OAuth settings. ONE value for the whole installation -- the same app serves every connected org."
  },
  {
    "key": "clientSecret",
    "label": "Consumer secret",
    "scope": "provider",
    "secret": true,
    "help": "From the same page. Used to exchange the code and to refresh; never sent with an API request."
  },
  {
    "key": "accessToken",
    "label": "Access token",
    "scope": "account",
    "secret": true,
    "help": "Obtained by the host's OAuth exchange, PER CONNECTED ORG. Its lifetime is the org's session timeout, and the token response does not say how long that is -- refresh on a 401 rather than on a clock."
  },
  {
    "key": "instanceHost",
    "label": "Instance host",
    "scope": "account",
    "secret": false,
    "help": "The HOST of instance_url from the token response -- acme.my.salesforce.com, with no https:// and no path. Every API call goes here, and anything that is not a *.my.salesforce.com hostname is refused before the token is sent."
  },
  {
    "key": "refreshToken",
    "label": "Refresh token",
    "scope": "account",
    "secret": true,
    "optional": true,
    "help": "Also per org. Mints access tokens until the grant is revoked or the app's refresh token policy expires it."
  }
] as const;

/**
 * The OAuth2 exchange Salesforce requires — DECLARED here, performed by the
 * host.
 *
 * A consent screen needs a browser, a redirect URI and somewhere to persist
 * the result, and all three belong to the host; a package that ran the dance
 * itself would have to own a web server. So this says precisely enough for a
 * host to do it.
 *
 * The provider does not document an access-token lifetime. The host must
 * retain the refresh token and react to expiry rather than scheduling refresh
 * from an invented TTL.
 *
 * Its refresh tokens ROTATE, and they are single use. Every refresh returns a
 * new one and spends the one submitted, so REPLAYING a spent token revokes the
 * entire grant — the user is signed out, with nothing in the failure that says
 * why.
 *
 * Two consequences, both of which a host gets wrong by default. Do not RETRY a
 * failed refresh with the same token: a response that arrived but was not
 * persisted — a crash between the reply and the write — makes the retry a
 * replay. And do not refresh concurrently, because two workers refreshing at
 * once means one of them replays. Persist the returned token BEFORE using the
 * access token it came with.
 *
 * This provider requires PKCE (S256). Generate a verifier per authorization,
 * send its challenge on the authorize call, and send the VERIFIER ITSELF on
 * the token exchange — which means it has to survive between two separate
 * requests. Without it the exchange is refused outright rather than degraded.
 */
export const SALESFORCE_OAUTH = {
  "flow": "authorization_code",
  "authorizeUrl": "https://login.salesforce.com/services/oauth2/authorize",
  "tokenUrl": "https://login.salesforce.com/services/oauth2/token",
  "revoke": {
    "url": "https://login.salesforce.com/services/oauth2/revoke",
    "param": "token",
    "scope": "grant"
  },
  "scopes": [
    "api",
    "refresh_token"
  ],
  "pkce": "S256",
  "accessTokenCredential": "accessToken",
  "refreshTokenCredential": "refreshToken",
  "refreshTokenRotates": true,
  "accessTokenTtlSeconds": null
} as const;

/** Build a Salesforce node's connector metadata from the operation it performs. */
export function salesforceMeta(
  role: ConnectorMeta["role"],
  operation: string,
  docs: string,
): ConnectorMeta {
  return { ...SALESFORCE_SERVICE, role, operation, docs };
}
