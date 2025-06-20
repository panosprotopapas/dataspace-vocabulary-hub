<?php

namespace SemanticTreehouse\EValidator\SVRL;

use DOMNode;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\Exception\ServerErrorException;

class FiredRule
{
    public ?string $id = null;

    public ?string $context = null;

    public ?string $flag = null;

    /**
     * A List of all failed asserts for this fired rule.
     *
     * @var \SemanticTreehouse\EValidator\SVRL\FailedAssert[]
     */
    protected $failedAsserts = [];

    public static function fromDOMNode(DOMNode $node): FiredRule
    {
        $firedRule = new FiredRule();

        // Process attributes
        foreach ($node->attributes as $attribute) {
            /** @var \DOMNode $attribute */
            switch ($attribute->nodeName) {
                case 'id':
                    $firedRule->id = $attribute->nodeValue;
                    break;
                case 'context':
                    $firedRule->context = $attribute->nodeValue;
                    break;
                case 'flag':
                    $flag = $attribute->nodeValue;
                    if (!array_key_exists($flag, ValidationResponse::mappingLogLevels())) {
                        throw new ServerErrorException("Unsupported flag '{$flag}' for fired rule '{$node->getNodePath()}'. Allowed flags: " . implode(' ', array_keys(ValidationResponse::mappingLogLevels())));
                    }
                    $firedRule->flag = $flag;
                    break;
                default:
                    # code...
                    break;
            }
        }

        return $firedRule;
    }

    public function addFailedAssert(FailedAssert $failedAssert): void
    {
        $this->failedAsserts[] = $failedAssert;
    }

    /**
     * @return \SemanticTreehouse\EValidator\SVRL\FailedAssert[]
     */
    public function getFailedAsserts(): array
    {
        return $this->failedAsserts;
    }

    public function hasFailedAsserts(): bool
    {
        return !empty($this->failedAsserts);
    }

    /**
     * Return flag set for rule
     * If no flag set, returns highest severity flag for failed assert
     * Defaults to 'error'
     */
    public function getFlag(): string
    {
        // Return flag is specifically set for fired rule
        if (isset($this->flag)) {
            return $this->flag;
        }

        // Default to 'error' when there are no failed asserts
        if (!$this->hasFailedAsserts()) {
            return 'error';
        }

        // Get highest severity from failed asserts
        return array_reduce($this->getFailedAsserts(), function (string $carry, FailedAssert $failedAssert) {
            return ValidationResponse::FLAG_SEVERITY[$failedAssert->flag] > ValidationResponse::FLAG_SEVERITY[$carry] ? $failedAssert->flag : $carry;
        }, 'debug');
    }
}
