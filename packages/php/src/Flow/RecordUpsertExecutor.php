<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Salesforce\Actions\RecordUpsert;
use ParticleAcademy\Salesforce\Salesforce;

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
 * Upsert Salesforce record, run on a fancy-flow-php host.
 *
 * The PHP twin of `salesforceRecordUpsertExecutor` in
 * @particle-academy/salesforce-js: the same request, built from the node's
 * config by the same `Actions\RecordUpsert` a host would call directly, and
 * the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Salesforce. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/salesforce_record_upsert',
    aliases: [
        'salesforce_record_upsert',
    ],
    category: 'io',
    label: 'Upsert Salesforce record',
    description: 'Create or update one record by an external id field: updated when a record has that value, created when none does.',
    inputs: [
        [
            'id' => 'in',
        ],
    ],
    outputs: [
        [
            'id' => 'out',
        ],
    ],
    sideEffects: 'idempotent',
    outputShape: [
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
        [
            'path' => 'data.id',
            'type' => 'string',
            'description' => 'The record\'s id.',
        ],
        [
            'path' => 'data.created',
            'type' => 'boolean',
            'description' => 'TRUE when a record was created, FALSE when one was updated.',
        ],
        [
            'path' => 'data.success',
            'type' => 'boolean',
            'description' => 'TRUE when the write succeeded.',
        ],
    ],
)]
final class RecordUpsertExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Salesforce::descriptor(),
            RecordUpsert::OPERATION,
            $config,
            [
                'method' => RecordUpsert::METHOD,
                'path' => RecordUpsert::path($config),
                'json' => RecordUpsert::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'salesforce record_upsert'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
