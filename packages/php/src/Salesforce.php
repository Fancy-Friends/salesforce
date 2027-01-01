<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce;

use ParticleAcademy\Connectors\ConnectorConfigException;
use ParticleAcademy\Connectors\FakeValues;
use ParticleAcademy\Connectors\Mode;
use ParticleAcademy\Connectors\PreparedRequest;
use ParticleAcademy\Connectors\SandboxKind;
use ParticleAcademy\Connectors\ServiceDescriptor;

/*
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
 * The PHP twin of the js package's `src/service.ts`.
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
final class Salesforce
{
    // The connector API version this package was GENERATED against. A
    // literal, never imported: an imported constant lets an upgrade rewrite
    // the very claim it exists to detect.
    public const CONNECTOR_API_VERSION = 1;

    public const SERVICE = 'salesforce';

    public const LIVE_URL = 'https://{instance_host}';
    public const SANDBOX_URL = 'https://{instance_host}';

    /** @var list<string> Credential keys a remote call cannot proceed without. */
    public const REQUIRES = [
        'accessToken',
        'instanceHost',
    ];

    public static function descriptor(): ServiceDescriptor
    {
        return new ServiceDescriptor(
            service: self::SERVICE,
            title: 'Salesforce',
            sandbox: SandboxKind::SeparateAccount,
            baseUrls: [
                Mode::Live->value => self::LIVE_URL,
                Mode::Sandbox->value => self::SANDBOX_URL,
            ],
            requires: self::REQUIRES,
            authorize: self::authorize(...),
            // The core calls a faker ($operation, $config, $fake, $input); respond()
            // takes TypeScript's FakeRequest shape. This is the translation.
            faker: static fn (string $operation, array $config, FakeValues $fake, mixed $input = null): mixed => SalesforceFaker::respond(
                $operation,
                ['config' => $config, 'fake' => $fake, 'input' => $input],
            ),
        );
    }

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
     * @param array<string,string> $credentials
     */
    public static function authorize(array $credentials, PreparedRequest $request, Mode $mode): void
    {
        $instanceHost = (string) ($credentials['instanceHost'] ?? '');
        if (preg_match('/\A[A-Za-z0-9-]+(?:[.][A-Za-z0-9-]+)+\z/', $instanceHost) !== 1
            || array_filter(['.my.salesforce.com'], static fn (string $suffix): bool => str_ends_with(strtolower($instanceHost), $suffix)) === []) {
            throw new ConnectorConfigException('Salesforce: "instanceHost" is not a host this connector may call — expected a hostname ending in ".my.salesforce.com", with no scheme, port or path.');
        }
        $request->url = str_replace(['{instance_host}', '%7Binstance_host%7D'], strtolower($instanceHost), $request->url);

        $request->withHeader('Authorization', 'Bearer '.($credentials['accessToken'] ?? ''));
    }
}
