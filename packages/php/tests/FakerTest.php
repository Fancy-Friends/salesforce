<?php

declare(strict_types=1);

use ParticleAcademy\Salesforce\SalesforceFaker;
use ParticleAcademy\Connectors\FakeValues;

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
 * The golden fixtures — the SAME values the TypeScript and Python packages
 * assert.
 *
 * Bit-for-bit identical is the claim, and this is what checks it.
 * Cross-runtime drift does not fail loudly on its own: it completes, down one
 * path, with no error.
 */

it('composite fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'composite', $config));

    $faked = SalesforceFaker::respond('composite', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('limits_get fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'limits_get', $config));

    $faked = SalesforceFaker::respond('limits_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'DailyApiRequests' => [
            'Max' => 15000,
            'Remaining' => 14998,
        ],
    ]);
});

it('query_all fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'query_all', $config));

    $faked = SalesforceFaker::respond('query_all', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('query_more fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'query_more', $config));

    $faked = SalesforceFaker::respond('query_more', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('query fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'query', $config));

    $faked = SalesforceFaker::respond('query', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('recent_list fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'recent_list', $config));

    $faked = SalesforceFaker::respond('recent_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        [
            'attributes' => [
                'type' => 'Account',
                'url' => 'c62715cdb74a57c24b',
            ],
            'Id' => 'd260e40012f0ed70e4',
            'Name' => 'Acme',
        ],
    ]);
});

it('record_create fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_create', $config));

    $faked = SalesforceFaker::respond('record_create', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'b8e2f6d321245c2ffe',
        'success' => true,
        'errors' => [],
    ]);
});

it('record_delete fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_delete', $config));

    $faked = SalesforceFaker::respond('record_delete', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([]);
});

it('record_deleted_list fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_deleted_list', $config));

    $faked = SalesforceFaker::respond('record_deleted_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'deletedRecords' => [
            [
                'id' => '6edb7e3022b2a97e84',
                'deletedDate' => '2027-01-01T00:00:00.000+0000',
            ],
        ],
        'earliestDateAvailable' => '2026-12-17T00:00:00.000+0000',
        'latestDateCovered' => '2027-01-01T00:00:00.000+0000',
    ]);
});

it('record_get fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_get', $config));

    $faked = SalesforceFaker::respond('record_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'attributes' => [
            'type' => 'Account',
            'url' => 'caa895eadaa285e0c9',
        ],
        'Id' => 'eab1a447191c403bb2',
        'Name' => 'Acme',
    ]);
});

it('record_update fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_update', $config));

    $faked = SalesforceFaker::respond('record_update', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([]);
});

it('record_updated_list fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_updated_list', $config));

    $faked = SalesforceFaker::respond('record_updated_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'ids' => [
            '21846f8922d62fd302',
        ],
        'latestDateCovered' => '2027-01-01T00:00:00.000+0000',
    ]);
});

it('record_upsert fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'record_upsert', $config));

    $faked = SalesforceFaker::respond('record_upsert', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => '420559fece674103ee',
        'success' => true,
        'errors' => [],
        'created' => true,
    ]);
});

it('search fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'search', $config));

    $faked = SalesforceFaker::respond('search', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('sobject_describe fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'sobject_describe', $config));

    $faked = SalesforceFaker::respond('sobject_describe', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('sobject_list fakes the shape Salesforce publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'sobject_list', $config));

    $faked = SalesforceFaker::respond('sobject_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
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
    ]);
});

it('throws for an operation with no fixture rather than inventing a shape', function () {
    $fake = new FakeValues(FakeValues::seedForCall('salesforce', 'no_such_operation', []));

    expect(fn () => SalesforceFaker::respond('no_such_operation', ['config' => [], 'fake' => $fake]))
        ->toThrow(InvalidArgumentException::class);
});
