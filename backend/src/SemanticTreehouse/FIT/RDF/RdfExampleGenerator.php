<?php

namespace SemanticTreehouse\FIT\RDF;

use EasyRdf\Graph;
use EasyRdf\Resource;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Utils\EasyRdfHelper;

/**
 * RDF example generator
 */
class RdfExampleGenerator
{
    public static string $namespace = 'http://example.com/ns#';
    public static string $prefix = 'ex';

    public static function fromMessageSpecification(MessageSpecification $msgSpec): Graph
    {
        // Add namespace prefixes
        $nsMap = $msgSpec->getNamespaces();
        $nsMap->addNamespace(self::$namespace, self::$prefix); // add namespace for example
        foreach ($nsMap as $prefix => $uri) {
            \EasyRdf\RdfNamespace::set($prefix, $uri);
        }

        $graph = new Graph(self::$namespace);

        self::addSubject($graph, $msgSpec->getRootElement());

        return $graph;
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
            if ($subElement->isLeaf() && $subElement->getType()->isPrimitiveDatatype(orSubclassOf: true)) {
                EasyRdfHelper::addLiteral(
                    resource: $subject,
                    property: $subElement->getPropertyUri() ?? $subElement->getUri(),
                    value: $subElement->getExampleValue(),
                    datatype: $subElement->getType()->getXmlDatatypeUri(),
                );
            } elseif ($subElement->isLeaf()) {
                $exampleValue = $subElement->getExampleValue() ?? $graph->newBNode(
                    $subElement->getType()->getUri() !== "" ? [$subElement->getType()->getUri()] : []
                );
                $subject->addResource(
                    property: $subElement->getPropertyUri() ?? $subElement->getUri(),
                    resource2: $exampleValue,
                );
            } else {
                $subject->addResource(
                    property: $subElement->getPropertyUri() ?? $subElement->getUri(),
                    resource2: self::addSubject($graph, $subElement),
                );
            }
        }

        return $subject;
    }
}
