<?php

namespace SemanticTreehouse\OwlApi;

use EasyRdf\Literal;
use EasyRdf\Literal\HTML;

class AResource
{
    protected AGraph $graph;
    protected \EasyRdf\Resource $resource;

    /** @var \EasyRdf\Resource[] */
    protected array $restrictions = [];

    /** @var string[]  Properties in order containing definition sources. */
    public const DEFINITION_PROPERTY_URIS = ['skos:definition', 'dc:description', 'dc11:description'];

    public function __construct(AGraph $graph, \EasyRdf\Resource $resource)
    {
        $this->graph = $graph;
        $this->resource = $resource;
    }

    public function __toString(): string
    {
        return $this->resource->__toString();
    }

    public function graph(): AGraph
    {
        return $this->graph;
    }

    public function getUri(): string
    {
        return $this->resource->getUri();
    }

    public function resource(): \EasyRdf\Resource
    {
        return $this->resource;
    }

    /**
     * Determine whether the resource is a base datatype.
     * I.e. URI starts with http://www.w3.org/2001/XMLSchema
     *
     * @return boolean
     */
    public static function isBaseDataType(\EasyRdf\Resource $resource): bool
    {
        return str_starts_with($resource->getUri(), 'http://www.w3.org/2001/XMLSchema');
    }

    public function isDeprecated(): bool
    {
        return (bool) (
            $this->getLiteral(propertyUris: ['owl:deprecated'], prefLang: null)?->getValue()
            ?? false // default when not specified
        );
    }

    /**
     * Undocumented function
     *
     * @return string[]
     */
    public function getComments(): array
    {
        return array_map(function ($literal) {
            return (string) $literal;
        }, $this->resource->allLiterals('rdfs:comment'));
    }

    /**
     * Get super classes (i.e. where the resource is a rdfs:subClassOf that super class)
     *
     * The return list contains most specific super classes in front of the list
     *
     * @param \EasyRdf\Resource $resource
     * @param bool $transitive specifies if all transitive super classes are included
     * @param string[] $recursionCheck list of resource URIs that are already included; needed to prevent infinite loop in case of recursion in the classification tree
     * @return \EasyRdf\Resource[]
     */
    public static function getSuperClassesOf(\EasyRdf\Resource $resource, bool $transitive = false, array $recursionCheck = []): array
    {
        $resources = $resource->allResources('rdfs:subClassOf');

        if ($transitive) {
            // Prevent infinite loop due to recursion in classification tree
            if (in_array($resource->getUri(), $recursionCheck, true)) {
                return [];
            }
            $recursionCheck[] = $resource->getUri();

            $resources = array_merge(
                $resources,
                ...array_map(fn (\EasyRdf\Resource $superClass) => self::getSuperClassesOf($superClass, true, $recursionCheck), $resources)
            );
        }

        return $resources;
    }

    /**
     * Get sub classes (i.e. where a class is a rdfs:subClassOf of the given resource)
     *
     * The return list contains first level sub classes in front of the list
     *
     * @param \EasyRdf\Resource $resource
     * @param boolean $transitive
     * @return \EasyRdf\Resource[]
     */
    public static function getSubClassesOf(\EasyRdf\Resource $resource, bool $transitive = false): array
    {
        $resources = $resource->getGraph()->resourcesMatching('rdfs:subClassOf', $resource);

        if ($transitive) {
            $resources = array_merge(
                $resources,
                ...array_map(fn (\EasyRdf\Resource $class) => self::getSubClassesOf($class, true), $resources)
            );
        }

        return $resources;
    }

    /**
     * Get All Classes of a resource, including own class.
     *
     * The return list contains most specific class in front of the list
     *
     * @param \EasyRdf\Resource $resource
     * @return \EasyRdf\Resource[]
     */
    public static function getAllClassesOf(\EasyRdf\Resource $resource): array
    {
        return [
            $resource,
            ...AResource::getSuperClassesOf($resource, true)
        ];
    }
    
    /*********************************************
     * HELPER FUNCTIONS
     ********************************************/

    protected function getStringLiteral(string $metaPropertyUri, bool $includeRestrictions = true): ?string
    {
        return $this->getLiteral([$metaPropertyUri], $includeRestrictions)?->getValue();
    }

    /**
     * @return string[]
     */
    protected function getStringLiterals(string $metaPropertyUri, bool $includeRestrictions = true): array
    {
        return array_map(
            fn (Literal $literal) => $literal->getValue(),
            $this->getLiterals($metaPropertyUri, $includeRestrictions)
        );
    }

    /**
     * @return \EasyRdf\Literal[]
     */
    protected function getLiterals(string $propertyUri, bool $includeRestrictions = true): array
    {
        $resources = $includeRestrictions ? [$this->resource, ...$this->restrictions] : [$this->resource];
        return array_map(
            // The function below fixes language of type ^^rdf:HTML. For those types we check if a
            // lang attribute is set on root element. This is not done by the EasyRdf library.
            function (Literal $literal) {
                if ($literal instanceof HTML) {
                    $dom = new \DOMDocument();
                    $dom->loadHTML($literal->getValue(), LIBXML_HTML_NOIMPLIED); // flag LIBXML_HTML_NOIMPLIED is needed to prevent wrapping with <html> and <body> tags
                    $lang = $dom->documentElement?->getAttribute('lang');
                    if (!is_null($lang) && $lang !== '') {
                        // Recreate literal because lang is protected property
                        // Cannot use EasyRdf\Literal\HTML, because literals with datatype cannot have language specified in EasyRdf
                        return new Literal($literal->getValue(), $lang);
                    }
                }
                return $literal;
            },
            // Here the literals are are queried for given $propertyUri
            array_merge(
                [], // to prevent array_merge being called with zero arguments when $resources is empty
                ...array_map(fn (\EasyRdf\Resource $resource) => $resource->allLiterals("<$propertyUri>"), $resources)
            )
        );
    }

    /**
     * TODO: refactor method. Splitting up functionality. Look at EasyRdfHelper class for lang and fallback lang functionality
     *
     * @param string[] $propertyUris are prioritized in order of highest priority first
     * @param boolean $includeRestrictions
     * @param string|null $prefLang specifies the preferred language to return. If specified null, ignore language
     * @param string $fallbackLang specifies the fallback language if preferred language is not available
     * @return Literal|null
     */
    protected function getLiteral(
        array $propertyUris,
        bool $includeRestrictions = true,
        ?string $prefLang = 'en',
        string $fallbackLang = 'en',
    ): ?Literal {
        $allLiterals = []; // temp array to be able to fallback to other language

        // Loop over given property URIs until there's a hit
        foreach ($propertyUris as $propertyUri) {
            $literals = $this->getLiterals($propertyUri, $includeRestrictions);
            $allLiterals = array_merge($allLiterals, $literals);

            // We reverse the array, because the literals from restriction classes are added to the end and are more specific
            // E.g. if a skos:definition is set on the owl:Property and also on a certain owl:Restriction on that property, we want the definition from the latter
            foreach (array_reverse($literals) as $literal) {
                if ($literal->getLang() === $prefLang || $prefLang === null) {
                    return $literal;
                }
            }
        }

        // If no literal with preferred language is found, search for fallback language (or language not set)
        // Reverse the array to get the most specific
        foreach (array_reverse($allLiterals) as $literal) {
            if ($literal->getLang() === $fallbackLang || $literal->getLang() === null) {
                return $literal;
            }
        }

        // Nothing found
        return null;
    }
}
