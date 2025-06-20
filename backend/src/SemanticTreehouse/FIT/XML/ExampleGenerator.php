<?php

namespace SemanticTreehouse\FIT\XML;

use DOMDocument;
use DOMElement;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;

/**
 * XML Schema (XSD) according to v1.0 specification
 * http://www.w3.org/2001/XMLSchema
 */
class ExampleGenerator
{
    public static function fromMessageSpecification(MessageSpecification $msgSpec): DOMDocument
    {
        // First parameter sets the the XML version!
        $exampleDoc = new DOMDocument('1.0', 'UTF-8');
        $element = $msgSpec->getRootElement();

        // Root elements with multiplity > 1 are wrapped. See comment in XSD generator
        $multMax = $element->getMaxMultiplicity();
        $wrapRootElement = is_null($multMax) || $multMax > 1;
        $rootElementName = $wrapRootElement ? $element->getName() . SchemaGenerator::ARRAY_WRAPPER_POSTFIX : $element->getName();

        // Use createElement() for root node instead of createElementNS() because we don't want a qualified name, like e.g. <ns0:root>
        $rootNode = $exampleDoc->createElement($rootElementName);
        $exampleDoc->appendChild($rootNode);
        
        // Add default namespace
        $rootNode->setAttribute('xmlns', $msgSpec->defaultNamespace);

        // Add namespace prefixes
        foreach ($msgSpec->getNamespaces() as $prefix => $uri) {
            $rootNode->setAttribute("xmlns:{$prefix}", $uri);
        }

        // Fill in the rest of the example: add attributes and sub elements
        if ($wrapRootElement) {
            // Add the root element as first sub element
            self::apppendSubElements($exampleDoc, $rootNode, [$element]);
        } else {
            self::apppendSubElements($exampleDoc, $rootNode, $element->getSubElements(true));
        }

        return $exampleDoc;
    }

    public static function makeElement(DOMDocument $dom, ElementInterface $element): DOMElement
    {
        $nodeValue = !$element->hasSubElements(false) ? self::toString($element->getExampleValue()) : null;

        if ($dom->isDefaultNamespace($element->getNamespaceUri())) {
            return $dom->createElement($element->getName(), $nodeValue);
        } else {
            return $dom->createElementNS($element->getNamespaceUri(), $element->getQualifiedName(), $nodeValue);
        }
    }

    /**
     * @param DOMDocument $dom
     * @param DOMElement $node
     * @param \SemanticTreehouse\Specification\MessageModel\ElementInterface[] $subElements
     * @return DOMElement
     */
    public static function apppendSubElements(DOMDocument $dom, DOMElement $node, array $subElements): DOMElement
    {
        // Add attributes and sub elements
        foreach ($subElements as $subElement) {
            // Skip sub elements and attributes with maximum multiplicity of 0 (i.e. forbidden)
            if ($subElement->getMaxMultiplicity() === 0) {
                continue;
            }

            // Handle attributes
            if ($subElement->isAttribute()) {
                $node->setAttribute($subElement->getName(), self::toString($subElement->getExampleValue()));
            
            // Handle sub elements
            } else {
                // Repeat until min multiplicity is met.
                $numberOfItems = max(1, $subElement->getMinMultiplicity());
                for ($i = 0; $i < $numberOfItems; $i++) {
                    $sub = self::makeElement($dom, $subElement);
                    $node->appendChild($sub);
                    self::apppendSubElements($dom, $sub, $subElement->getSubElements(true));
                }
            }
        }

        return $node;
    }

    /**
     * Specific function to cast PHP datatypes to string to be used in XML instance documents
     */
    protected static function toString(mixed $value): string
    {
        return match (gettype($value)) {
            "boolean"  => $value ? 'true' : 'false',
            "integer"  => (string) $value,
            "double"   => (string) $value, // for historical reasons "double" is returned in case of a float, and not simply "float"
            "string"   => (string) $value,
            "array"    => (string) $value,
            "object"   => (string) $value,
            "resource" => (string) $value,
            "resource (closed)" => (string) $value, // as of PHP 7.2.0
            "NULL"     => (string) $value,
            "unknown type" => (string) $value,
        };
    }
}
