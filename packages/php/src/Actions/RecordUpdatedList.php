<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Actions;

use ParticleAcademy\Salesforce\Salesforce;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-updated-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-updated-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * List the ids of records of one object updated in a time window (up to 30
 * days back).
 *
 * GET /services/data/v68.0/sobjects/{sobject}/updated/ —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_getupdated.htm
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Salesforce or calls the faker.
 */
final class RecordUpdatedList
{
    public const OPERATION = 'record_updated_list';
    public const METHOD = 'GET';
    public const PATH = '/services/data/v68.0/sobjects/{sobject}/updated/';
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
        if (($config['sobject'] ?? null) === null || ($config['sobject'] ?? null) === '') {
            throw new ConnectorConfigException('record_updated_list: "sobject" is required (Object).');
        }

        if (($config['start'] ?? null) === null || ($config['start'] ?? null) === '') {
            throw new ConnectorConfigException('record_updated_list: "start" is required (Start).');
        }

        if (($config['end'] ?? null) === null || ($config['end'] ?? null) === '') {
            throw new ConnectorConfigException('record_updated_list: "end" is required (End).');
        }

        $body = [];

        $value = $config['start'] ?? null;
        $body['start'] = (string) $value;

        $value = $config['end'] ?? null;
        $body['end'] = (string) $value;

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }

    /**
     * The request path, with each config value URL-ENCODED into it.
     *
     * `PATH` above is the TEMPLATE, which is what the descriptor advertises;
     * this is what a caller sends. A value interpolated raw changes which URL
     * is called — a range like `Sheet1!A:B` or a sheet named `Q1/Q2` — and the
     * provider answers 404 about the document rather than about the encoding.
     *
     * @param array<string,mixed> $config
     */
    public static function path(array $config): string
    {
        return '/services/data/v68.0/sobjects/'.rawurlencode((string) ($config['sobject'] ?? '')).'/updated/';
    }
}
