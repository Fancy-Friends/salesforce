<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Actions;

use ParticleAcademy\Salesforce\Salesforce;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-upsert.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-upsert.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Create or update one record by an external id field: updated when a record
 * has that value, created when none does.
 *
 * PATCH /services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}
 * —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_upsert.htm
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Salesforce or calls the faker.
 */
final class RecordUpsert
{
    public const OPERATION = 'record_upsert';
    public const METHOD = 'PATCH';
    public const PATH = '/services/data/v68.0/sobjects/{sobject}/{externalIdField}/{externalId}';
    public const SIDE_EFFECTS = 'idempotent';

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
        if (($config['sobject'] ?? null) === null || ($config['sobject'] ?? null) === '') {
            throw new ConnectorConfigException('record_upsert: "sobject" is required (Object).');
        }

        if (($config['externalIdField'] ?? null) === null || ($config['externalIdField'] ?? null) === '') {
            throw new ConnectorConfigException('record_upsert: "externalIdField" is required (External id field).');
        }

        if (($config['externalId'] ?? null) === null || ($config['externalId'] ?? null) === '') {
            throw new ConnectorConfigException('record_upsert: "externalId" is required (External id).');
        }

        $fields = $config['fields'] ?? null;
        if ($fields === null || $fields === '') {
            throw new ConnectorConfigException('record_upsert: "fields" is required (Fields).');
        }
        if (is_string($fields) && $fields !== '') {
            try {
                json_decode($fields, false, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                throw new ConnectorConfigException(
                    'record_upsert: "fields" must be JSON: '.$e->getMessage(),
                );
            }
        }
        if ($fields !== null && $fields !== '') {
            $fieldsDecoded = is_string($fields) ? json_decode($fields, false, 512, JSON_THROW_ON_ERROR) : $fields;
            if (! ($fieldsDecoded instanceof \stdClass) && ! (is_array($fieldsDecoded) && $fieldsDecoded !== [] && ! array_is_list($fieldsDecoded))) {
                throw new ConnectorConfigException('record_upsert: "fields" must be a JSON object — its keys become the request body.');
            }
        }

        $body = [];

        $value = $config['fields'] ?? null;
        if ($value !== null && $value !== '') {
            $record = is_string($value) ? json_decode($value, false, 512, JSON_THROW_ON_ERROR) : $value;
            foreach ((array) $record as $name => $item) {
                $body[$name] = $item;
            }
        }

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
        return '/services/data/v68.0/sobjects/'.rawurlencode((string) ($config['sobject'] ?? '')).'/'.rawurlencode((string) ($config['externalIdField'] ?? '')).'/'.rawurlencode((string) ($config['externalId'] ?? ''));
    }
}
