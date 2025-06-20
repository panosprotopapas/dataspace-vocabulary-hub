<?php

namespace SemanticTreehouse\FIT\Wizard;

use SemanticTreehouse\Utils\MyDataTransferObject;
use Spatie\DataTransferObject\Attributes\MapFrom;
use Spatie\DataTransferObject\Attributes\MapTo;

class ClassDTO extends MyDataTransferObject
{
    #[MapFrom('uri'), MapTo('uri')]
    public string $classUri;

    #[MapFrom('label'), MapTo('label')]
    public ?string $label = null;

    /** @var string[] */
    #[MapFrom('type'), MapTo('type')]
    public array $type = [];

    #[MapFrom('deprecated'), MapTo('deprecated')]
    public bool|null $deprecated = null;

    /** @var \SemanticTreehouse\FIT\Wizard\ClassDTO[] */
    #[MapFrom('subClassOf'), MapTo('subClassOf')]
    public array $subClassOf = [];

    /** @var \SemanticTreehouse\FIT\Wizard\PropertyDTO[] */
    #[MapFrom('properties-out'), MapTo('properties-out')]
    public array $outgoingProperties = [];

    /** @var \SemanticTreehouse\FIT\Wizard\PropertyDTO[] */
    #[MapFrom('properties-in'), MapTo('properties-in')]
    public array $incomingProperties = [];

    /** @var string[] */
    #[MapFrom('comments'), MapTo('comments')]
    public array $comments = [];

    public static function fromUnknown(string $comment): self
    {
        return new self([
            'uri'               => 'urn:missing-id',
            'label'             => null,
            'type'              => [],
            'deprecated'        => null,
            'properties-out'    => [],
            'properties-in'     => [],
            'subClassOf'        => [],
            'comments'          => [$comment]
        ]);
    }
}
