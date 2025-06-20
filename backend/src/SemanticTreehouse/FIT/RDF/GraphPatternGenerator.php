<?php

namespace SemanticTreehouse\FIT\RDF;

use EasyRdf\Graph;
use EasyRdf\Resource;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Utils\EasyRdfHelper;

/**
 * Graph Pattern generator
 * Graph Patterns are very much like SPARQL Where Clauses, and can be used with the Knowledge Engine.
 * Rudimentary approach is to select all variables (resources and literals), and use only fixed values in message spec as fixed 'filters'.
 */
class GraphPatternGenerator
{
    public static string $namespace = 'http://example.com/ns#';
    public static string $prefix = 'ex';

    public static function fromMessageSpecification(MessageSpecification $msgSpec): string
    {
        // Add namespace prefixes
        $nsMap = $msgSpec->getNamespaces();
        $nsMap->addNamespace(self::$namespace, self::$prefix); // add namespace for example
        foreach ($nsMap as $prefix => $uri) {
            \EasyRdf\RdfNamespace::set($prefix, $uri);
        }
        $graph = new Graph(self::$namespace);
        // Recursively add sub-items
        self::addSubject($graph, $msgSpec->getRootElement());
        // NTriples facilitates regex processing
        $ntriples = $graph->serialise('ntriples');
        return self::convertNtriplesToGraphPattern($ntriples);
    }

    public static function addSubject(Graph $graph, ElementInterface $element): Resource
    {
        $subject = $graph->newBNode(
            $element->getType()->getUri() !== "" ? [$element->getType()->getUri()] : []
        );
        foreach (
            $element->getSubElements(
                orderBySeqNr: true,
                includeAttributes: true,
                includeInvisible: false,
                strictOnDuplicateNames: false, // for RDF we don't need to restrict duplicate element names, because we use the property URI
            ) as $subElement
        ) {
            // We include base datatype here, because custom datatype eg. GLN with base datatype string.
            if (!$subElement->isLeaf()) {
                // Sub is no leaf, blank node and carry on.
                $subject->addResource(
                    property: $subElement->getPropertyUri() ?? $subElement->getUri(),
                    resource2: self::addSubject($graph, $subElement),
                );
            } else {
                // Sub is primitive datatype and a leaf node
                $fixedValueKey = array_key_first($subElement->getAllowedValues());
                // If fixed value or allowedvalues length == 1 incude that value, otherwise placeholder
                if ($fixedValueKey === null) {
                    $value = "__PLACEHOLDER__";
                    $datatype = null;
                } else {
                    $value = $subElement->getAllowedValues()[$fixedValueKey];
                    // If base datatype is sub of primitve include it (for type casting the fixed value) otherwise null.
                    $datatype = $subElement->getType()->isPrimitiveDatatype(orSubclassOf: true) ?  $subElement->getType()->getXmlDatatypeUri() : null;
                }
                EasyRdfHelper::addLiteral(
                    resource: $subject,
                    property: $subElement->getPropertyUri() ?? $subElement->getUri(),
                    value: $value,
                    datatype: $datatype,
                );
            }
        }

        return $subject;
    }

    /**
     * This function takes custom n-triples text (With blank nodes and placeholders for literals)
     * and converts it into a graph pattern (where clause of SPARQL)
     */
    public static function convertNtriplesToGraphPattern(string $inputText): string
    {
        // Replace blank nodes and placeholder literals
        $blankNodeCounter = 0;
        $blankNodeMap = []; // Associative array to map blank node IDs to variable names
        
        // Replace blank nodes.
        $updatedTriples = preg_replace_callback(
            '/_:(\w+)/',
            function ($matches) use (&$blankNodeCounter, &$blankNodeMap) {
                $id = $matches[1];
                if (!isset($blankNodeMap[$id])) {
                    $blankNodeMap[$id] = '?' . self::getLiteralName($blankNodeCounter);
                    $blankNodeCounter++;
                }
                return $blankNodeMap[$id];
            },
            $inputText
        );

        $literalCounter = 0;
        // Replace placeholder literals and remove any language tags.
        return preg_replace_callback(
            '/"__PLACEHOLDER__"(@\w+)?/',
            function ($matches) use (&$literalCounter) {
                $var = '?literal-' . self::getLiteralName($literalCounter);
                $literalCounter++;
                return $var;
            },
            $updatedTriples
        );
    }

    /**
     * Function to create a string series from a non-negative integer of a,b,c,...aa,ab,ac,....ba,bb,bc,...
     */
    private static function getLiteralName(int $index): string
    {
        $letters = '';
        while ($index >= 0) {
            $letters = chr($index % 26 + 97) . $letters;
            $index = intval($index / 26) - 1;
        }
        return $letters;
    }
}
