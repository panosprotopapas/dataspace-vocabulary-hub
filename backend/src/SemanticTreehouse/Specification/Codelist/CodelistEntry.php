<?php

namespace SemanticTreehouse\Specification\Codelist;

class CodelistEntry
{
    public function __construct(
        public string $id,
        public ?string $code = null,
        public ?string $description = null,
        public ?string $dateAdded = null,
        public ?string $dateRemoved = null,
        public ?string $status = null,
        public array $notes = [],
    ) {
    }
}
