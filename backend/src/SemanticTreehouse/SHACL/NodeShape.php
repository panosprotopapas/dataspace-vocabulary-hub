<?php

namespace SemanticTreehouse\SHACL;

use EasyRdf\Graph;
use EasyRdf\Resource;
use SemanticTreehouse\Utils\EasyRdfHelper;

use function SemanticTreehouse\Utils\array_filter_values;

/**
 * sh:NodeShape
 *
 * A node shape is a shape in the shapes graph that is not the subject of a triple with sh:path as its
 * predicate. It is recommended, but not required, for a node shape to be declared as a SHACL instance of
 * sh:NodeShape. SHACL instances of sh:NodeShape cannot have a value for the property sh:path.
 *
 * Informally, node shapes specify constraints that need to be met with respect to focus nodes. In contrast to
 * property shapes they primarily apply to the focus node itself, not to its property values.
 */
class NodeShape extends Shape
{
    /**
     * sh:property
     *
     * A property shape that all value nodes need to have. Each value of sh:property in a shape
     * must be a well-formed property shape.
     *
     * @var \SemanticTreehouse\SHACL\PropertyShape[]
     */
    protected array $property = [];

    /**
     * sh:closed
     *
     * The RDF data model offers a huge amount of flexibility. Any node can in principle have values
     * for any property. However, in some cases it makes sense to specify conditions on which properties
     * can be applied to nodes. The SHACL Core language includes a property called sh:closed that can be
     * used to specify the condition that each value node has values only for those properties that have
     * been explicitly enumerated via the property shapes specified for the shape via sh:property.
     */
    public bool $closed = false;

    // Use the fromElement or fromResource builders
    public function __construct(ShapesGraph $shapesGraph, string $uri)
    {
        parent::__construct($shapesGraph, $uri);
    }

    /**
     * @return \SemanticTreehouse\SHACL\PropertyShape[]
     */
    public function getPropertyShapes(): array
    {
        return array_filter_values(
            $this->property,
            fn (PropertyShape $shape) => !$shape->deactivated // shape must not be deactivated
        );
    }

    public function addPropertyShape(PropertyShape $shape): void
    {
        $this->property[] = $shape;
    }

    public function toRdfResource(Graph $graph): Resource
    {
        $shape = $this->makeRdfResource($graph, ['sh:NodeShape']);

        foreach ($this->property as $propertyShape) {
            $shape->addResource('sh:property', $propertyShape->uri);
        }
        
        EasyRdfHelper::addLiteral($shape, 'sh:closed', $this->closed);

        return $shape;
    }

    public static function fromRdfResource(ShapesGraph $sg, Resource $resource): NodeShape
    {
        $nodeShape = new self($sg, $resource->getUri());
        $nodeShape->enrichFromRdfResource($resource);
        $nodeShape->property = array_map(
            fn (Resource $resource) => $sg->getPropertyShape($resource),
            $resource->allResources('sh:property')
        );
        $nodeShape->closed = $resource->getLiteral('sh:closed')?->getValue() === 'true';
        return $nodeShape;
    }
}
