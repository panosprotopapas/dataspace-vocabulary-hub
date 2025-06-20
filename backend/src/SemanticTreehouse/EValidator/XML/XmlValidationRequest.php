<?php

namespace SemanticTreehouse\EValidator\XML;

use DOMDocument;
use DOMXPath;

class XmlValidationRequest
{
    /**
     * Undocumented variable
     *
     * @var string
     */
    protected $xmlDocument;

    /**
     * Undocumented variable
     *
     * @var \DOMXPath|null
     */
    protected $domXPath = null;

    /**
     * Relative path to the XML schema
     * e.g. validator/xsd/UBL-2-1/ubl-order.xsd
     *
     * @var string|null
     */
    protected $schemaPath = null;

    /**
     * List of inline schematron rules sets to be validated
     *
     * @var \DOMDocument[]
     */
    protected $schematronRuleSets = [];

    /**
     * List of relative files paths to schematron files to be validated
     *
     * @var string[]
     */
    protected $schematronPaths = [];

    public function getXMLDocument(): string
    {
        return $this->xmlDocument;
    }

    public function setXMLDocument(string $xml)
    {
        $this->xmlDocument = $xml;
    }

    public function getDOMXPath(): DOMXPath
    {
        if (!isset($this->domXPath)) {
            $domDoc = new DOMDocument();
            $domDoc->loadXML($this->getXMLDocument());
            $this->domXPath = new DOMXPath($domDoc);
        }

        return $this->domXPath;
    }

    public function setSchemaPath(string $path)
    {
        $this->schemaPath = $path;
    }

    public function addSchematronRuleSet(DOMDocument $ruleSet)
    {
        $this->schematronRuleSets[] = $ruleSet;
    }

    public function addSchematronPath(string $path)
    {
        $this->schematronPaths[] = $path;
    }

    /**
     * Serialize the ValidationRequest acoording to the eValiJava API
     *
     * In case the object in serialized for logging purposes, the message to be validated is shortened because
     * it can contain sensitive data and can be quite large
     *
     * @param boolean $forLogging determines is the ValidationRequest is serialized for logging purposes
     */
    public function toXML(bool $forLogging = false): string
    {
        $xml = new DOMDocument('1.0', 'utf-8');
        
        $elm_validationRequest = $xml->appendChild($xml->createElement('ValidationRequest'));

        // Add <XMLDocument> element containing the xml that must be validated
        // Use CDATA because it's xml in xml
        $elm_xmlDocument = $elm_validationRequest->appendChild($xml->createElement('XMLDocument'));
        $elm_xmlDocument->appendChild($xml->createCDATASection(
            // For logging purposes, only use the first 100 chars of the document
            $forLogging ? mb_strcut($this->xmlDocument, 0, 100) . '...' : $this->xmlDocument
        ));

        // Add <SchemaPath> element
        if (!is_null($this->schemaPath)) {
            $elm_validationRequest->appendChild($xml->createElement('SchemaPath', $this->schemaPath));
        }

        // Add <SchematronPaths> element
        $schematronPaths = $elm_validationRequest->appendChild($xml->createElement('SchematronPaths'));
        foreach ($this->schematronPaths as $value) {
            $schematronPaths->appendChild($xml->createElement('SchematronPath', $value));
        }

        // Add <SchematronRuleSets> element
        $ruleSets = $elm_validationRequest->appendChild($xml->createElement('SchematronRuleSets'));
        foreach ($this->schematronRuleSets as $domDocument) {
            $elm_ruleSet = $ruleSets->appendChild($xml->createElement('SchematronRuleSet'));
            $elm_ruleSet->appendChild($xml->createCDATASection($domDocument->saveXML()));
        }

        return $xml->saveXML();
    }
}
