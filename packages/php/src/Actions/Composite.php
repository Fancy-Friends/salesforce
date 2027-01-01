<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Actions;

use ParticleAcademy\Salesforce\Salesforce;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/composite.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/composite.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Run up to 25 REST subrequests in one call, where later ones can use earlier
 * results (@{refId.id}), optionally all-or-nothing.
 *
 * POST /services/data/v68.0/composite —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Salesforce or calls the faker.
 */
final class Composite
{
    public const OPERATION = 'composite';
    public const METHOD = 'POST';
    public const PATH = '/services/data/v68.0/composite';
    public const SIDE_EFFECTS = 'unsafe-to-replay';

    /**
     * Build the JSON body for one call.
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
        $compositeRequest = $config['compositeRequest'] ?? null;
        if ($compositeRequest === null || $compositeRequest === '') {
            throw new ConnectorConfigException('composite: "compositeRequest" is required (Subrequests).');
        }
        if (is_string($compositeRequest) && $compositeRequest !== '') {
            try {
                json_decode($compositeRequest, false, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                throw new ConnectorConfigException(
                    'composite: "compositeRequest" must be JSON: '.$e->getMessage(),
                );
            }
        }

        $body = [];

        $value = $config['compositeRequest'] ?? null;
        if ($value !== null && $value !== '') {
            $body['compositeRequest'] = is_string($value) ? json_decode($value, false, 512, JSON_THROW_ON_ERROR) : $value;
        }

        $value = $config['allOrNone'] ?? null;
        if ($value !== null && $value !== '') {
            $body['allOrNone'] = (bool) $value;
        }

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }
}
