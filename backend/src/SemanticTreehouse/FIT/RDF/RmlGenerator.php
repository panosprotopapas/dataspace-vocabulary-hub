<?php

namespace SemanticTreehouse\FIT\RDF;

use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;

class RmlGenerator
{
    protected const SUPPORTED_QUERY_LANGUAGES = ['xml', 'json'];

    /**
     * The RDF graph that contains this RML specification
     *
     * @var \EasyRdf\Graph
     */
    protected $graph;

    /**
     * The message specification for which this RML specification contains a RDF mapping
     *
     * @var \SemanticTreehouse\Specification\MessageModel\MessageSpecification
     */
    protected $msgSpec;

    protected string $queryLanguage;

    protected function __construct(MessageSpecification $msgSpec, string $queryLanguage)
    {
        $this->msgSpec = $msgSpec;
        $this->queryLanguage = $queryLanguage;

        \EasyRdf\RdfNamespace::set('rml', 'http://semweb.mmlab.be/ns/rml#');
        \EasyRdf\RdfNamespace::set('rr', 'http://www.w3.org/ns/r2rml#');
        \EasyRdf\RdfNamespace::set('ql', 'http://semweb.mmlab.be/ns/ql#');
        \EasyRdf\RdfNamespace::setDefault('http://ns.semantic-treehouse.nl/rml#');

        foreach ($this->msgSpec->getNamespaces() as $prefix => $uri) {
            \EasyRdf\RdfNamespace::set($prefix, $uri);
        }

        $this->graph = new \EasyRdf\Graph();

        $this->createTriplesMap($this->msgSpec->getRootElement());
    }

    public static function fromMessageSpec(MessageSpecification $msgSpec, string $queryLanguage = 'xml'): self
    {
        // Check if query language is supported
        if (!in_array($queryLanguage, self::SUPPORTED_QUERY_LANGUAGES)) {
            throw new BadRequestException("Unsupported query language '{$queryLanguage}' for RML specification generator. Supported values are " . implode(',', self::SUPPORTED_QUERY_LANGUAGES));
        }
        
        return new RmlGenerator($msgSpec, $queryLanguage);
    }

    public function getGraph(): \EasyRdf\Graph
    {
        return $this->graph;
    }

    public function getSpecName(): string
    {
        return (string) $this->msgSpec->getModelVersion(); // uses __toString() function
    }

    protected function createTriplesMap(ElementInterface $element): \EasyRdf\Resource
    {
        $triplesMap = $this->graph->newBNode(['rr:TriplesMap']);
        $triplesMap->addResource('rml:logicalSource', $this->createLogicalSource($element));
        $triplesMap->addResource('rr:subjectMap', $this->createSubjecMap($element));
        
        foreach ($element->getSubElements() as $subElement) {
            $predicate = $subElement->getPropertyUri();
            if (is_null($predicate)) {
                $triplesMap->addLiteral('warning', "Cannot create predicate object map for '{$subElement->getPath()}': no property binded to this element", 'en');
            } else {
                $triplesMap->addResource('rr:predicateObjectMap', $this->createPredicateObjectcMap($predicate, $subElement));
            }
        }

        return $triplesMap;
    }

    protected function createLogicalSource(ElementInterface $element): \EasyRdf\Resource
    {
        // Determine rml:referenceFormulation, see: https://rml.io/specs/rml/#referenceFormulation
        switch ($this->queryLanguage) {
            case 'xml':
                $refFormulation = 'ql:XPath';
                break;
            case 'json':
                $refFormulation = 'ql:JSONPath';
                break;
            default:
                throw new ServerErrorException("Undefined rml:referenceFormulation value for queryLanguage '{$this->queryLanguage}'");
                break;
        }

        $logicalSource = $this->graph->newBNode();
        $logicalSource->addLiteral('rml:source', "data.{$this->queryLanguage}");
        $logicalSource->addResource('rml:referenceFormulation', $refFormulation);
        $logicalSource->addLiteral('rml:iterator', $this->getIteratorValue($element));

        return $logicalSource;
    }

    protected function createSubjecMap(ElementInterface $element): \EasyRdf\Resource
    {
        $subjectMap = $this->graph->newBNode();

        // TODO: for now we use a BlankNode for all created subjects. Check if a template is more appropriate for certain subject types
        $subjectMap->addResource('rr:termType', 'rr:BlankNode');

        /**
         * There is an issue with the to YARMMML converter for subject maps with termType rr:BlankNode
         * The workaround for rr:BlankNode is to set the rr:template to empty string
         * This will remove the subject map in the resulting YARRRML, which is semantically the same as a blank node
         */
        $subjectMap->addLiteral('rr:template', ''); // A template can create an individual using a templating syntax. E.g. "http://trans.example.com/stop/{/transport/bus/route/stop@id}"
        $subjectMap->addResource('rr:class', $element->getClassUri());

        return $subjectMap;
    }

    protected function createPredicateObjectcMap(string $predicate, ElementInterface $element): \EasyRdf\Resource
    {
        $predicateObjectMap = $this->graph->newBNode();
        $predicateObjectMap->addResource('rr:predicate', $predicate);
        $predicateObjectMap->addResource('rr:objectMap', $this->createObjectMap($element));

        return $predicateObjectMap;
    }

    protected function createObjectMap(ElementInterface $element): \EasyRdf\Resource
    {
        $objectMap = $this->graph->newBNode();

        if ($element->hasSubElements()) {
            $objectMap->addResource('rr:parentTriplesMap', $this->createTriplesMap($element));
            ## Add rr:joinCondition here. See issue #376 for explanation about why. https://ci.tno.nl/gitlab/T4SMM/T4SMM/issues/376
            $objectMap->addResource('rr:joinCondition', $this->createJoinCondition('.', '..'));
        } else {
            $objectMap->addLiteral('rml:reference', $element->getName());
        }
        // TODO: add type of data type?? not sure what I mean here

        return $objectMap;
    }

    protected function createJoinCondition(string $childReference, string $parentReference): \EasyRdf\Resource
    {
        $joinCondition = $this->graph->newBNode();
        $joinCondition->addLiteral('rr:child', $childReference);
        $joinCondition->addLiteral('rr:parent', $parentReference);

        return $joinCondition;
    }

    protected function getIteratorValue(ElementInterface $element): string
    {
        switch ($this->queryLanguage) {
            case 'xml':
                return $this->getXmlIteratorValue($element);
                break;
            case 'json':
                return $this->getJsonIteratorValue($element);
                break;
            default:
                throw new ServerErrorException("Iterator value method not implemented for query language '{$this->queryLanguage}'");
                break;
        }
    }

    protected function getXmlIteratorValue(ElementInterface $element): string
    {
        return '/' . $element->getPath();
    }

    protected function getJsonIteratorValue(ElementInterface $element): string
    {
        $parent = $element->getParentElement();
        
        // The JSONPath for the root element is '$'
        // NOTE! The element name is not included!
        if (is_null($parent)) {
            return '$';
        }

        $jsonPath = $this->getJsonIteratorValue($parent) . '.' . $element->getName();

        // Add '[*]' for elements with max multiplicity > 1 (i.e. arrays)
        $max = $element->getMaxMultiplicity();
        if (is_null($max) || $max > 1) {
            $jsonPath .= '[*]';
        }

        return $jsonPath;
    }
}
