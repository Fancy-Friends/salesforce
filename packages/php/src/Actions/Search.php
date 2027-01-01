<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Actions;

use ParticleAcademy\Salesforce\Salesforce;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/search.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/search.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Run a SOSL search across objects and return the matching records.
 *
 * GET /services/data/v68.0/search —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search.htm
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Salesforce or calls the faker.
 */
final class Search
{
    public const OPERATION = 'search';
    public const METHOD = 'GET';
    public const PATH = '/services/data/v68.0/search';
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
        if (($config['q'] ?? null) === null || ($config['q'] ?? null) === '') {
            throw new ConnectorConfigException('search: "q" is required (SOSL search).');
        }

        $body = [];

        $value = $config['q'] ?? null;
        $body['q'] = (string) $value;

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }
}
