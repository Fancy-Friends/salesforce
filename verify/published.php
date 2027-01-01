<?php

declare(strict_types=1);

/*
 * Salesforce — the published Composer package.
 *
 * GENERATED — do not edit. Fix weaver's template/ and regenerate.
 *
 * This runs against the PUBLISHED package, installed by name from the
 * registry into a project that has never seen this repo. Every other test
 * here imports from ../src and therefore cannot see the packaging.
 */

$autoload = getcwd().'/vendor/autoload.php';

if (! is_file($autoload)) {
    fwrite(STDERR, 'No vendor/autoload.php in '.getcwd().PHP_EOL);
    fwrite(STDERR, 'Run this from a project that has composer-required the published package:'.PHP_EOL);
    fwrite(STDERR, '    composer require particle-academy/salesforce-php'.PHP_EOL);
    exit(2);
}

require $autoload;

use ParticleAcademy\Connectors\FakeValues;
use ParticleAcademy\Salesforce\SalesforceFaker;

$goldens = [
    [
        'operation' => 'composite',
        'config' => [],
        'expected' => [
            'compositeResponse' => [
                [
                    'body' => [
                        'id' => '2f52acd423ca27b080',
                        'success' => true,
                        'errors' => [],
                    ],
                    'httpHeaders' => [],
                    'httpStatusCode' => 201,
                    'referenceId' => 'acct',
                ],
            ],
        ],
    ],
    [
        'operation' => 'limits_get',
        'config' => [],
        'expected' => [
            'DailyApiRequests' => [
                'Max' => 15000,
                'Remaining' => 14998,
            ],
        ],
    ],
    [
        'operation' => 'query_all',
        'config' => [],
        'expected' => [
            'totalSize' => 1,
            'done' => true,
            'records' => [
                [
                    'attributes' => [
                        'type' => 'Account',
                        'url' => '8a97c11c243b70860f',
                    ],
                    'Id' => 'ed7069fce9bca2bbc0',
                    'Name' => 'Acme',
                ],
            ],
        ],
    ],
    [
        'operation' => 'query_more',
        'config' => [],
        'expected' => [
            'totalSize' => 1,
            'done' => true,
            'records' => [
                [
                    'attributes' => [
                        'type' => 'Account',
                        'url' => 'cf7e29d042c1b2b2e6',
                    ],
                    'Id' => '56531fab816aca78dc',
                    'Name' => 'Acme',
                ],
            ],
        ],
    ],
    [
        'operation' => 'query',
        'config' => [],
        'expected' => [
            'totalSize' => 1,
            'done' => true,
            'records' => [
                [
                    'attributes' => [
                        'type' => 'Account',
                        'url' => '5031071d6a8171f4d3',
                    ],
                    'Id' => 'f30be2ca650e490329',
                    'Name' => 'Acme',
                ],
            ],
        ],
    ],
    [
        'operation' => 'recent_list',
        'config' => [],
        'expected' => [
            [
                'attributes' => [
                    'type' => 'Account',
                    'url' => 'c62715cdb74a57c24b',
                ],
                'Id' => 'd260e40012f0ed70e4',
                'Name' => 'Acme',
            ],
        ],
    ],
    [
        'operation' => 'record_create',
        'config' => [],
        'expected' => [
            'id' => 'b8e2f6d321245c2ffe',
            'success' => true,
            'errors' => [],
        ],
    ],
    [
        'operation' => 'record_delete',
        'config' => [],
        'expected' => [],
    ],
    [
        'operation' => 'record_deleted_list',
        'config' => [],
        'expected' => [
            'deletedRecords' => [
                [
                    'id' => '6edb7e3022b2a97e84',
                    'deletedDate' => '2027-01-01T00:00:00.000+0000',
                ],
            ],
            'earliestDateAvailable' => '2026-12-17T00:00:00.000+0000',
            'latestDateCovered' => '2027-01-01T00:00:00.000+0000',
        ],
    ],
    [
        'operation' => 'record_get',
        'config' => [],
        'expected' => [
            'attributes' => [
                'type' => 'Account',
                'url' => 'caa895eadaa285e0c9',
            ],
            'Id' => 'eab1a447191c403bb2',
            'Name' => 'Acme',
        ],
    ],
    [
        'operation' => 'record_update',
        'config' => [],
        'expected' => [],
    ],
    [
        'operation' => 'record_updated_list',
        'config' => [],
        'expected' => [
            'ids' => [
                '21846f8922d62fd302',
            ],
            'latestDateCovered' => '2027-01-01T00:00:00.000+0000',
        ],
    ],
    [
        'operation' => 'record_upsert',
        'config' => [],
        'expected' => [
            'id' => '420559fece674103ee',
            'success' => true,
            'errors' => [],
            'created' => true,
        ],
    ],
    [
        'operation' => 'search',
        'config' => [],
        'expected' => [
            'searchRecords' => [
                [
                    'attributes' => [
                        'type' => 'Account',
                        'url' => 'f97d1f140969f93bff',
                    ],
                    'Id' => '7ab50928a99cf8e0e6',
                    'Name' => 'Acme',
                ],
            ],
        ],
    ],
    [
        'operation' => 'sobject_describe',
        'config' => [],
        'expected' => [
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
        ],
    ],
    [
        'operation' => 'sobject_list',
        'config' => [],
        'expected' => [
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
        ],
    ],
];

foreach ($goldens as $golden) {
    $operation = $golden['operation'];
    $config = $golden['config'];

    $fake = new FakeValues(FakeValues::seedForCall('salesforce', $operation, $config));
    $faked = SalesforceFaker::respond($operation, ['config' => $config, 'fake' => $fake]);

    if ($faked !== $golden['expected']) {
        fwrite(STDERR, "the PUBLISHED package produced different bytes for {$operation}\n");
        fwrite(STDERR, '  got:      '.json_encode($faked)."\n");
        fwrite(STDERR, '  expected: '.json_encode($golden['expected'])."\n");
        exit(1);
    }

    echo "  ok   {$operation}\n";
}

echo "\n  ".count($goldens)." operations verified against the published package.\n";
