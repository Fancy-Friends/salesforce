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
 * Salesforce, as one service descriptor shared by every Salesforce operation.
 *
 * @particle-academy/fancy-connector-core carries what is true of ALL
 * connectors. This carries what is true of Salesforce: its base URL, its auth
 * scheme, its idempotency header, and its faker.
 *
 * ## The sandbox trap, written down where it is used
 *
 * Salesforce's test estate is a SANDBOX ORG or a free Developer Edition org: a
 * separate org with its own users, data and OAuth grant, at its own host
 * (acme--dev.sandbox.my.salesforce.com). The host is the connection's
 * credential, so a sandbox is a different connection, not a different URL in
 * this definition. A production token pointed at a node marked sandbox still
 * reaches production -- the host it was issued for decides.
 */

import type { ConnectorMode, PreparedRequest, ServiceDescriptor } from "@particle-academy/fancy-connector-core";

import { salesforceFaker } from "./faker.js";

/**
 * The connector API version this package was GENERATED against.
 *
 * A literal, never imported. An imported constant lets an upgrade rewrite the
 * very claim it exists to detect, after which the copy agrees with itself
 * forever.
 */
export const CONNECTOR_API_VERSION = 1;

export const SALESFORCE_BASE_URLS = {
  "live": "https://{instance_host}",
  "sandbox": "https://{instance_host}"
} as const;

/** Credential keys a remote call cannot proceed without. */
export const SALESFORCE_REQUIRES = [
  "accessToken",
  "instanceHost"
] as const;

/**
 * Apply Salesforce's auth scheme to an outgoing request.
 *
 * The token is valid at ONE org's host, which Salesforce names in the token
 * response as instance_url (https://acme.my.salesforce.com). The host is a
 * CREDENTIAL of the connection, and because it decides where the bearer token
 * is sent it is held to hostAllow in every runtime before a request leaves: a
 * stored value of anything but a *.my.salesforce.com hostname is refused by
 * name. Store the HOST of instance_url -- no scheme, no path. ONE suffix
 * covers every org type, because each is a partition under it: production
 * acme.my.salesforce.com, a sandbox acme--dev.sandbox.my.salesforce.com,
 * scratch, develop (Developer Edition), demo, patch and trailblaze orgs, and
 * Government Cloud (help: xcloud.domain_name_url_formats,
 * xcloud.domain_name_partitioned_domains). A legacy instanced host
 * (na1.salesforce.com) is refused on purpose: the release update "Update
 * Instanced URLs in API Traffic" requires the org's My Domain, enforced in
 * production from January 2027. NOT allowed, because no Salesforce page was
 * found naming them: a salesforce.mil (Government Cloud Plus - Defense) host
 * and Salesforce on Alibaba Cloud -- each is one verified suffix away when an
 * org needs it.
 *
 * The mode is passed in because for some providers auth and estate are the
 * same decision expressed in the URL; here it is unused, and saying so is
 * cheaper than wondering later whether it was forgotten.
 */
export function salesforceAuthorize(
  credentials: Record<string, string | undefined>,
  request: PreparedRequest,
  _mode: ConnectorMode,
): void {
  const instanceHostRaw = String(credentials.instanceHost ?? "");
  if (!/^[A-Za-z0-9-]+(?:[.][A-Za-z0-9-]+)+$/.test(instanceHostRaw) || ![".my.salesforce.com"].some((suffix) => instanceHostRaw.toLowerCase().endsWith(suffix))) {
    throw new Error("Salesforce: \"instanceHost\" is not a host this connector may call — expected a hostname ending in \".my.salesforce.com\", with no scheme, port or path.");
  }
  const instanceHostHost = instanceHostRaw.toLowerCase();
  request.url = request.url.split("{instance_host}").join(instanceHostHost).split("%7Binstance_host%7D").join(instanceHostHost);

  request.headers.Authorization = `Bearer ${credentials.accessToken ?? ""}`;
}

/** The Salesforce service, for the TypeScript runtime. */
export const SALESFORCE: ServiceDescriptor = {
  service: "salesforce",
  title: "Salesforce",
  sandbox: "separate-account",
  baseUrls: { ...SALESFORCE_BASE_URLS },
  requires: [...SALESFORCE_REQUIRES],
  authorize: salesforceAuthorize,
  faker: salesforceFaker,
};
