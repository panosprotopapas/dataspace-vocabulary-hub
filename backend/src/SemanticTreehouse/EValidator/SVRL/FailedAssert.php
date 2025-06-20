<?php

namespace SemanticTreehouse\EValidator\SVRL;

use Ampersand\Log\Logger;
use DOMNode;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\EValidator\XML\XPathHelper;
use SemanticTreehouse\Exception\ServerErrorException;

class FailedAssert
{
    /**
     * Rule of which this failed assert is part of
     *
     * @var \SemanticTreehouse\EValidator\SVRL\FiredRule
     */
    public $rule;

    public $txt;

    public ?string $location = null;

    public $test;

    public $flag;

    public $see;

    /**
     * Formal public identifier
     *
     * @var string
     */
    public $fpi;

    /**
     * Part of the validated XML document this failed assert is about
     *
     * @var string
     */
    public $xmlSnippet;

    /**
     * The line number in the validated XML document where the $xmlSnippet starts
     *
     * @var int
     */
    public $lineNr;

    public static function fromDOMNode(DOMNode $node, FiredRule $rule): FailedAssert
    {
        $failedAssert = new FailedAssert();
        $failedAssert->rule = $rule;

        // Process attributes
        foreach ($node->attributes as $attribute) {
            /** @var \DOMNode $attribute */
            switch ($attribute->nodeName) {
                case 'location':
                    $location = $attribute->nodeValue;
                    if (is_null($location)) {
                        break;
                    }

                    // Check-fix XPath expression
                    if (!XPathHelper::validateXPathExpression($location)) {
                        // Try to fix expression
                        $location = XPathHelper::convertToXPath10($location);

                        // Check again
                        if (!XPathHelper::validateXPathExpression($location)) {
                            Logger::getLogger('EVALIDATOR')->warning("Invalid XPath 1.0 expression for failed assert location: '{$location}'");
                        }
                    }
                    $failedAssert->location = $location;
                    break;
                case 'test':
                    $failedAssert->test = $attribute->nodeValue;
                    break;
                case 'flag':
                    $flag = $attribute->nodeValue;
                    if (!array_key_exists($flag, ValidationResponse::mappingLogLevels())) {
                        throw new ServerErrorException("Unsupported flag '{$flag}' for failed assert '{$node->getNodePath()}'. Allowed flags: " . implode(' ', array_keys(ValidationResponse::mappingLogLevels())));
                    }
                    $failedAssert->flag = $flag;
                    break;
                case 'see':
                    $failedAssert->see = $attribute->nodeValue;
                    break;
                case 'fpi':
                    $failedAssert->fpi = $attribute->nodeValue;
                    break;
                default:
                    # code...
                    break;
            }
        }

        // Set flag when not explicitly set above
        if (!isset($failedAssert->flag)) {
            $failedAssert->flag = $rule->flag ?? 'error'; // Use flag set on the rule, fallback to 'error' as default
        }

        // Process child elements
        foreach ($node->childNodes as $child) {
            /** @var \DOMNode $child */
            switch ($child->localName) {
                case 'text':
                    $failedAssert->txt = $child->nodeValue;
                    break;
                default:
                    # code...
                    break;
            }
        }

        return $failedAssert;
    }
}
