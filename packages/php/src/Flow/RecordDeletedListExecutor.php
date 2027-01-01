<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Salesforce\Actions\RecordDeletedList;
use ParticleAcademy\Salesforce\Salesforce;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-deleted-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-deleted-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * List deleted Salesforce records, run on a fancy-flow-php host.
 *
 * The PHP twin of `salesforceRecordDeletedListExecutor` in
 * @particle-academy/salesforce-js: the same request, built from the node's
 * config by the same `Actions\RecordDeletedList` a host would call directly,
 * and the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Salesforce. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/salesforce_record_deleted_list',
    aliases: [
        'salesforce_record_deleted_list',
    ],
    category: 'io',
    label: 'List deleted Salesforce records',
    description: 'List records of one object deleted in a time window (up to 15 days back).',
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
    sideEffects: 'none',
    outputShape: [
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
        [
            'path' => 'data.deletedRecords',
            'type' => 'array',
            'description' => 'Each deleted record\'s id and deletedDate.',
        ],
        [
            'path' => 'data.latestDateCovered',
            'type' => 'string',
            'description' => 'The last time the answer covers. Start the next window here.',
        ],
    ],
)]
final class RecordDeletedListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Salesforce::descriptor(),
            RecordDeletedList::OPERATION,
            $config,
            [
                'method' => RecordDeletedList::METHOD,
                'path' => RecordDeletedList::path($config),
                'query' => RecordDeletedList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'salesforce record_deleted_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
