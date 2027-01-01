<?php

declare(strict_types=1);

namespace ParticleAcademy\Salesforce\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Salesforce\Actions\Composite;
use ParticleAcademy\Salesforce\Salesforce;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/composite.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/composite.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- salesforce
 */
/**
 * Salesforce composite request, run on a fancy-flow-php host.
 *
 * The PHP twin of `salesforceCompositeExecutor` in
 * @particle-academy/salesforce-js: the same request, built from the node's
 * config by the same `Actions\Composite` a host would call directly, and the
 * same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Salesforce. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/salesforce_composite',
    aliases: [
        'salesforce_composite',
    ],
    category: 'io',
    label: 'Salesforce composite request',
    description: 'Run up to 25 REST subrequests in one call, where later ones can use earlier results (@{refId.id}), optionally all-or-nothing.',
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
            'path' => 'data.compositeResponse',
            'type' => 'array',
            'description' => 'One result per subrequest: body, httpHeaders, httpStatusCode and referenceId.',
        ],
    ],
)]
final class CompositeExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Salesforce::descriptor(),
            Composite::OPERATION,
            $config,
            [
                'method' => Composite::METHOD,
                'path' => Composite::PATH,
                'json' => Composite::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'salesforce composite'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
