<?php

namespace SemanticTreehouse\FIT\Wizard;

use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\FIT\Wizard\ClassDTO;
use SemanticTreehouse\OwlApi\AGraph;
use SemanticTreehouse\OwlApi\AResource;
use SemanticTreehouse\OwlApi\Property;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Specification\MetadataType;
use SemanticTreehouse\OwlApi\AClass;

use function SemanticTreehouse\Utils\array_filter_values;
use function SemanticTreehouse\Utils\flatmap;

class OwlAdapter extends AbstractAdapter
{
    protected AGraph $ontology;
    protected MessageSpecification|null $msgSpec = null;

    public static function forMessage(MessageSpecification $msgSpec): self
    {
        $instance = new self();
        $instance->msgSpec = $msgSpec;
        $instance->prefLanguage = $msgSpec->modelVersion->prefLanguage;
        $instance->ontology = $msgSpec->getOntologyGraph();
        return $instance;
    }

    public static function forOntologyGraph(AGraph $ontology): self
    {
        $instance = new self();
        $instance->ontology = $ontology;
        return $instance;
    }

    public function getClassDTOForElement(ElementInterface $element): ClassDTO
    {
        return self::getClassDTOForClass($element->getClassUri());
    }

    public function getClassDTOForClass(string $uri): ClassDTO
    {
        try {
            $class = $this->ontology->getClassByUri($uri);
        } catch (NotFoundException $e) {
            $class = $this->ontology->makeClassWithUri($uri);
        }

        return $this->toClassDTO($class);
    }

    public function getClassDTOForThing(): ClassDTO
    {
        return new ClassDTO([
            'uri'               => 'owl:Thing',
            'label'             => 'Generic properties',
            'type'              => [],
            'properties-out'    => array_values(array_map(
                fn(Property $property) => $this->toPropertyDTO($property, false),
                $this->ontology->getPropertiesWithoutDomain(),
            )),
            'properties-in'     => [], // we don't do anything yet with incoming properties this in the wizard.
            'subClassOf'        => [],
            'comments'          => [],
        ]);
    }

    /**
     * Because toClassDTO can contain the same class many times, we cache intermediate results.
     * @var array<string, ClassDTO>
     */
    private static $classDTOCache = [];

    protected function toClassDTO(
        AClass $class,
        array $filterPropertyURIs = [],
        int $level = 0,
    ): ClassDTO {
        $cacheKey = $class->getUri() . ',' . implode(',', $filterPropertyURIs);
        if (isset(self::$classDTOCache[$cacheKey])) {
            return self::$classDTOCache[$cacheKey];
        }

        // NOTE! Because this is a recursive function, we filter out properties that are already provided by subclasses
        $propertiesWithThisAsDomain = array_filter_values(
            $class->getPropertiesWithThisAsDomain(),
            fn (Property $property) => !in_array($property->getUri(), $filterPropertyURIs)
        );
        $propertiesWithThisAsRange = array_filter_values(
            $class->getPropertiesWithThisAsRange(),
            fn (Property $property) => !in_array($property->getUri(), $filterPropertyURIs)
        );
        $filterPropertyURIs = array_merge(
            $filterPropertyURIs,
            array_map(fn (Property $property) => $property->getUri(), array_merge($propertiesWithThisAsDomain, $propertiesWithThisAsRange))
        );

        $result = new ClassDTO([
            'uri'               => $uri = ($class->resource()->shorten() ?? $class->resource()->getUri()),
            'label'             => $class->resource()->label($this->prefLanguage)?->getValue() ?? $uri,
            'type'              => $class->resource()->types(),
            'deprecated'        => $class->isDeprecated(),
            'properties-out'    => $class->isDataType() ? [] : array_map(
                fn (Property $property) => $this->toPropertyDTO($property, flip: false),
                $propertiesWithThisAsDomain
            ),
            // Note: We don't do anything yet with incoming properties in the wizard.
            'properties-in'     => $class->isDataType() ? [] : array_map(
                fn (Property $property) => $this->toPropertyDTO($property, flip: true),
                $propertiesWithThisAsRange
            ),
            'subClassOf'        => array_map(
                fn (AClass $class) => $this->toClassDTO($class, $filterPropertyURIs, $level + 1),
                $class->graph()->getClasses($class->getSuperClasses())
            ),
            'comments'          => $class->getComments()
        ]);

        self::$classDTOCache[$cacheKey] = $result;

        return $result;
    }

    protected function toPropertyDTO(Property $property, bool $flip = false): PropertyDTO
    {
        $targetClassResource = $flip ? $property->getDomain() : $property->getRange();
        $targetSubClasses = [];
        $valueRestrictions = $flip ? $property->getValueRestrictionsForDomain() : $property->getValueRestrictionsForRange();

        $targetClass = null;
        if (!is_null($targetClassResource)) {
            $targetClass = $property->graph()->getClass(resource: $targetClassResource, addIfNotExists: true);

            // Determine sub classes that can be used to target a more specific class
            // Don't include sub classes when the target class points to a base datatype
            // Otherwise this will lead to an uninteded long list of classes for the user to pick from. See #743
            if (!AResource::isBaseDataType($targetClassResource)) {
                $targetSubClasses = array_map(
                    function (\EasyRdf\Resource $resource) use ($property) {
                        $subClass = $property->graph()->getClass(resource: $resource, addIfNotExists: true);
                        return [
                            'label' => $resource->label($this->prefLanguage)?->getValue() ?? $resource->getUri(),
                            'uri' => $resource->getUri(),
                            'deprecated' => $subClass->isDeprecated(),
                            'superClasses' => array_map(
                                fn (\EasyRdf\Resource $resource) => $resource->getUri(),
                                $subClass->getSuperClasses()
                            ),
                        ];
                    },
                    $targetClass->getSubClasses(transitive: true, includeSelf: true)
                );
            }
        }

        /**
         * Handle special case of 'owl:someValuesFrom'. This is actually both a value and a cardinality constraint.
         * It does not express restrictions on the overall number of values of a property, but only on the number
         * of values of a certain type. Source: https://www.cs.vu.nl/~guus/public/owl-restrictions/
         * We consider every additional (more than 1) owl:someValuesFrom restriction on the same property
         * a seperate target sub class to select from.
         * For more background information about this construct see issue #1035
         */
        $someValuesFromRestriction = $property->getSomeValuesFromRestrictions();
        if (count($someValuesFromRestriction) > 1) {
            $targetSubClasses = array_merge(
                $targetSubClasses,
                array_map(
                    function (\EasyRdf\Resource $restriction) {
                        $class = $restriction->getResource('owl:someValuesFrom');
                        return [
                            'label' => $class->label($this->prefLanguage)?->getValue() ?? $class->getUri(),
                            'uri' => $class->getUri(),
                            'superClasses' => [],
                        ];
                    },
                    $someValuesFromRestriction,
                )
            );
        }

        $cardinality = $property->getCardinality();
        $definitionWithTags = $property->getDefinition($this->prefLanguage) ?? $targetClass?->getDefinition($this->prefLanguage);

        return new PropertyDTO([
            'min'               => $cardinality->min,
            'max'               => $cardinality->max ?? 'n',
            'targetClass'       => $targetClassResource?->getUri(),
            'targetSubClasses'  => $targetSubClasses,
            'baseDatatypeUri'   => $flip ? null : $property->getRangeBaseDatatype()?->getUri(),
            'prio'              => $property->getPrio(),
            'propertyType'      => $property->getPropertyType(),
            'deprecated'        => $property->isDeprecated(),
            'property'          => [
                'uri'           => $property->resource()->getUri(),
                'name'          => $property->getXmlTag() ?? $property->resource()->localName(),
                'label'         => $property->getLabel($this->prefLanguage),
                'definition'    => $definitionWithTags !== null ? strip_tags($definitionWithTags) : null, // Strip tags because definition might contain markup (rdf:HTML, ...) and UI doesn't support it.
                'isAttribute'   => $property->isAttribute(),
                'businessRules' => $property->getBusinessRuleIds(),
                'restrictions'  => $property->getRestrictions(),
                'codelists'     => $property->getCodelistIds(),
                'allowedValues' => $valueRestrictions->allowedValues,
                'fixedValue'    => $valueRestrictions->fixedValue,
                'minInclusive'  => $valueRestrictions->minInclusive,
                'maxInclusive'  => $valueRestrictions->maxInclusive,
                'minExclusive'  => $valueRestrictions->minExclusive,
                'maxExclusive'  => $valueRestrictions->maxExclusive,
                'floatDigits'   => $valueRestrictions->fractionDigits,
                'totalDigits'   => $valueRestrictions->totalDigits,
                'minLength'     => $valueRestrictions->minLength,
                'maxLength'     => $valueRestrictions->maxLength,
                'length'        => $valueRestrictions->length,
                'textPattern'   => $valueRestrictions->pattern,
                'exampleValues' => $property->getExampleValues(),
                'notes'         => $property->getNotes(),
                'gdprFlag'      => $property->getGdprFlag(),
                'gdprNote'      => $property->getGdprNote(),
                'metadata'      => $this->propertyMetadata($property),
            ],
        ]);
    }

    /**
     * Given an OWL property and message spec return metadataDTO for this prop.
     * @return \SemanticTreehouse\FIT\Wizard\MetadataDTO[]
     */
    protected function propertyMetadata(Property $property): array
    {
        if (!$this->msgSpec) {
            return [];
        }

        return flatmap(
            function (MetadataType $type) use ($property) {
                return array_map(
                    fn (string $value) => new MetadataDTO(key: $type->key, value: $value),
                    $property->getMetadata($type->key)
                );
            },
            $this->msgSpec->modelVersion->model->project->metadataTypes
        );
    }
}
