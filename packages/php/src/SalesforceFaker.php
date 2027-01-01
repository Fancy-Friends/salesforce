<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce;

use ParticleAcademy\Connectors\FakeRequest;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/fixtures/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/fixtures/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * The Salesforce faker — the PHP twin of the js package's `src/faker.ts`.
 *
 * Bit-for-bit identical: the same FNV-1a seed and the same xorshift32
 * sequence, so a golden fixture asserts the exact faked payload and BOTH
 * runtimes have to produce it. That turns the faker into a parity test rather
 * than a convenience.
 */
final class SalesforceFaker
{
    /** @param array<string,mixed> $request */
    public static function respond(string $operation, array $request): mixed
    {
        /** @var array<string,mixed> $config */
        $config = $request['config'] ?? [];
        /** @var FakeValuesLike $fake */
        $fake = $request['fake'];

        return match ($operation) {
            'composite' => self::Composite($config, $fake),
            'limits_get' => self::LimitsGet($config, $fake),
            'query_all' => self::QueryAll($config, $fake),
            'query_more' => self::QueryMore($config, $fake),
            'query' => self::Query($config, $fake),
            'recent_list' => self::RecentList($config, $fake),
            'record_create' => self::RecordCreate($config, $fake),
            'record_delete' => self::RecordDelete($config, $fake),
            'record_deleted_list' => self::RecordDeletedList($config, $fake),
            'record_get' => self::RecordGet($config, $fake),
            'record_update' => self::RecordUpdate($config, $fake),
            'record_updated_list' => self::RecordUpdatedList($config, $fake),
            'record_upsert' => self::RecordUpsert($config, $fake),
            'search' => self::Search($config, $fake),
            'sobject_describe' => self::SobjectDescribe($config, $fake),
            'sobject_list' => self::SobjectList($config, $fake),
            default => throw new \InvalidArgumentException(
                // A faker asked for an operation it has no shape for must SAY so.
                // Making something up would produce a green run whose output
                // silently has none of the fields the author is about to reference.
                'salesforce: no fake response is defined for "'.$operation.'". '
                    .'Add a fixture under provider/fixtures/ and regenerate — a connector without a faker '
                    .'cannot be developed against, tested, or demonstrated.'
            ),
        };
    }

    /** @param array<string,mixed> $config */
    private static function Composite(array $config, mixed $fake): array|\stdClass
    {
        return [
        'compositeResponse' => [
            [
                'body' => [
                    'id' => $fake->hex(18),
                    'success' => true,
                    'errors' => [],
                ],
                'httpHeaders' => new \stdClass(),
                'httpStatusCode' => 201,
                'referenceId' => 'acct',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function LimitsGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'DailyApiRequests' => [
            'Max' => 15000,
            'Remaining' => 14998,
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function QueryAll(array $config, mixed $fake): array|\stdClass
    {
        $boundRecordId = $fake->hex(18);

        return [
        'totalSize' => 1,
        'done' => true,
        'records' => [
            [
                'attributes' => [
                    'type' => 'Account',
                    'url' => $fake->hex(18),
                ],
                'Id' => $boundRecordId,
                'Name' => 'Acme',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function QueryMore(array $config, mixed $fake): array|\stdClass
    {
        $boundRecordId = $fake->hex(18);

        return [
        'totalSize' => 1,
        'done' => true,
        'records' => [
            [
                'attributes' => [
                    'type' => 'Account',
                    'url' => $fake->hex(18),
                ],
                'Id' => $boundRecordId,
                'Name' => 'Acme',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function Query(array $config, mixed $fake): array|\stdClass
    {
        $boundRecordId = $fake->hex(18);

        return [
        'totalSize' => 1,
        'done' => true,
        'records' => [
            [
                'attributes' => [
                    'type' => 'Account',
                    'url' => $fake->hex(18),
                ],
                'Id' => $boundRecordId,
                'Name' => 'Acme',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecentList(array $config, mixed $fake): array|\stdClass
    {
        $boundRecordId = $fake->hex(18);

        return [
        [
            'attributes' => [
                'type' => 'Account',
                'url' => $fake->hex(18),
            ],
            'Id' => $boundRecordId,
            'Name' => 'Acme',
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordCreate(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => $fake->hex(18),
        'success' => true,
        'errors' => [],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordDelete(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function RecordDeletedList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'deletedRecords' => [
            [
                'id' => $fake->hex(18),
                'deletedDate' => '2027-01-01T00:00:00.000+0000',
            ],
        ],
        'earliestDateAvailable' => '2026-12-17T00:00:00.000+0000',
        'latestDateCovered' => '2027-01-01T00:00:00.000+0000',
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordGet(array $config, mixed $fake): array|\stdClass
    {
        $boundRecordId = $fake->hex(18);

        return [
        'attributes' => [
            'type' => 'Account',
            'url' => $fake->hex(18),
        ],
        'Id' => $boundRecordId,
        'Name' => 'Acme',
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordUpdate(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function RecordUpdatedList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'ids' => [
            $fake->hex(18),
        ],
        'latestDateCovered' => '2027-01-01T00:00:00.000+0000',
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordUpsert(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => $fake->hex(18),
        'success' => true,
        'errors' => [],
        'created' => true,
    ];
    }

    /** @param array<string,mixed> $config */
    private static function Search(array $config, mixed $fake): array|\stdClass
    {
        $boundRecordId = $fake->hex(18);

        return [
        'searchRecords' => [
            [
                'attributes' => [
                    'type' => 'Account',
                    'url' => $fake->hex(18),
                ],
                'Id' => $boundRecordId,
                'Name' => 'Acme',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function SobjectDescribe(array $config, mixed $fake): array|\stdClass
    {
        return [
        'name' => 'Account',
        'label' => 'Account',
        'fields' => [
            [
                'name' => 'Name',
                'label' => 'Account Name',
                'type' => 'string',
                'nillable' => false,
                'createable' => true,
                'updateable' => true,
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function SobjectList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'encoding' => 'UTF-8',
        'maxBatchSize' => 200,
        'sobjects' => [
            [
                'name' => 'Account',
                'label' => 'Account',
                'custom' => false,
                'createable' => true,
                'updateable' => true,
                'queryable' => true,
            ],
        ],
    ];
    }
}
