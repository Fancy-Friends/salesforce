<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Actions;

use ParticleAcademy\Salesforce\Salesforce;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recent-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recent-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * List the records the connected user most recently viewed or referenced.
 *
 * GET /services/data/v68.0/recent —
 * https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_recent_items.htm
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Salesforce or calls the faker.
 */
final class RecentList
{
    public const OPERATION = 'recent_list';
    public const METHOD = 'GET';
    public const PATH = '/services/data/v68.0/recent';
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
        $limit = $config['limit'] ?? null;
        if (($limit !== null && $limit !== '') && ! (is_numeric($limit) && (float) $limit === floor((float) $limit) && (float) $limit >= 1 && (float) $limit <= 200)) {
            throw new ConnectorConfigException(
                'recent_list: "limit" must be a integer, got '.json_encode($limit).'.'
            );
        }

        $body = [];

        $value = $config['limit'] ?? null;
        if ($value !== null && $value !== '') {
            $body['limit'] = (int) $value;
        }

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }
}
