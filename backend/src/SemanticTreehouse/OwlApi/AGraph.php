<?php

namespace SemanticTreehouse\OwlApi;

use EasyRdf\Resource;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\SHACL\ShapesGraph;

use function SemanticTreehouse\Utils\array_filter_values;

class AGraph
{
    /**
     * @var \EasyRdf\Graph
     */
    protected \EasyRdf\Graph $graph;

    public ShapesGraph $shapesGraph;

    /**
     * @var \SemanticTreehouse\OwlApi\AClass[]
     */
    protected array $classes = [];

    /**
     * @var \SemanticTreehouse\OwlApi\Property[]
     */
    protected array $properties = [];

    public static function fromFile(string $filePath): AGraph
    {
        $easyRdfGraph = new \EasyRdf\Graph();
        $easyRdfGraph->parseFile($filePath);
        return new AGraph($easyRdfGraph);
    }
    public function __construct(\EasyRdf\Graph $graph)
    {
        // Note! These namespaces also need to be set in the __wakeup() method below
        \EasyRdf\RdfNamespace::set(Metadata::STH_PREFIX, Metadata::STH_NAMESPACE);
        \EasyRdf\RdfNamespace::set('sxml', 'http://topbraid.org/sxml#');
        \EasyRdf\RdfNamespace::set('sh', 'http://www.w3.org/ns/shacl#');
        
        $this->graph = $graph;

        $this->shapesGraph = new ShapesGraph($graph);

        $this->processGraph();
    }

    /**
     * The AGraph class is sometimes cached to disk for performance reasons
     * This is done using PHP's serialization and unserialization function
     * The magic method __wakeup() is called directly after unserialization and
     * is intended to perform reinitialization tasks.
     *
     * Setting the EasyRdf namespaces is needed for working with the AGraph instance
     */
    public function __wakeup()
    {
        \EasyRdf\RdfNamespace::set(Metadata::STH_PREFIX, Metadata::STH_NAMESPACE);
        \EasyRdf\RdfNamespace::set('sxml', 'http://topbraid.org/sxml#');
        \EasyRdf\RdfNamespace::set('sh', 'http://www.w3.org/ns/shacl#');
    }

    protected function processGraph(): void
    {
        $debug = [
            'no-mapping' => []
        ];

        // Map ontology graph to internal model (i.e. Semantic-Treehouse\OwlApi)
        foreach ($this->graph->resources() as $resource) {
            // Validate correct use of OWL namespace
            if (str_starts_with($resource->getUri(), 'http://www.w3.org/2002/07/owl#')) {
                if (!in_array($resource->getUri(), OwlTerms::ALL_TERMS, true)) {
                    throw new BadRequestException("An undefined OWL term is used. The resource with uri '{$resource->getUri()}' is not part of the OWL specificaiton. Hint: check for typos");
                }
            }

            // Skip resources that don't need to be imported (this is specified in the namespaces map)
            // if (!$this->getNamespaceMap($resource)->import()) {
            //     $response['not-imported-resources']['no-import-requested'][] = $resource->shorten() ?? $resource->getUri();
            //     continue;
            // }

            // Don't import meta resources, like owl:ObjectProperty, owl:Class, owl:Ontology
            // if ($this->skipMetaResources && in_array($resource->prefix(), self::ONTOLOGY_NAMESPACE_PREFIXES, true)) {
            //     $response['not-imported-resources']['meta-resources'][] = $resource->shorten() ?? $resource->getUri();
            //     continue;
            // }

            // Don't import resources without a type
            // if (count($resource->types()) === 0) {
            //     $response['not-imported-resources']['no-type'][] = $resource->shorten() ?? $resource->getUri();
            //     continue;
            // }

            // Loop over resource types to find a matching import function
            // returns arbitrary type in case of multiple types (e.g. owl:Property ór owl:ObjectProperty), therefore: loop over all types
            foreach ($resource->typesAsResources() as $type) {
                $typeString = $type->shorten() ?? $type->getUri(); // @phan-suppress-current-line PhanNonClassMethodCall
            
                switch ($typeString) {
                    case 'owl:Ontology':
                        // TODO
                        continue 3; // break out of switch, foreach(types), continue to next resource
                    case 'rdfs:Datatype':
                        // TODO
                        continue 3; // break out of switch, foreach(types), continue to next resource
                    case 'rdfs:Class':
                    case 'owl:Class':
                        $this->makeClass($resource);
                        continue 3; // break out of switch, foreach(types), continue to next resource
                    case 'rdf:Property':
                    case 'owl:Property':
                    case 'owl:ObjectProperty':
                    case 'owl:DatatypeProperty':
                    case 'owl:OntologyProperty':
                        $this->properties[$resource->getUri()] = new Property($this, $resource);
                        continue 3; // break out of switch, foreach(types), continue to next resource
                    case 'owl:Restriction':
                        // TODO
                        continue 3; // break out of switch, foreach(types), continue to next resource
                    default: // no match for current type
                        continue 2; // break out of switch, continue to next type
                }
            }

            $debug['no-mapping'][] = $resource->shorten() ?? $resource->getUri();
        }
    }

    /**
     * Return all owl/rdfs classes in graph
     *
     * @param \EasyRdf\Resource[]|null $filterResources if param specified, return only those classes that match the given resources
     * @return \SemanticTreehouse\OwlApi\AClass[]
     */
    public function getClasses(?array $filterResources = null): array
    {
        if (isset($filterResources)) {
            return array_map(function (\EasyRdf\Resource $resource): AClass {
                return $this->getClass($resource);
            }, $filterResources);
        } else {
            return $this->classes;
        }
    }

    /**
     * Return all owl/rdf properties in graph
     *
     * @param \EasyRdf\Resource[]|null $filterResources if param specified, return only those properties that match the given resources
     * @return \SemanticTreehouse\OwlApi\Property[]
     */
    public function getProperties(?array $filterResources = null): array
    {
        if (isset($filterResources)) {
            return array_filter_values(
                array_map(fn(\EasyRdf\Resource $resource) => $this->properties[$resource->getUri()], $filterResources)
            );
        } else {
            return array_values($this->properties);
        }
    }

    /**
     * @return \SemanticTreehouse\OwlApi\Property[]
     */
    public function getPropertiesWithoutDomain(): array
    {
        return array_filter_values(
            $this->getProperties(),
            function (Property $property) {
                $domain = $property->getDomain();
                return is_null($domain) || $domain->shorten() === 'owl:Thing';
            }
        );
    }

    public function getClass(\EasyRdf\Resource $resource, bool $addIfNotExists = true): AClass
    {
        if (array_key_exists($resource->getUri(), $this->classes)) {
            return $this->classes[$resource->getUri()];
        } elseif ($addIfNotExists) {
            return $this->makeClass($resource);
        } else {
            throw new NotFoundException("Class not found");
        }
    }

    /**
     * Undocumented function
     *
     * @param string $uri
     * @return AClass
     */
    public function getClassByUri(string $uri): AClass
    {
        if (!array_key_exists($uri, $this->classes)) {
            throw new NotFoundException("Class with uri '{$uri}' not found");
        }

        return $this->classes[$uri];
    }

    protected function makeClass(\EasyRdf\Resource $resource): AClass
    {
        return $this->classes[$resource->getUri()] = new AClass($this, $resource);
    }

    public function makeClassWithUri(string $uri): AClass
    {
        return $this->makeClass($this->graph->resource($uri));
    }

    public function makeResource(string $uri): Resource
    {
        return $this->graph->resource($uri);
    }

    public function cacheWithHash(string $hash): void
    {
        $serializedPath = sys_get_temp_dir() . '/' . $hash . '.ser';

        file_put_contents($serializedPath, serialize($this));
    }

    public static function tryFromCache(string $hash): ?AGraph
    {
        $serializedPath = sys_get_temp_dir() . '/' . $hash . '.ser';

        if (file_exists($serializedPath)) {
            /** @var \SemanticTreehouse\OwlApi\AGraph $graph */
            return $graph = unserialize(file_get_contents($serializedPath));
        }
        return null;
    }
}
