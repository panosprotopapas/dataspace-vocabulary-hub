<?php

namespace SemanticTreehouse\SHACL;

use EasyRdf\Graph;
use EasyRdf\Resource;
use SemanticTreehouse\Exception\UnsupportedException;
use SemanticTreehouse\OwlApi\AClass;

use function SemanticTreehouse\Utils\array_filter_values;
use function SemanticTreehouse\Utils\flatmap;

/**
 * A shapes graph is an RDF graph containing zero or more shapes that is passed into a SHACL validation
 * process so that a data graph can be validated against the shapes.
 *
 * Shapes graphs can be reusable validation modules that can be cross-referenced with the predicate owl:imports.
 * As a pre-validation step, SHACL processors should extend the originally provided shapes graph by transitively
 * following and importing all referenced shapes graphs through the owl:imports predicate. The resulting graph
 * forms the input shapes graph for validation and must not be further modified during the validation process.
 *
 * In addition to shape declarations, the shapes graph may contain additional information for the SHACL processor
 * such as sh:entailment statements.
 */
class ShapesGraph
{
    protected Graph $rdfGraph;

    /**
     * @var array<string,\SemanticTreehouse\SHACL\PropertyShape>
     */
    protected array $propertyShapes = [];

    /**
     * @var array<string,\SemanticTreehouse\SHACL\NodeShape>
     */
    protected array $nodeShapes = [];

    public function __construct(?Graph $rdfGraph = null)
    {
        \EasyRdf\RdfNamespace::set('sh', 'http://www.w3.org/ns/shacl#');

        $this->rdfGraph = $rdfGraph ?? new Graph();
    }

    public function makeRdfResource(?string $uri = null): Resource
    {
        return is_null($uri) ? $this->rdfGraph->newBNode() : $this->rdfGraph->resource($uri);
    }

    public function toRdfGraph(): Graph
    {
        // TODO: replace by new Graph(). Currently not possible yet, because EasyRdf doesn't handle
        // merging/linking two graphs correctly. E.g. blankNodes are not unique, for each graph they
        // start from _:genid1, which causing incorrect output. For now, we need to have a single
        // graph in our code.
        // $graph = new Graph();
        $graph = $this->rdfGraph;

        // Serialize Property and Node shapes to RDF Graph
        foreach ($this->propertyShapes as $shape) {
            $shape->toRdfResource($graph);
        }

        foreach ($this->nodeShapes as $shape) {
            $shape->toRdfResource($graph);
        }
        
        return $graph;
    }

    public function addNodeShape(NodeShape $shape): void
    {
        $this->nodeShapes[$shape->uri] = $shape;
    }

    public function addPropertyShape(PropertyShape $shape): void
    {
        $this->propertyShapes[$shape->uri] = $shape;
    }

    public function getPropertyShape(Resource $resource): PropertyShape
    {
        $uri = $resource->getUri();

        if (array_key_exists($uri, $this->propertyShapes)) {
            return $this->propertyShapes[$uri];
        }

        return $this->propertyShapes[$uri] = PropertyShape::fromRdfResource($this, $resource);
    }

    /**
     * @return array<PropertyShape>
     */
    public function getPropertyShapesThatTargetSubjectsOf(Resource $property): array
    {
        /** @var array<\SemanticTreehouse\SHACL\PropertyShape> $shapes */
        $shapes = flatmap(
            function (Resource $resource) {
                $shape = $this->makeShape($resource);

                if ($shape instanceof PropertyShape) {
                    return [$shape];
                } elseif ($shape instanceof NodeShape) {
                    return $shape->getPropertyShapes();
                } else {
                    throw new UnsupportedException('At this point shape must be either instanceof PropertyShape or NodeShape');
                }
            },
            $this->rdfGraph->resourcesMatching('sh:targetSubjectsOf', $property)
        );

        return array_filter_values(
            array_unique($shapes, SORT_REGULAR), // SORT_REGULAR: compare items as they are (don't convert to string)
            fn (PropertyShape $shape) => !$shape->deactivated // shape must not be deactivated
        );
    }

    public function getNodeShape(Resource $resource): NodeShape
    {
        $uri = $resource->getUri();

        if (array_key_exists($uri, $this->nodeShapes)) {
            return $this->nodeShapes[$uri];
        }

        return $this->nodeShapes[$uri] = NodeShape::fromRdfResource($this, $resource);
    }

    /**
     * Return property shapes that target a specific class directly
     *
     * @return array<PropertyShape>
     */
    public function getPropertyShapesForClass(Resource $class): array
    {
        $shapeResources = $this->getShapesForClass($class);
        $propShapes = array_filter($shapeResources, fn (Shape $shape) => $shape instanceof PropertyShape);
        return $propShapes; // @phan-suppress-current-line PhanTypeMismatchReturn
    }

    /**
     * Return node shapes that target a specific class directly
     *
     * @return array<NodeShape>
     */
    public function getNodeShapesForClass(Resource $class): array
    {
        $shapeResources = $this->getShapesForClass($class);
        $nodeShapes = array_filter($shapeResources, fn (Shape $shape) => $shape instanceof NodeShape);
        return $nodeShapes; // @phan-suppress-current-line PhanTypeMismatchReturn
    }

    /**
     * Return shapes that target a specific class directly
     *
     * TODO: check if information is collected from the right/correct Rdf Graph; the $allClasses is constructured
     * using the $class (which may reside in a different graph then $this->rdfGraph), the $shapeResources are
     * gathered from $this->rdfGraph.
     *
     * @return array<Shape>
     */
    protected function getShapesForClass(Resource $class): array
    {
        // Class itself + all transitive super classes
        $allClasses = [$class, ...AClass::getSuperClassesOf($class, true)];

        $shapeResources = [];
        foreach ($allClasses as $classResource) {
            // sh:targetClass (see: https://www.w3.org/TR/shacl/#targetClass)
            $shapeResources = array_merge($shapeResources, $this->rdfGraph->resourcesMatching('sh:targetClass', $classResource));

            // Implicit targetClass (see: https://www.w3.org/TR/shacl/#syntax-rule-implicit-targetClass-nodeKind)
            if ($classResource->isA('sh:NodeShape') || $classResource->isA('sh:PropertyShape')) {
                $shapeResources[] = $classResource;
            }

            /* NOTE on other SHACL target declarations (https://www.w3.org/TR/shacl/#targets)
             *
             * You may think that target declarations using sh:targetSubjectsOf and sh:targetObjectsOf must
             * be added here to determine shapes for a class. This is however not possible, because such shapes
             * target the use of a property and we don't have the properties here in this method.
             * Instead, you'll find seperate methods that use sh:targetSubjectsOf and sh:targetObjectsOf to
             * get shapes with a property as input parameter.
             */
        }

        return array_filter_values(
            array_map(
                fn (Resource $resource) => $this->makeShape($resource),
                $shapeResources
            ),
            fn (NodeShape|PropertyShape $shape) => !$shape->deactivated // shape must not be deactivated
        );
    }

    protected function makeShape(Resource $shapeResource): NodeShape|PropertyShape
    {
        // Explicitly a sh:NodeShape
        if ($shapeResource->isA('sh:NodeShape')) {
            return $this->getNodeShape($shapeResource);
        }

        // Explicitly a sh:PropertyShape
        if ($shapeResource->isA('sh:PropertyShape')) {
            return $this->getPropertyShape($shapeResource);
        }

        // Is subject of a triple that has sh:path as its predicate
        if ($shapeResource->hasProperty('sh:path')) {
            return $this->getPropertyShape($shapeResource);
        }

        throw new UnsupportedException("Cannot determine type of SHACL shape. Specify sh:NodeShape or sh:PropertyShape for '{$shapeResource->getUri()}'");
    }
}
