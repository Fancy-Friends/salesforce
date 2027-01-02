# Setting up Salesforce

Generated from `provider/manifest.json`; do not edit. Each step cites the provider page it
came from. Words in **bold** are values from YOUR app, filled in where a host shows these steps.

## 1. Create an External Client App with OAuth

In Setup, open External Client App Manager and create a new app. Enable OAuth, set the callback URL to **your host's OAuth redirect URL**, select the scopes "Manage user data via APIs (api)" and "Perform requests at any time (refresh_token, offline_access)". It must be an External Client App: Salesforce has blocked creating new connected apps since Spring '26. On any app created since July 2026, PKCE (S256), refresh token rotation and a 30-day idle expiry for refresh tokens are switched on and cannot be turned off.

**Copy:**

- Callback URL: **your host's OAuth redirect URL**

Source: [help.salesforce.com](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)

## 2. Copy the consumer key and secret

On the app's Settings tab, under OAuth Settings, open Consumer Key and Secret and copy both.

**Yields:** `clientId`, `clientSecret`

Source: [help.salesforce.com](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)

## 3. Store the instance host with the tokens

When an org finishes the OAuth flow, the token response carries instance_url (https://acme.my.salesforce.com). Store its HOST -- acme.my.salesforce.com -- as the connection's instance host, beside the access and refresh tokens. Every API call for that org goes there. Refresh tokens ROTATE: every refresh returns a new one, which must replace the stored one before anything else happens. Never retry a refresh whose answer was not stored, and never refresh one connection twice at once -- a used refresh token sent again revokes the whole grant, and the user has to sign in again. A refresh token unused for 30 days expires.

**Yields:** `instanceHost`

Source: [help.salesforce.com](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5)

## 4. Connect an org and check a read — an AGENT step

Sign in to a Salesforce org through **your app's name**'s OAuth flow, then run a read.

**The agent is asked:**

> Using **your app's name**'s **this connector's name** connection, run limits_get and report the DailyApiRequests Max and Remaining it returns, and the host the call went to.

**Done when:** limits_get answers from the connected org's own *.my.salesforce.com host.

Source: [developer.salesforce.com](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm)
