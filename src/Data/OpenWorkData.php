<?php

declare(strict_types=1);

namespace Yuan\AdminCore\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * The optional `open_work` shared prop: what waits for the signed-in user,
 * shown by the header bell. The core never shares it; a project does, from its
 * own HandleInertiaRequests. Without it there is no bell.
 */
#[TypeScript]
final class OpenWorkData extends Data
{
    /**
     * @param  list<OpenWorkItemData>  $items
     */
    public function __construct(
        public array $items,
    ) {}
}
