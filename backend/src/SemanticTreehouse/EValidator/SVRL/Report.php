<?php

namespace SemanticTreehouse\EValidator\SVRL;

use DOMDocument;
use DOMNode;
use SemanticTreehouse\Exception\ServerErrorException;

class Report
{
    /**
     * The SVRL report output (XML format) received from validator
     *
     * @var \DOMDocument
     */
    protected $svrlReport;

    /**
     * Undocumented variable
     *
     * @var \SemanticTreehouse\EValidator\SVRL\FiredRule[]
     */
    protected $firedRules = [];

    public function getSvrlReport(): DOMDocument
    {
        return $this->svrlReport;
    }

    /**
     * @return \SemanticTreehouse\EValidator\SVRL\FiredRule[]
     */
    public function getFiredRules(): array
    {
        return $this->firedRules;
    }

    public function getFiredRule(DOMNode $node): FiredRule
    {
        $newRule = FiredRule::fromDOMNode($node);

        // Check if rule already exists based on rule id and return that one
        foreach ($this->firedRules as $rule) {
            if (!is_null($newRule->id) && $rule->id === $newRule->id) {
                return $rule;
            }
        }

        // Otherwise register and return new rule
        return $this->firedRules[] = $newRule;
    }

    /**
     * Returns list of fired rules that have failed asserts
     *
     * @return \SemanticTreehouse\EValidator\SVRL\FiredRule[]
     */
    public function getFailedRules(): array
    {
        return array_filter($this->firedRules, fn(FiredRule $rule) => $rule->hasFailedAsserts());
    }

    /**
     * @return \SemanticTreehouse\EValidator\SVRL\FailedAssert[]
     */
    public function getFailedAsserts(): array
    {
        $failedAsserts = array_map(fn(FiredRule $rule) => $rule->getFailedAsserts(), $this->getFiredRules());
        // Flatten arrays
        return array_merge(
            [], // to prevent array_merge being called with zero arguments when $failedAsserts is empty
            ...$failedAsserts
        );
    }

    public static function fromDOMNode(DOMNode $schematronOutput): Report
    {
        $report = new Report();

        $svrlReport = new DOMDocument();
        $svrlReport->formatOutput = true; // needed to pretty print svrl output in UI
        $svrlReport->appendChild($svrlReport->importNode($schematronOutput, true));
        $report->svrlReport = $svrlReport;

        /** @var \SemanticTreehouse\EValidator\SVRL\FiredRule $lastFiredRule */

        foreach ($schematronOutput->childNodes as $node) {
            /** @var \DOMNode $node */
            switch ($node->localName) {
                case 'fired-rule':
                    $lastFiredRule = $report->getFiredRule($node);
                    break;
                case 'failed-assert':
                    if (!isset($lastFiredRule)) { // according to the SVRL schema definition, every failed-assert is preceded by a fired rule. Therefore, this exception SHOULD not occur.
                        throw new ServerErrorException("Error in processing validation response: lastFiredRule is not set before failedAssert from node '{$node->getNodePath()}'");
                    }
                    $failedAssert = FailedAssert::fromDOMNode($node, $lastFiredRule);
                    $lastFiredRule->addFailedAssert($failedAssert);
                    break;
                case 'successful-report':
                    // TODO: process
                    break;
                default:
                    # code...
                    break;
            }
        }

        return $report;
    }
}
