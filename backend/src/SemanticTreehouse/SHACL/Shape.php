<?php

namespace SemanticTreehouse\SHACL;

use EasyRdf\Graph;
use EasyRdf\Resource;
use SemanticTreehouse\SHACL\ShapesGraph;
use SemanticTreehouse\Utils\EasyRdfHelper;

/**
 * sh:Shape
 *
 * Note that the definition above does not include all of the syntax rules of well-formed shapes. Those are found
 * throughout the document and summarized in Appendix B. Summary of SHACL Syntax Rules. For example,
 * shapes that have literals as values for sh:targetClass are ill-formed.
 *
 * Informally, a shape determines how to validate a focus node based on the values of properties and other
 * characteristics of the focus node. For example, shapes can declare the condition that a focus node be an IRI or
 * that a focus node has a particular value for a property and also a minimum number of values for the property.
 *
 * The SHACL Core language defines two types of shapes:
 *  * shapes about the focus node itself, called node shapes
 *  * shapes about the values of a particular property or path for the focus node, called property shapes
 *
 * sh:Shape is the SHACL superclass of those two shape types in the SHACL vocabulary. Its subclasses
 * sh:NodeShape and sh:PropertyShape can be used as SHACL type of node and property shapes, respectively.
 */
abstract class Shape
{
    /**
     * @var \EasyRdf\Resource[]
     */
    public array $targetClass = [];

    /**
     * @var \EasyRdf\Resource|\EasyRdf\Literal[]
     */
    public array $targetNode = [];

    /**
     * @var \EasyRdf\Resource[]
     */
    public array $targetObjectsOf = [];

    /**
     * @var \EasyRdf\Resource[]
     */
    public array $targetSubjectsOf = [];

    public bool $deactivated = false;

    protected function __construct(protected ShapesGraph $shapesGraph, public string $uri)
    {
    }

    protected function enrichFromRdfResource(Resource $resource)
    {
        $this->targetClass = $resource->allResources('sh:targetClass');
        $this->targetNode = $resource->allResources('sh:targetNode');
        $this->targetObjectsOf = $resource->allResources('sh:targetObjectsOf');
        $this->targetSubjectsOf = $resource->allResources('sh:targetSubjectsOf');
        $this->deactivated = $resource->getLiteral('sh:deactivated')?->getValue() === 'true';
    }

    protected function makeRdfResource(Graph $graph, array $types): Resource
    {
        $shape = $graph->resource($this->uri, $types);

        array_walk($this->targetClass, fn (Resource $resource) => $shape->addResource('sh:targetClass', $resource));
        array_walk($this->targetNode, fn (Resource $resource) => $shape->addResource('sh:targetNode', $resource));
        array_walk($this->targetObjectsOf, fn (Resource $resource) => $shape->addResource('sh:targetObjectsOf', $resource));
        array_walk($this->targetSubjectsOf, fn (Resource $resource) => $shape->addResource('sh:targetSubjectsOf', $resource));
        
        // Activated is the default, so only add sh:deactivated when the shape is deactivated
        if ($this->deactivated) {
            EasyRdfHelper::addLiteral($shape, 'sh:deactivated', $this->deactivated);
        }

        return $shape;
    }
}
