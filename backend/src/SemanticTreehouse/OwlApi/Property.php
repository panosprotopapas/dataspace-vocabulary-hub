<?php

namespace SemanticTreehouse\OwlApi;

use EasyRdf\Literal;
use EasyRdf\Resource;
use SemanticTreehouse\Specification\NamespaceMap;
use SemanticTreehouse\Specification\ValueRestrictionSet;
use SemanticTreehouse\SHACL\PropertyShape;

use function SemanticTreehouse\Utils\array_filter_null;
use function SemanticTreehouse\Utils\array_filter_values;
use function SemanticTreehouse\Utils\flatmap;

class Property extends AResource
{
    /** @var PropertyShape[] */
    protected array $propShapes = [];

    /**
     * Undocumented function
     *
     * @param AGraph $graph
     * @param \EasyRdf\Resource $resource
     * @param \EasyRdf\Resource[] $restrictionClasses
     */
    public function __construct(AGraph $graph, \EasyRdf\Resource $resource, array $restrictionClasses = [])
    {
        parent::__construct($graph, $resource);
        $this->restrictions = $restrictionClasses;
    }

    public function addRestriction(\EasyRdf\Resource $restrictionClass): Property
    {
        $this->restrictions[] = $restrictionClass;
        return $this;
    }

    public function addPropertyShape(PropertyShape $shape): self
    {
        $this->propShapes[] = $shape;

        // We also add the shacl shape resource as restriction in order to pick up annotations
        // from that resource as well. E.g. in AResource::getLiterals() called by Property::getCodelistIds()
        $this->addRestriction($this->resource()->getGraph()->resource($shape->uri));
        
        return $this;
    }

    /**
     * Gets all related SHACL shapes
     * @return \SemanticTreehouse\SHACL\PropertyShape[]
     */
    public function getPropertyShapes(): array
    {
        return $this->propShapes;
    }

    public function isDatatypeProperty(): bool
    {
        return $this->resource->isA('owl:DatatypeProperty');
    }

    public function getPropertyType(): string
    {
        return match (true) {
            $this->resource->isA('owl:ObjectProperty') => 'owl:ObjectProperty',
            $this->resource->isA('owl:DatatypeProperty') => 'owl:DatatypeProperty',
            $this->resource->isA('rdf:Property') => 'rdf:Property',
            default => 'rdf:Property',
        };
    }

    /**
     * @return \EasyRdf\Resource|null
     */
    public function getDomain(): ?\EasyRdf\Resource
    {
        return $this->resource->getResource('rdfs:domain');
    }

    public function getCardinality(): Cardinality
    {
        $cardinality = new Cardinality();
        $cardinality->property = $this;

        // Get and reverse property restrictions so that more specific cardinality constraints will overwrite previously set constraints
        $propertyRestrictions = array_reverse($this->restrictions);
        foreach ($propertyRestrictions as $restriction) {
            $min = $restriction->getLiteral('owl:minQualifiedCardinality') ?? $restriction->getLiteral('owl:minCardinality');
            if (!is_null($min)) {
                $cardinality->min = (int) $min->getValue();
            }

            $max = $restriction->getLiteral('owl:maxQualifiedCardinality') ?? $restriction->getLiteral('owl:maxCardinality');
            if (!is_null($max)) {
                $cardinality->max = (int) $max->getValue();
            }

            $exact = $restriction->getLiteral('owl:qualifiedCardinality') ?? $restriction->getLiteral('owl:cardinality');
            if (!is_null($exact)) {
                $cardinality->min = (int) $exact->getValue();
                $cardinality->max = (int) $exact->getValue();
            }

            if ($restriction->hasProperty('owl:someValuesFrom')) {
                $cardinality->min = 1;
            }
        }

        // Consider minCount and maxCount of relevant SHACL property shapes
        // Use most strict value
        foreach ($this->getPropertyShapes() as $shape) {
            $cardinality->min = max($cardinality->min, $shape->minCount);
            $cardinality->max = ValueRestrictionSet::myMinInt($cardinality->max, $shape->maxCount);
        }

        return $cardinality;
    }

    /**
     * Get range class/datatype resource for this property
     * Currently we only support a single range
     * OWL restrictions (owl:allValuesFrom) have precedence over rdfs:range
     * SHACL shapes have precedence over OWL restrictions
     *
     * @return \EasyRdf\Resource|null
     */
    // TODO: Support multiple ranges, results in intersection of all classes.
    public function getRange(): ?\EasyRdf\Resource
    {
        // RDFS range
        $rangeResource = $this->resource->getResource('rdfs:range');

        // TODO: Support rdfs:subPropertyOf

        // OWL restrictions
        /** @var \EasyRdf\Resource[] $tmpResources */
        $tmpResources = array_map(
            fn (\EasyRdf\Resource $resource) => $resource->getResource('owl:allValuesFrom') ?? $resource->getResource('owl:someValuesFrom'),
            array_filter_values(
                $this->restrictions,
                fn (\EasyRdf\Resource $resource) => $resource->hasProperty('owl:allValuesFrom') || $resource->hasProperty('owl:someValuesFrom'),
            )
        );
        if (!empty($tmpResources)) {
            $rangeResource = $tmpResources[0]; // overwrite if owl:allValuesFrom or owl:someValuesFrom is specified on arbitrary restriction
        }

        // SHACL shapes (sh:class)
        $classes = array_filter_null(flatmap(
            fn (PropertyShape $shape) => $shape->class,
            $this->getPropertyShapes()
        ));
        if (!empty($classes)) {
            $rangeResource = $classes[0]; // overwrite if class is specified on arbitrary shape
        }

        // SHACL shapes (sh:datatype)
        $datatypes = array_filter_null(array_map(
            fn (PropertyShape $shape) => $shape->datatype,
            $this->getPropertyShapes()
        ));
        if (!empty($datatypes)) {
            $rangeResource = array_shift($datatypes); // overwrite if datatype is specified on arbitrary shape
        }

        return $rangeResource;
    }

    public function getRangeUri(): ?string
    {
        return $this->getRange()?->getUri();
    }

    public function getRangeClass(): ?AClass
    {
        $range = $this->getRange();
        if (is_null($range)) {
            return null;
        }

        return $this->graph->getClass($range, true);
    }

    public function getRangeBaseDatatype(): ?Resource
    {
        $rangeUri = $this->getRangeUri();

        if (is_null($rangeUri)) {
            return null;
        }

        $class = $this->graph->makeClassWithUri($rangeUri);

        return $class->getBaseDatatype();
    }

    /**
     * @return \EasyRdf\Resource[]
     */
    public function getSomeValuesFromRestrictions(): array
    {
        return array_filter_values(
            $this->restrictions,
            fn (\EasyRdf\Resource $resource) => $resource->hasProperty('owl:someValuesFrom'),
        );
    }

    public function getPrio(): int
    {
        // Check if order is given by any of the SHACL property shapes
        foreach ($this->getPropertyShapes() as $shape) {
            if (!is_null($shape->order)) {
                return (int) $shape->order;
            }
        }

        // Else look for these other annotations
        // Although not conform SHACL spec, also allow sh:order to be specified for property directly
        $prio = $this->getLiteral(propertyUris: ['sth:propertyPrio', 'sxml:order', 'sh:order'], prefLang: null) ?? new Literal("0");
        return (int) $prio->getValue();
    }

    public function getDefinition($prefLang = 'en', string $fallbackLang = 'en'): ?string
    {
        $defInOtherLang = [];
        
        // Check if description is given by any of the SHACL property shapes
        foreach ($this->getPropertyShapes() as $shape) {
            $description = $shape->getDescription($prefLang);
            if (!is_null($description)) {
                return $description;
            }
        }
        // Else look for these other annotations
        // Don't use 'rdfs:comment' for definition. It is included in the usage notes
        $definition = $this->getLiteral(self::DEFINITION_PROPERTY_URIS, true, $prefLang, $fallbackLang);
        if ($definition !== null) {
            if ($definition->getLang() === $prefLang) {
                return $definition->getValue();
            }
            $defInOtherLang[] = $definition;
        }

        // Try dc:subject class of property
        $subjectResources = $this->resource->allResources('dc:subject');
        foreach ($subjectResources as $subjectResource) {
            $aSubjectResource = new AResource($this->graph, $subjectResource);
            $definition = $aSubjectResource->getLiteral(self::DEFINITION_PROPERTY_URIS, true, $prefLang, $fallbackLang);
            if ($definition !== null) {
                if ($definition->getLang() === $prefLang) {
                    return $definition->getValue();
                }
                $defInOtherLang[] = $definition;
            }
        }
        return $defInOtherLang[0]?->getValue() ?? null; // Fallback to first def or null if none;
    }
    
    public function getLabel($prefLang = 'en'): string
    {
        // Check if name is given by any of the SHACL property shapes
        foreach ($this->getPropertyShapes() as $shape) {
            $name = $shape->getName($prefLang);
            if (!is_null($name)) {
                return $name;
            }
        }

        // Else look for these other annotions
        return (string) (
            $this->getLiteral(['skos:prefLabel', 'rdfs:label', 'foaf:name', 'dc:title'], true, $prefLang)
            ?? $this->resource->localName()
        );
    }

    public function getXmlTag(): ?string
    {
        // Determine the xml tag to use
        $tag = $this->getStringLiteral('sth:xmlTag') // from STH metadata
            ?? $this->getStringLiteral('sxml:tag') // TopBraids XSD import function: tag for ObjectProperties
            // NOTE! sxml:attribute does NOT imply that the property is mapped to a XML attribute, for that look at sxml:isAttribute
            ?? $this->getStringLiteral('sxml:attribute'); // TopBraids XSD import function: tag for DatatypeProperty

        if (!is_null($tag)) {
            $tag = NamespaceMap::getLocalName($tag);
        }

        return $tag;
    }

    public function isAttribute(): bool
    {
        return (bool) (
            $this->getLiteral(propertyUris: ['sth:xmlIsAttribute', 'sxml:isAttribute'], prefLang: null)?->getValue()
            ?? false // default when not specified
        );
    }

    public function getBusinessRuleIds(): array
    {
        return $this->getStringLiterals('sth:businessRule');
    }

    public function getRestrictions(): array
    {
        return $this->getStringLiterals('sth:restriction');
    }

    public function getCodelistIds(): array
    {
        return $this->getStringLiterals('sth:codelist');
    }

    public function getValueRestrictionsForRange(): ValueRestrictionSet
    {
        $valueRestrictions = new ValueRestrictionSet();

        $valueRestrictions->fixedValue = $this->getStringLiteral('sth:fixedValue');
        $valueRestrictions->allowedValues = $this->getStringLiterals('sth:allowedValue');

        $range = $this->getRange();

        // Take value restrictions from OWL Datatype restrictions
        // Check if there is a range
        if (!is_null($range)) {
            /** @var \EasyRdf\Collection|null $restrictionCollection */
            $restrictionCollection = $range->getResource('owl:withRestrictions');
            if (!is_null($restrictionCollection)) {
                assert($restrictionCollection instanceof \EasyRdf\Collection);
                foreach ($restrictionCollection as $restriction) { // @phan-suppress-current-line PhanTypeNoAccessiblePropertiesForeach
                    /** @var \EasyRdf\Resource $restriction */
                    $valueRestrictions->mergeInto(ValueRestrictionSet::fromOwlDatatypeRestriction($restriction));
                }
            }

            $rangeClass = $this->graph()->getClass(resource: $range, addIfNotExists: true);

            // Determine if there are class individuals defined that can be picked up as allowed values
            $valueRestrictions->allowedValues = array_merge(
                $valueRestrictions->allowedValues,
                array_map(
                    // Put URIs in between angle brackets to indicate these are URIs
                    // This follows the notation of different RDF syntaxes where "full URIrefs must be enclosed in angle brackets in the triples notation"
                    fn (\EasyRDF\Resource $resource) => "<{$resource->getUri()}>",
                    $rangeClass->getIndividuals()
                )
            );
        }

        // Take value restrictions from SHACL property shapes
        // Take the most strict restriction set; SHACL has precedence over OWL constraints defined above
        foreach ($this->getPropertyShapes() as $propShape) {
            $valueRestrictions->mergeInto($propShape->valueRestrictions);
        }

        return $valueRestrictions;
    }

    /**
     * TODO: This needs to be implemented
     * Maybe it can be merged with getValueRestrictionsForRange() method, but we need to think carefully about how to
     * identify the right value restrictions from:
     *  * SHACL shapes
     *  * Constraints from super classes
     *  * Custom annotations like `sth:fixedValue` and `sth:allowedValue` because they only apply on the range
     */
    public function getValueRestrictionsForDomain(): ValueRestrictionSet
    {
        return new ValueRestrictionSet();
    }

    public function getExampleValues(): array
    {
        // Check if default values are specified by any of the SHACL property shapes, these can be used as example values
        /** @var string[] $defaultValues */
        $defaultValues = array_filter_null(
            array_map(
                fn (PropertyShape $shape) => $shape->defaultValue?->getValue(),
                $this->getPropertyShapes()
            )
        );

        // Add other property annotations
        return [...$this->getStringLiterals('skos:example'), ...$defaultValues];
    }

    public function getNotes(): array
    {
        return array_values(array_diff(
            array_merge($this->getStringLiterals('skos:note'), $this->getStringLiterals('rdfs:comment')),
            (array) $this->getDefinition() // remove definiton from notes
        ));
    }

    /**
     * @param boolean $defaultOnNull return value when sth:gdprFlag is not specified for this property
     * @return boolean
     */
    public function getGdprFlag(bool $defaultOnNull = false): bool
    {
        return (bool) ($this->getLiteral(propertyUris: ['sth:gdprFlag'], prefLang: null)?->getValue() ?? $defaultOnNull);
    }

    public function getGdprNote(): ?string
    {
        return $this->getStringLiteral('sth:gdprNote');
    }

    /**
     * Get metadata annotations for a given annotation $uri
     *
     * @param string $uri
     * @return string[]
     */
    public function getMetadata(string $uri): array
    {
        return $this->getStringLiterals($uri, true);
    }
}
