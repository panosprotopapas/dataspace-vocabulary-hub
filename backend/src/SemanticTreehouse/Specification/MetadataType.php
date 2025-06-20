<?php

namespace SemanticTreehouse\Specification;

class MetadataType
{
    public string $key;
    public string $label;
    public ?string $type = null;
    public ?string $description = null;

    public function __construct(string $key, string $label, ?string $type = null, ?string $description = null)
    {
        $this->key = $key;
        $this->label = $label;
        $this->type = $type;
        $this->description = $description;
    }
}
