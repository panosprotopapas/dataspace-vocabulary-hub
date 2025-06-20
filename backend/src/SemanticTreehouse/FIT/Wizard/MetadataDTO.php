<?php

namespace SemanticTreehouse\FIT\Wizard;

use SemanticTreehouse\Utils\MyDataTransferObject;
use Spatie\DataTransferObject\Attributes\MapFrom;
use Spatie\DataTransferObject\Attributes\MapTo;

class MetadataDTO extends MyDataTransferObject
{
    #[MapFrom('key'), MapTo('key')]
    public string $key;

    #[MapFrom('value'), MapTo('value')]
    public ?string $value;
}
