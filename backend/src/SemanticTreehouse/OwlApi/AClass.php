<?php

namespace SemanticTreehouse\OwlApi;

use EasyRdf\Resource;
use SemanticTreehouse\OwlApi\AGraph;
use SemanticTreehouse\SHACL\NodeShape;

use function SemanticTreehouse\Utils\array_filter_values;
use function SemanticTreehouse\Utils\flatmap;

/**
 * This php class is called AClass, because in php 'class' is a keyword that cannot be used as class name
 */
class AClass extends AResource
{
    /**
     * List of SHACL property shapes that target this class
     *
     * @var \SemanticTreehouse\SHACL\PropertyShape[]|null
     */
    protected ?array $propertyShapes = null;

    public function __construct(AGraph $graph, \EasyRdf\Resource $resource)
    {
        parent::__construct($graph, $resource);
    }

    /**
     * Get super classes (i.e. where this class is a rdfs:subClassOf that super class)
     *
     * @param bool $filterRestrictionClasses specifies if super classes of type owl:Restriction are included (false) or filtered out (true)
     * @param bool $transitive specifies if all transitive super classes are included
     * @return \EasyRdf\Resource[]
     */
    public function getSuperClasses(bool $filterRestrictionClasses = true, bool $transitive = false): array
    {
        $classResources = AResource::getSuperClassesOf($this->resource, $transitive);

        // Filter owl:Restriction classes
        if ($filterRestrictionClasses) {
            $classResources = array_filter_values($classResources, function (\EasyRdf\Resource $superClass) {
                return !$superClass->isA('owl:Restriction');
            });
        }

        return $classResources;
    }

    /**
     *  Returns the classes that have the rdfs:subClassOf the given class
     *
     * @return \EasyRdf\Resource[]
     */
    public function getSubClasses(bool $transitive = false, bool $includeSelf = false): array
    {
        $classResources = AResource::getSubClassesOf($this->resource, $transitive);

        if ($includeSelf) {
            return [
                $this->resource,
                ...$classResources
            ];
        }
        return $classResources;
    }

    /**
     * Get a definition for this class in a preferred language
     * If definition in preferred language is not specified on the class itself, we search for a
     * definition up the classification tree; its super classes
     * A fallback language can be specified (defaults to English) and includes literals with no language tag
     * For the fallback language we pick the most specific defintion
     *
     * @param string $prefLang
     * @param string $fallbackLang
     * @return string|null
     */
    public function getDefinition(string $prefLang = 'en', string $fallbackLang = 'en'): ?string
    {
        $defInOtherLang = [];

        // First look for definition in the pref language on the class itself
        $definition = $this->getLiteral(self::DEFINITION_PROPERTY_URIS, true, $prefLang, $fallbackLang);
        if ($definition !== null) {
            if ($definition->getLang() === $prefLang) {
                return $definition->getValue();
            }
            $defInOtherLang[] = $definition; // set aside definitions in fallback language
        }

        // Look for definition in subject resources
        foreach ($this->resource->allResources('dc:subject') as $subjectResource) {
            $aSubjectResource = new AResource($this->graph, $subjectResource);
            $definition = $aSubjectResource->getLiteral(self::DEFINITION_PROPERTY_URIS, true, $prefLang, $fallbackLang);
            if ($definition !== null) {
                if ($definition->getLang() === $prefLang) {
                    return $definition->getValue();
                }
                $defInOtherLang[] = $definition;
            }
        }

        // Look for definition in super classes
        $superClasses = $this->graph->getClasses(
            $this->getSuperClasses(filterRestrictionClasses: false, transitive: true)
        );
        foreach ($superClasses as $superClass) {
            $definition = $superClass->getLiteral(self::DEFINITION_PROPERTY_URIS, true, $prefLang, $fallbackLang);
            if ($definition !== null) {
                if ($definition->getLang() === $prefLang) {
                    return $definition->getValue();
                }
                $defInOtherLang[] = $definition;
            }
            // Look for definition in subject classes of superclasses as well.
            foreach ($superClass->resource->allResources('dc:subject') as $subjectResource) {
                $aSubjectResource = new AResource($this->graph, $subjectResource);
                $definition = $aSubjectResource->getLiteral(self::DEFINITION_PROPERTY_URIS, true, $prefLang, $fallbackLang);
                if ($definition !== null) {
                    if ($definition->getLang() === $prefLang) {
                        return $definition->getValue();
                    }
                    $defInOtherLang[] = $definition;
                }
            }
        }

        return $defInOtherLang[0] ?? null; // Fallback to first def or null if none
    }

    /**
     * Returns all direct instances of this class (i.e. individuals that have `rdf:type` set to this class)
     *
     * @return \EasyRdf\Resource[]
     */
    public function getIndividuals(): array
    {
        return $this->resource->getGraph()->allOfType($this->getUri());
    }

    /**
     * Finds and returns properties with this class as domain.
     *
     * @return \SemanticTreehouse\OwlApi\Property[]
     */
    public function getPropertiesWithThisAsDomain(bool $includeGenericProperties = false): array
    {
        /** @var array<string, \SemanticTreehouse\OwlApi\Property> $properties */
        // We use the property uri as array key to allow to overwrite by more specific definitions (e.g. from Restriction class)
        $properties = [];

        // Special case for implicit domain owl:Thing
        if ($this->resource->shorten() === 'owl:Thing' && $includeGenericProperties) {
            $properties = array_merge(
                $properties,
                $this->graph()->getPropertiesWithoutDomain(),
            );
        }

        // We need to use the getGraph()->resourcesMatching() method because the 'rdfs:domain' predicate is registered on the subject (i.e. Property), not the object (i.e. Class)
        // Properties where this class is mentioned directly (p rdfs:domain this-class)
        foreach ($this->resource->getGraph()->resourcesMatching('rdfs:domain', $this->resource) as $propertyResource) {
            $properties[$propertyResource->getUri()] = new Property($this->graph, $propertyResource);
        }

        // Properties where this class is in the union (owl:unionOf) of the propertydomain (rdfs:domain)
        $propertiesForUnion = array_merge(
            [], // to prevent array_merge being called with zero arguments when array_map is empty
            ...array_map(function (\EasyRdf\Resource $unionClass) {
                return $unionClass->getGraph()->resourcesMatching('rdfs:domain', $unionClass);
            }, $this->getUnionClasses())
        );
        foreach ($propertiesForUnion as $propertyResource) {
            $properties[$propertyResource->getUri()] = new Property($this->graph, $propertyResource);
        }

        // Properties that are mentioned in class restrictions
        foreach ($this->getPropertyRestrictions() as $restrictionClass) {
            $propertyResource = $restrictionClass->getResource('owl:onProperty');

            // Get/instantiate property
            $property = $properties[$propertyResource->getUri()] ?? new Property($this->graph, $propertyResource);
            $property->addRestriction($restrictionClass);
            $properties[$propertyResource->getUri()] = $property;
        }

        // Add properties from SHACL shapes that have this as target class.
        foreach ($this->getPropertyShapes() as $shape) {
            $propertyUri = $shape->path;
            
            if (is_null($propertyUri)) {
                continue;
            }

            $propertyResource = $this->graph->makeResource($propertyUri);

            // Get/instantiate property
            $property = $properties[$propertyResource->getUri()] ?? new Property($this->graph, $propertyResource);
            $property->addPropertyShape($shape);
            $properties[$propertyResource->getUri()] = $property;
        }

        // Take into account SHACL PropertyShapes that target the subjects of currently recognized properties.
        // NOTE We only iterate once looking for target subjects of, even though this can be inifinitely repeated by annoying modelers.
        foreach ($properties as $property) {
            foreach ($this->graph->shapesGraph->getPropertyShapesThatTargetSubjectsOf($property->resource()) as $shape) {
                // Find path of shape.
                $shapePropertyUri = $shape->path;
                
                if (is_null($shapePropertyUri)) {
                    continue;
                }
                
                $propertyResource = $this->graph->makeResource($shapePropertyUri);
                $shapeProperty = $properties[$propertyResource->getUri()] ?? new Property($this->graph, $propertyResource);
                $shapeProperty->addPropertyShape($shape);
                $properties[$propertyResource->getUri()] = $shapeProperty;
            }
        }

        return array_values($properties);
    }

    /**
     * Undocumented function
     *
     * @return \EasyRdf\Resource[]
     */
    public function getUnionClasses(): array
    {
        return $this->resource->getGraph()->resourcesMatching('owl:unionOf', $this->resource);
    }

    /**
     * Undocumented function
     *
     * @return \SemanticTreehouse\OwlApi\Property[]
     */
    public function getPropertiesWithThisAsRange(): array
    {
        // We need to use the getGraph()->resourcesMatching() method because the 'rdfs:domain' predicate is registered on the subject (i.e. Property), not the object (i.e. Class)
        $propertyResources = $this->resource->getGraph()->resourcesMatching('rdfs:range', $this->resource);
        return $this->graph->getProperties($propertyResources);
    }

    /**
     * Undocumented function
     *
     * The return list contains most specific restrictions in front of the list
     *
     * @param bool $transitive specifies if restrictions on all super classes are included
     * @return \EasyRdf\Resource[]
     */
    protected function getRestrictions(bool $transitive = false): array
    {
        return array_filter_values(
            AResource::getSuperClassesOf($this->resource, $transitive),
            fn (\EasyRdf\Resource $superClass) => $superClass->isA('owl:Restriction')
        );
    }

    /**
     * Undocumented function
     *
     * @return \EasyRdf\Resource[]
     */
    protected function getPropertyRestrictions(): array
    {
        return array_filter_values($this->getRestrictions(), function (\EasyRdf\Resource $restriction) {
            return $restriction->hasProperty('owl:onProperty');
        });
    }

    /**
     * Determine whether the class (or any of its super classes) is a datatype
     */
    public function isDataType(): bool
    {
        return $this->getBaseDatatype() !== null;
    }

    public function getBaseDatatype(): ?Resource
    {
        foreach (AResource::getAllClassesOf($this->resource) as $key => $resource) {
            if (AResource::isBaseDataType($resource)) {
                return $resource;
            }
        }

        return null;
    }

    /**
     * Return all SHACL property shapes that target this class
     *
     * @return \SemanticTreehouse\SHACL\PropertyShape[]
     */
    public function getPropertyShapes(): array
    {
        // Delayed load
        if (!is_null($this->propertyShapes)) {
            return $this->propertyShapes;
        }

        $propertyShapes = $this->graph->shapesGraph->getPropertyShapesForClass($this->resource);
        $nodeShapes = $this->graph->shapesGraph->getNodeShapesForClass($this->resource);
        
        return $this->propertyShapes = array_values( // reindex array
            array_unique( // remove duplicates
                array_merge(
                    $propertyShapes, // PropertyShapes that target this class directly
                    flatmap( // PropertyShapes that target this class via NodeShapes
                        fn (NodeShape $shape) => $shape->getPropertyShapes(),
                        $nodeShapes
                    ),
                ),
                SORT_REGULAR // compare items as they are (don't convert to string)
            )
        );
    }
}
