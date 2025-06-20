<?php

namespace SemanticTreehouse\FIT\JSON;

use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use stdClass;

/**
 * JSON example generator
 */
class JsonExampleGenerator
{
    public static function fromMessageSpecification(MessageSpecification $msgSpec): array | stdClass
    {
        /* '$schema' => $ns . $msgSpec->getRootElement()->getName()
        * Unfortunately we can't reference the json schema in the example document.
        * Also no comment is allowed to indicate the root level element's name.
        * This should be IMHO but is not allowed in the spec, for documents.
        * $schema is used in schemas not in document instances.
        */
        $node = self::makeNode($msgSpec->getRootElement());

        if (!is_array($node) && !is_object($node)) {
            throw new BadRequestException("Cannot create json document because root node is not an array nor object");
        }

        return $node;
    }

    public static function makeNode(ElementInterface $element): mixed
    {
        // Simple type if element is a leaf node with max multiplicity <= 1
        if ($element->isLeaf()) {
            $node = $element->getExampleValue() ?? new \stdClass();
            
        // Non-leaf nodes have subelements
        } else {
            $node = new stdClass();
            self::appendSubElements($node, $element);
        }

        if ($element->getMaxMultiplicity() !== null && $element->getMaxMultiplicity() <= 1) {
            return $node;
        }
        // Wrap array if max multiplicity > 1
        // number of items is never 0, but may need to be more due to minItems constraint.
        $numberOfItems = max(1, $element->getMinMultiplicity());
        return array_fill(0, $numberOfItems, $node);
    }

    public static function appendSubElements(stdClass $node, ElementInterface $element): stdClass
    {
        // // Add attributes and sub elements
        foreach ($element->getSubElements(true) as $subElement) {
            // Skip sub elements with maximum multiplicity of 0 (i.e. forbidden)
            if ($subElement->getMaxMultiplicity() === 0) {
                continue;
            }

            // Handle attributes
            if ($subElement->isAttribute()) {
                $node->{$subElement->getName()} = $subElement->getExampleValue();
            
            // Handle sub elements
            } else {
                $value = self::makeNode($subElement);
                $node->{$subElement->getName()} = $value;
            }
        }
        return $node;
    }
}
