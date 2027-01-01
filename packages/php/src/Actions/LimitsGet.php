<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Actions;

use ParticleAcademy\Salesforce\Salesforce;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/limits-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/limits-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Read the org's limits and what remains of each, such as the daily API
 * request allowance.
 *
 * GET /services/data/v68.0/limits —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Salesforce or calls the faker.
 */
final class LimitsGet
{
    public const OPERATION = 'limits_get';
    public const METHOD = 'GET';
    public const PATH = '/services/data/v68.0/limits';
    public const SIDE_EFFECTS = 'none';

    /**
     * Build the form body for one call.
     *
     * Validation fails loudly and specifically here, rather than three frames
     * later as an "invalid request" from Salesforce.
     *
     * @param array<string,mixed> $config
     * An EMPTY body is `{}`, not `[]` — and PHP cannot tell those apart, because
     * both are `array()` and `json_encode` picks the list. So an empty one is
     * returned as an object. TypeScript and Python have no such ambiguity, which
     * is why this is a difference only the byte-parity suite can see.
     *
     * @return array<string,mixed>|\stdClass
     */
    public static function body(array $config): array|\stdClass
    {
        $body = [];

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }
}
