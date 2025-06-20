<?php

namespace SemanticTreehouse\EValidator\XML;

use DOMDocument;
use DOMNode;
use DOMXPath;
use SemanticTreehouse\EValidator\Exception\XmlLibException;
use SemanticTreehouse\EValidator\Response\FormatError;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\EValidator\SVRL\FailedAssert;
use SemanticTreehouse\EValidator\SVRL\FiredRule;
use SemanticTreehouse\EValidator\SVRL\Report;
use SemanticTreehouse\Exception\ServerErrorException;
use SimpleXMLElement;

class XmlValidationResponse
{
    /**
     * The validation request for which this response was returned
     *
     * @var \SemanticTreehouse\EValidator\XML\XmlValidationRequest
     */
    protected $request;

    /**
     * Undocumented variable
     *
     * @var bool
     */
    public $xmlWellformed;

    /**
     * Undocumented variable
     *
     * @var bool|null
     */
    public $schemaValid;

    /**
     * Undocumented variable
     *
     * @var bool|null
     */
    public $businessRulesValid;

    /**
     * Undocumented variable
     *
     * @var FormatError[] $xmlErrors
     */
    public array $xmlErrors = [];

    /**
     * Undocumented variable
     *
     * @var FormatError[] $schemaErrors
     */
    public array $schemaErrors = [];

    /**
     * Undocumented variable
     *
     * @var \SemanticTreehouse\EValidator\SVRL\Report[]
     */
    public $svrlReports = [];

    public function __construct(XmlValidationRequest $request)
    {
        $this->request = $request;
    }

    public function toClientValidationResponse(): ValidationResponse
    {
        // Merge failed rules (i.e. fired rules with failed asserts) from list of svrl reports
        $failedRules = [];
        $svrlReportXmls = [];
        foreach ($this->svrlReports as $report) {
            $svrlReportXmls[] = $report->getSvrlReport()->saveXML();
            $failedRules = array_merge(
                $failedRules,
                $report->getFailedRules()
            );
        }

        // Convert to data format for UI
        $businessRuleReports = [];
        foreach ($failedRules as $rule) {
            /** @var \SemanticTreehouse\EValidator\SVRL\FiredRule $rule */
            $flagGroup = ValidationResponse::mappingLogLevels()[$rule->getFlag()]; // group fired rules by their flag
            $businessRuleReports[$flagGroup][] = $this->convertFailedRule($rule);
        }

        return new ValidationResponse(
            $this->xmlWellformed,
            $this->schemaValid,
            $this->businessRulesValid,
            syntaxErrors: [
                'error' => $this->xmlErrors,
                'warning' => [] // not yet in use. All errors are reported as 'error'
            ],
            schemaErrors: [
                'error' => $this->schemaErrors,
                'warning' => []  // not yet in use. All errors are reported as 'error'
            ],
            businessRulesReport: $businessRuleReports,
            svrlReports: $svrlReportXmls,
        );
    }

    protected function convertFailedRule(FiredRule $rule): array
    {
        return [
            'ruleId'        => $rule->id,
            'context'       => $rule->context,
            'count'         => count($rule->getFailedAsserts()),
            'violations'    => array_map(
                function (FailedAssert $failedAssert) {
                    return $this->convertFailedAssert($failedAssert, true);
                },
                array_slice($rule->getFailedAsserts(), 0, 5) // take first 5 failed asserts
            )
        ];
    }

    protected function convertFailedAssert(FailedAssert $assert, bool $addSnippet = false): array
    {
        if ($addSnippet && !is_null($assert->location)) {
            $domXPath = $this->request->getDOMXPath();
            foreach ($domXPath->query($assert->location) as $node) {
                /** @var \DOMNode $node */
                // Query xml snippet of the validated xml document this failed assert is about
                $assert->xmlSnippet = $domXPath->document->saveXML($node);
                $assert->lineNr = $node->getLineNo();
            }
        }

        // Prevent xml snippets that are too large to display/render quickly in the frontend
        // Number of chars > 100k or number of lines > 10k
        if (strlen($assert->xmlSnippet) > 100000 || substr_count($assert->xmlSnippet, "\n") > 10000) {
            $assert->xmlSnippet = '<!-- Not showing XML snippet because it is too large -->';
            $assert->lineNr = 1;
        }

        return [
            'fpi'        => $assert->fpi,
            'flag'       => $assert->flag,
            'location'   => $assert->location,
            'test'       => $assert->test,
            'message'    => $assert->txt,
            'xml'        => $assert->xmlSnippet,
            'lineNr'     => $assert->lineNr,
            'see'        => $assert->see
        ];
    }

    protected static function boolFromValue(?DOMNode $node = null): ?bool
    {
        if (is_null($node)) {
            throw new ServerErrorException("Expected argument of type Node, but received null");
        }

        switch ($node->nodeValue) {
            case '':
                return null;
            case 'false':
                return false;
            case 'true':
                return true;
            default:
                throw new ServerErrorException("Unexpected value in node {$node->getNodePath()}. Expected: '', 'false' or 'true'. Received: '{$node->nodeValue}'");
        }
    }

    public static function fromXmlString(string $xmlString, XmlValidationRequest $request): XmlValidationResponse
    {
        $response = new XmlValidationResponse($request);

        libxml_use_internal_errors(true); // Enable user error handling

        $xmlResponse = new DOMDocument();
        $xmlResponse->loadXML($xmlString);
        $xpath = new DOMXPath($xmlResponse);
        $xpath->registerNamespace('svrl', 'http://purl.oclc.org/dsdl/svrl');

        // Validate if xmlResponse complies to ValidationResponse schema
        // FIXME: change multiplicity of element <schematron-output> back to 1..n when @JP has solved this in the eValidator response
        $valid = $xmlResponse->schemaValidate(__DIR__ . '/resources/validation-response.xsd');

        if (!$valid) {
            try {
                throw new XmlLibException(libxml_get_errors()); // Convert libxml_errors in propert Exceptions
            } catch (XmlLibException $e) {
                throw new ServerErrorException("Error while parsing validation response from validator", previous: $e);
            }
        }

        $rootNode = $xmlResponse->documentElement;

        // Basic validation output
        $response->xmlWellformed = self::boolFromValue($rootNode->getElementsByTagName('XMLWellformed')->item(0));
        $response->schemaValid = self::boolFromValue($rootNode->getElementsByTagName('SchemaValid')->item(0));
        $response->businessRulesValid = self::boolFromValue($rootNode->getElementsByTagName('BusinessRulesValid')->item(0));

        // Original xml message that is validated
        $validatedXMLMessage = $response->xmlWellformed ? new SimpleXMLElement($request->getXMLDocument()) : null;
        
        // XML errors
        $errors = $xpath->query('/ValidationResponse/XMLErrors/XMLError');
        foreach ($errors as $error) {
            $response->xmlErrors[] = FormatError::fromDOMNode($error, $validatedXMLMessage);
        }

        // Schema errors
        $schemaErrors = $xpath->query('/ValidationResponse/SchemaErrors/XMLError');
        foreach ($schemaErrors as $error) {
            $response->schemaErrors[] = FormatError::fromDOMNode($error, $validatedXMLMessage);
        }

        // Schematron validation result
        $svrlReports = $xpath->query('/ValidationResponse/SVRLReports/svrl:schematron-output');
        foreach ($svrlReports as $report) {
            $response->svrlReports[] = Report::fromDOMNode($report);
        }

        return $response;
    }
}
