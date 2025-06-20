<?php

namespace SemanticTreehouse\FIT\Wizard;

use SemanticTreehouse\Utils\MyDataTransferObject;
use Spatie\DataTransferObject\Attributes\CastWith;
use Spatie\DataTransferObject\Attributes\MapFrom;
use Spatie\DataTransferObject\Attributes\MapTo;
use Spatie\DataTransferObject\Casters\ArrayCaster;

class PropertyDTO extends MyDataTransferObject
{
    #[MapFrom('targetClass'), MapTo('targetClass')]
    public ?string $targetClass;

    #[MapFrom('targetSubClasses'), MapTo('targetSubClasses')]
    public array $targetSubClasses = [];

    #[MapFrom('baseDatatypeUri'), MapTo('baseDatatypeUri')]
    public ?string $baseDatatypeUri;

    #[MapFrom('jsonPointer'), MapTo('jsonPointer')]
    public ?string $jsonPointer;

    #[MapFrom('min'), MapTo('min')]
    public int $min = 0;

    #[MapFrom('max'), MapTo('max')]
    public int|string $max = 'n';

    #[MapFrom('prio'), MapTo('prio')]
    public ?int $prio;

    #[MapFrom('propertyType'), MapTo('propertyType')]
    public ?string $propertyType;

    #[MapFrom('visible'), MapTo('visible')]
    public bool $visible = true;

    #[MapFrom('deprecated'), MapTo('deprecated')]
    public bool|null $deprecated = null;

    // public string $ns;

    #[MapFrom('property.uri'), MapTo('property.uri')]
    public ?string $propertyUri;

    #[MapFrom('property.name'), MapTo('property.name')]
    public string $name;

    #[MapFrom('property.label'), MapTo('property.label')]
    public string $label;

    #[MapFrom('property.definition'), MapTo('property.definition')]
    public ?string $definition;

    #[MapFrom('property.isAttribute'), MapTo('property.isAttribute')]
    public bool $isAttribute = false;

    #[MapFrom('property.businessRules'), MapTo('property.businessRules')]
    public array $businessRules = [];

    #[MapFrom('property.restrictions'), MapTo('property.restrictions')]
    public array $restrictions = [];

    #[MapFrom('property.codelists'), MapTo('property.codelists')]
    public array $codelists = [];

    #[MapFrom('property.allowedValues'), MapTo('property.allowedValues')]
    public array $allowedValues = [];

    #[MapFrom('property.fixedValue'), MapTo('property.fixedValue')]
    public ?string $fixedValue;

    #[MapFrom('property.exampleValues'), MapTo('property.exampleValues')]
    public array $exampleValues = [];

    #[MapFrom('property.minInclusive'), MapTo('property.minInclusive')]
    public ?float $minInclusive;

    #[MapFrom('property.maxInclusive'), MapTo('property.maxInclusive')]
    public ?float $maxInclusive;

    #[MapFrom('property.minExclusive'), MapTo('property.minExclusive')]
    public ?float $minExclusive;

    #[MapFrom('property.maxExclusive'), MapTo('property.maxExclusive')]
    public ?float $maxExclusive;

    #[MapFrom('property.floatDigits'), MapTo('property.floatDigits')]
    public ?int $floatDigits;

    #[MapFrom('property.totalDigits'), MapTo('property.totalDigits')]
    public ?int $totalDigits;

    #[MapFrom('property.minLength'), MapTo('property.minLength')]
    public ?int $minLength;

    #[MapFrom('property.maxLength'), MapTo('property.maxLength')]
    public ?int $maxLength;

    #[MapFrom('property.length'), MapTo('property.length')]
    public ?int $length;

    #[MapFrom('property.textPattern'), MapTo('property.textPattern')]
    public ?string $textPattern;

    #[MapFrom('property.notes'), MapTo('property.notes')]
    public array $notes = [];

    #[MapFrom('property.gdprFlag'), MapTo('property.gdprFlag')]
    public bool $gdprFlag = false;

    #[MapFrom('property.gdprNote'), MapTo('property.gdprNote')]
    public ?string $gdprNote;

    /** @var \SemanticTreehouse\FIT\Wizard\MetadataDTO[] */
    #[CastWith(ArrayCaster::class, itemType: MetadataDTO::class)]
    #[MapFrom('property.metadata'), MapTo('property.metadata')]
    public array $metadata = [];

    /**
     * Left hand side contains labels as used in 'UpdateTree' ampersand interface definition.
     */
    public function toUpdateTreeIfcData(): array
    {
        return [
            // Mapping IFC data => DTO
            "classUri"     => $this->targetClass,
            "baseDatatypeUri" => $this->baseDatatypeUri,
            'jsonPointer'  => $this->jsonPointer,
            "min"          => $this->min,
            "max"          => $this->max,
            "seqNr"        => $this->prio,
            "visible"      => $this->visible,
            "deprecated"   => $this->deprecated,
            // "ns"    => $this->ns,
            "propertyUri"  => $this->propertyUri,
            "name"         => $this->name,
            "label"        => $this->label,
            "definition"   => $this->definition,
            "isAttribute"  => $this->isAttribute,
            "businessRule" => $this->businessRules,
            "restriction"  => $this->restrictions,
            "codelist"     => $this->codelists,
            "allowedValue" => $this->allowedValues,
            "fixedValue"   => $this->fixedValue,
            "exampleValue" => $this->exampleValues,
            "minInclusive" => $this->minInclusive,
            "maxInclusive" => $this->maxInclusive,
            "minExclusive" => $this->minExclusive,
            "maxExclusive" => $this->maxExclusive,
            'fractionDigits' => $this->floatDigits,
            'totalDigits'  => $this->totalDigits,
            'minLength'    => $this->minLength,
            'maxLength'    => $this->maxLength,
            'exactLength'  => $this->length,
            'textPattern'  => $this->textPattern,
            "note"         => $this->notes,
            "gdprFlag"     => $this->gdprFlag,
            "gdprNote"     => $this->gdprNote,
        ];
    }
}
