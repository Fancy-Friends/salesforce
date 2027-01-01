<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Salesforce\Actions\Query;
use ParticleAcademy\Salesforce\Salesforce;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/query.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/query.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Query Salesforce (SOQL), run on a fancy-flow-php host.
 *
 * The PHP twin of `salesforceQueryExecutor` in
 * @particle-academy/salesforce-js: the same request, built from the node's
 * config by the same `Actions\Query` a host would call directly, and the same
 * value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Salesforce. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/salesforce_query',
    aliases: [
        'salesforce_query',
    ],
    category: 'io',
    label: 'Query Salesforce (SOQL)',
    description: 'Run a SOQL query and return the first page of matching records.',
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
            'path' => 'data.totalSize',
            'type' => 'number',
            'description' => 'How many records match in total, across every page.',
        ],
        [
            'path' => 'data.done',
            'type' => 'boolean',
            'description' => 'TRUE when this page is the last. When FALSE, pass data.nextRecordsUrl to query_more.',
        ],
        [
            'path' => 'data.records',
            'type' => 'array',
            'description' => 'The matching records, each with an `attributes` object (type and url) beside the selected fields.',
        ],
        [
            'path' => 'data.nextRecordsUrl',
            'type' => 'string',
            'description' => 'Present only when done is FALSE: the cursor for query_more.',
        ],
    ],
)]
final class QueryExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Salesforce::descriptor(),
            Query::OPERATION,
            $config,
            [
                'method' => Query::METHOD,
                'path' => Query::PATH,
                'query' => Query::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'salesforce query'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
