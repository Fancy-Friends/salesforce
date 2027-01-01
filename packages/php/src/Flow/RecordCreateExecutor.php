<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Salesforce\Actions\RecordCreate;
use ParticleAcademy\Salesforce\Salesforce;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/record-create.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/record-create.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Create Salesforce record, run on a fancy-flow-php host.
 *
 * The PHP twin of `salesforceRecordCreateExecutor` in
 * @particle-academy/salesforce-js: the same request, built from the node's
 * config by the same `Actions\RecordCreate` a host would call directly, and
 * the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Salesforce. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/salesforce_record_create',
    aliases: [
        'salesforce_record_create',
    ],
    category: 'io',
    label: 'Create Salesforce record',
    description: 'Create a record of any object -- Account, Contact, Lead, Opportunity, Case or a custom object -- with typed field values.',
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
    sideEffects: 'unsafe-to-replay',
    outputShape: [
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
        [
            'path' => 'data.id',
            'type' => 'string',
            'description' => 'The new record\'s 18-character id.',
        ],
        [
            'path' => 'data.success',
            'type' => 'boolean',
            'description' => 'TRUE when the record was created.',
        ],
        [
            'path' => 'data.errors',
            'type' => 'array',
            'description' => 'Empty on success.',
        ],
    ],
)]
final class RecordCreateExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Salesforce::descriptor(),
            RecordCreate::OPERATION,
            $config,
            [
                'method' => RecordCreate::METHOD,
                'path' => RecordCreate::path($config),
                'json' => RecordCreate::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'salesforce record_create'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
