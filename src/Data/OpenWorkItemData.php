<?php

declare(strict_types=1);

namespace Yuan\AdminCore\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * One row of the header bell: `label` is the whole sentence ("2 invoice
 * menunggu persetujuan"), `detail` the text on the right ("tertua 3 jam"),
 * `count` what the row adds to the number on the bell.
 */
#[TypeScript]
final class OpenWorkItemData extends Data
{
    public function __construct(
        public string $label,
        public int $count,
        public string $url,
        public ?string $detail = null,
    ) {}
}
