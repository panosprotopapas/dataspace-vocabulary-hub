<?php

namespace SemanticTreehouse\FIT\RDF;

use SemanticTreehouse\SHACL\NodeShape;
use SemanticTreehouse\SHACL\PropertyShape;
use SemanticTreehouse\SHACL\ShapesGraph;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;

class ShaclGenerator
{
    public static function fromMessageSpecification(MessageSpecification $msgSpec): ShapesGraph
    {
        foreach ($msgSpec->getNamespaces() as $prefix => $uri) {
            \EasyRdf\RdfNamespace::set($prefix, $uri);
        }

        $shapesGraph = new ShapesGraph();

        // FIXME Prepare complex types and use them later on; same as with XSD/JSON schemas, we can
        // apply Russion doll vs Venetian blind approach here
        
        $nodeShape = self::makeNodeShape($shapesGraph, $msgSpec->getRootElement());
        $nodeShape->targetClass[] = $shapesGraph->makeRdfResource($msgSpec->getRootElement()->getType()->getUri());
        
        return $shapesGraph;
    }

    /**
     * Create SHACL NodeShape for given element definition
     */
    protected static function makeNodeShape(ShapesGraph $sg, ElementInterface $element): NodeShape
    {
        $nodeShape = new NodeShape(
            $sg,
            // $element->getClassUri() . '_' . $element->getId() // postfix with element id to prevent NodeShape overlap from elements that have the same classUri
            $sg->makeRdfResource(), // for now, use blank nodes for NodeShapes
        );

        $sg->addNodeShape($nodeShape);

        // If additional undefined properties / sub elements are allowed we mark the NodeShape as open (i.e. not closed)
        $nodeShape->closed = !$element->getAllowAdditionalProperties();

        if (!$element->isVisible()) {
            $nodeShape->deactivated = true;
            return $nodeShape; // return; don't process subelements
        }

        foreach (
            $element->getSubElements(
                strictOnDuplicateNames: false, // for RDF we don't need to restrict duplicate element names, because we use the property URI
            ) as $sub
        ) {
            $propertyShape = self::makePropertyShape($sg, $sub);
            $nodeShape->addPropertyShape($propertyShape);

            // Target is a node shape if element is not a leaf element
            // Recursion starts here
            if (!$sub->isLeaf()) {
                $targetNodeShape = ShaclGenerator::makeNodeShape($sg, $sub);
                $propertyShape->addNodeShape($targetNodeShape);
            }
        }

        return $nodeShape;
    }

    /**
     * Create SHACL PropertyShape for given element definition
     */
    protected static function makePropertyShape(ShapesGraph $sg, ElementInterface $element): PropertyShape
    {
        $shape = new PropertyShape($sg, $sg->makeRdfResource());

        $sg->addPropertyShape($shape);
        
        $shape->deactivated = !$element->isVisible();

        $shape->name = [$element->getName()];
        $shape->description = ($element->getDefinition() != null) ? [$element->getDefinition()] : [];
        $shape->order = $element->getSeqNr();

        $shape->usageNotes = $element->getUsageNotes();
        $shape->restrictionNotes = $element->getRestrictionNotes();
        
        $shape->path = $element->getPropertyUri();
        
        // We include base datatype.
        if ($element->getType()->getXmlDatatypeUri() !== null) {
            $shape->datatype = $sg->makeRdfResource($element->getType()->getXmlDatatypeUri());
        } else {
            $shape->addClass($element->getType()->getUri());
        }

        $shape->minCount = $element->getMinMultiplicity();
        $shape->maxCount = $element->getMaxMultiplicity();

        $shape->valueRestrictions = $element->getType()->getRestrictionSet();

        return $shape;
    }
}
