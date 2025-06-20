<?php

namespace SemanticTreehouse\EValidator;

use Ampersand\Core\Atom;
use Ampersand\Interfacing\Resource;
use Ampersand\Interfacing\ResourceList;
use DOMDocument;
use DOMElement;
use SemanticTreehouse\EValidator\Exception\EmptyRuleSetException;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Exception\ServerErrorException;

class SchematronSpec
{
    /** Schematron namespace */
    protected const SCH_NAMESPACE = 'http://purl.oclc.org/dsdl/schematron';

    /**
     * DOMDocument containing the schematron specification
     *
     * @var \DOMDocument
     */
    protected $dom;

    public function __construct()
    {
        $this->dom = new DOMDocument('1.0', 'UTF-8');
    }
    
    /**
     * @param \Ampersand\Core\Atom $syntaxBinding for which to create a schematron file
     * @return \SemanticTreehouse\EValidator\SchematronSpec
     * @throws \SemanticTreehouse\Exception\NotFoundException when syntax binding does not exist
     * @throws \SemanticTreehouse\EValidator\Exception\EmptyRuleSetException when business rule and/or codelist check is requested but empty
     */
    public static function createFromMessageSpec(Atom $syntaxBinding, bool $rules = true, bool $codelists = true): SchematronSpec
    {
        $schematron = new SchematronSpec();

        $syntaxBindingId = $syntaxBinding->getId();

        if (!$syntaxBinding->exists()) {
            throw new NotFoundException("Syntax binding '{$syntaxBindingId}' not found.");
        }
        
        // Get all data using Ampersand interface 'EvalidatorInfo'
        $data = ResourceList::makeFromInterface($syntaxBindingId, 'EvalidatorInfo')->one($syntaxBindingId);
        
        // Add schema to DOM
        $dom = $schematron->dom;
        $schema = $schematron->createSchemaElement($dom);
        $dom->appendChild($schema);

        // Add schematron namespaces
        $schematron->addNamespaces($dom, $schema, $data->all('namespaces'));

        // Add business rules
        if ($data->isset('validateBRs') && $rules) {
            if (!$data->isset('businessRules')) {
                throw new EmptyRuleSetException("No business rules defined for syntax binding '{$syntaxBindingId}'");
            }
            $schematron->addBusinessRules($dom, $schema, $data->all('businessRules'));
        }

        // Add codelist checks
        if ($data->isset('validateCodelists') && $codelists) {
            if (!$data->isset('codelists')) {
                throw new EmptyRuleSetException("No codelists defined for syntax binding '{$syntaxBindingId}'");
            }

            // Put codelist rules in single seperate <sch:pattern> element
            $pattern = $schematron->createPatternElement($dom, 'codelists', "Automatic generated rules to check for codelist values");
            $schematron->addCodelistValues(
                $dom,
                $pattern,
                $data->all('codelists')
            );
            $schematron->addCodelistChecks(
                $dom,
                $pattern,
                $data->all('codelists'),
                $data->all('codelistElements')
            );
            $schema->appendChild($pattern);
        }

        return $schematron;
    }

    public function getDOMDocument(): DOMDocument
    {
        return $this->dom;
    }

    /**
     * Add namespace declarations from Semantic Treehouse data to element
     *
     * @param \DOMDocument $dom
     * @param \DOMElement $element append namespaces to this element
     * @param array<\Ampersand\Interfacing\Resource> $namespaces
     * @return void
     */
    protected function addNamespaces(DOMDocument $dom, DOMElement $element, array $namespaces): void
    {
        foreach ($namespaces as $ns) {
            $prefix = $ns->value('prefix');
            $uri = $ns->value('uri');

            if (empty($prefix) || empty($uri)) {
                $element->appendChild($dom->createComment("Namespace skipped because prefix and/or uri is not specified '{$prefix}:{$uri}'"));
            } else {
                $element->appendChild($this->createNamespaceElement($dom, $prefix, $uri));
            }
        }
    }

    /**
     * Add business rule validation checks from Semantic Treehouse data to (schema) element
     *
     * @param \DOMDocument $dom
     * @param \DOMElement $schema append business rules to this element
     * @param array<\Ampersand\Interfacing\Resource> $businessRules
     * @return void
     */
    protected function addBusinessRules(DOMDocument $dom, DOMElement $schema, array $businessRules): void
    {
        // Sort business rules by phase (brCategory)
        /** @var array<string,\Ampersand\Interfacing\Resource[]> $phases */
        $phases = [];
        foreach ($businessRules as $br) {
            $phaseId = $br->value('phase') ?? 'default';
            $phases[$phaseId][] = $br;
        }
        
        // Add schematron <sch:phase> element for each group of business rules
        foreach ($phases as $phaseId => $businessRules) {
            // We don't use <sch:phase> for now, because it looks like our validator cannot handle empty phases
            // $phaseNode = $schema->appendChild($this->createPhaseElement($dom, $phaseId));
            // Add comment instead.
            $schema->appendChild($dom->createComment("=== Rules for category: {$phaseId} ==="));
            
            // Add schematron <sch:pattern> element for each business rules
            // This is needed because a rule context must be unique within a pattern, otherwise the subsequent rules with the same context are skipped
            foreach ($businessRules as $rule) {
                $patternNode = $schema->appendChild($this->createPatternElement($dom, $rule->getId()));
                $patternNode->appendChild($this->createTitleElement($dom, $rule->value('description')));

                // If rule has a schematron implementation, add <sch:rule> element
                if ($rule->isset('schematron')) {
                    $schematronRule = $rule->one('schematron');
                    
                    $ruleNode = $this->createRuleElement(
                        $dom,
                        $rule->getId(),
                        $rule->mandatoryValue('brid'),
                        $schematronRule->mandatoryValue('context')
                    );

                    // Determine asserts attributes
                    $flag = $rule->value('flag') ?? 'error'; // default to error
                    $see = "#/Business_32_rule/{$rule->getId()}"; // link to documentation of business rule in Semantic Treehouse
                    
                    // Add <sch:assert> element
                    $i = 0;
                    foreach ($schematronRule->all('assert') as $assert) {
                        $i++;
                        $fpi = "{$rule->mandatoryValue('brid')}-{$i}";
                        $ruleNode->appendChild(
                            $this->createAssertElement(
                                $dom,
                                $assert->mandatoryValue('message'),
                                $assert->mandatoryValue('test'),
                                $flag,
                                $see,
                                $fpi
                            )
                        );
                    }

                    $patternNode->appendChild($ruleNode);
                // Otherwise add comment
                } else {
                    $patternNode->appendChild($dom->createComment("No schematron implementation specified for business rule {$rule->mandatoryValue('brid')}"));
                }
            }
        }
    }

    /**
     * Undocumented function
     *
     * @param \DOMDocument $dom
     * @param \DOMElement $element
     * @param array<\Ampersand\Interfacing\Resource> $codelists
     * @return void
     */
    protected function addCodelistValues(DOMDocument $dom, DOMElement $element, array $codelists): void
    {
        $element->appendChild($dom->createComment("##### CODELIST ENTRIES #####"));

        // Store codelist values in <sch:let> elements
        foreach ($codelists as $cl) {
            // Skip certain codelists (e.g. external codelists that are not maintained in Semantic Treehouse)
            if (!$cl->isset('validate')) {
                $element->appendChild($dom->createComment("No automatic validation for (external) codelist: {$cl->mandatoryValue('name')}"));
                continue;
            }

            $codes = $cl->all('codes');
            if (empty($codes)) {
                $element->appendChild($dom->createComment("Empty codelist: {$cl->mandatoryValue('name')}"));
                $element->appendChild($this->createLetElement($dom, $cl->mandatoryValue('id'), ''));
            } else {
                $element->appendChild($dom->createComment("Codes for codelists: {$cl->mandatoryValue('name')}"));
                $value = array_reduce($codes, function ($carry, Resource $item) {
                    return $carry . $item->mandatoryValue('code') . ',';
                }, ',');
                $element->appendChild($this->createLetElement($dom, $cl->mandatoryValue('id'), "'{$value}'"));
            }
        }
    }

    /**
     * @param \DOMDocument $dom
     * @param \DOMElement $pattern
     * @param array<\Ampersand\Interfacing\Resource> $codelists all relevant codelist data from Semantic Treehouse
     * @param array<\Ampersand\Interfacing\Resource> $codelistElements all elements in Semantic Treehouse message definition for which a codelist constraint is specified
     * @return void
     */
    protected function addCodelistChecks(DOMDocument $dom, DOMElement $pattern, array $codelists, array $codelistElements): void
    {
        // Filter codelists that need to be validated (skipping external codelists that are not flagged as subset)
        $availableCodelists = array_filter($codelists, function (Resource $item) {
            return $item->isset('validate');
        });
        // Get codelist identifiers
        $codelistIds = array_map(function (Resource $item) {
            return $item->getId();
        }, $availableCodelists);

        // Add a <sch:rule> element and codelist check for each element for which a codelist constraint is specified
        foreach ($codelistElements as $clRule) {
            $context = $clRule->value('xpath');
            if (is_null($context)) {
                $pattern->appendChild($dom->createComment("Skipping codelist check for element: {$clRule->getId()}, because no xpath is defined"));
                continue;
            }

            // Skip when codelist is not provided in validation list (see above)
            $codelistsToCheck = array_filter(
                $clRule->all('codelists'),
                function (Resource $item) use ($codelistIds) {
                    return in_array($item->getId(), $codelistIds);
                }
            );

            // Skip this element when no codelists to check
            if (empty($codelistsToCheck)) {
                $pattern->appendChild($dom->createComment("Skipping codelist check for element: {$context}, because codelist(s) cannot be checked automatically"));
                continue;
            }

            $ruleId = $fpi = "CL-AUTO-{$clRule->mandatoryValue('elementId')}";
            $see = "#/TreeView/{$clRule->mandatoryValue('elementId')}";
            
            // Create <sch:rule> element
            $ruleNode = $this->createRuleElement($dom, $ruleId, $fpi, $context);
            
            // Create <sch:assert> element for each codelist
            foreach ($codelistsToCheck as $codelist) {
                $message = "Provided value not in codelist";
                $test = 'contains($' . $codelist->getId() . ', concat(\',\', ., \',\'))';
                $ruleNode->appendChild($this->createAssertElement($dom, $message, $test, 'error', $see, $fpi));
            }
            
            // Add rule to pattern
            $pattern->appendChild($ruleNode);
        }
    }

    /**
     * Create a schematron schema element <sch:schema>
     *
     * @param \DOMDocument $dom
     * @return \DOMElement
     */
    protected function createSchemaElement(DOMDocument $dom): DOMElement
    {
        // Create <sch:schema> element
        $schema = $dom->createElementNS(self::SCH_NAMESPACE, "sch:schema");
        $schema->setAttribute('xmlns', self::SCH_NAMESPACE);
        return $schema;
    }
    
    /**
     * @param \DOMDocument $dom
     * @param string $prefix
     * @param string $uri
     * @return \DOMElement
     */
    protected function createNamespaceElement(DOMDocument $dom, string $prefix, string $uri): DOMElement
    {
        // Create <sch:ns prefix=[] uri=[]> element
        $element = $dom->createElementNS(self::SCH_NAMESPACE, "sch:ns");
        $element->setAttribute('prefix', $prefix);
        $element->setAttribute('uri', $uri);
            
        return $element;
    }

    /**
     * Create a schematron phase element <sch:phase>
     *
     * @param \DOMDocument $dom
     * @param string $phaseId
     * @return \DOMElement
     */
    protected function createPhaseElement(DOMDocument $dom, string $phaseId): DOMElement
    {
        // Create <sch:phase id=[phaseId]> element
        $phase = $dom->createElementNS(self::SCH_NAMESPACE, "sch:phase");
        $phase->setAttribute('id', $phaseId);

        return $phase;
    }

    /**
     * Create a schematron pattern element <sch:pattern>
     *
     * @param \DOMDocument $dom
     * @param string $patternId
     * @param string|null $name
     * @return \DOMElement
     */
    protected function createPatternElement(DOMDocument $dom, string $patternId, ?string $name = null): DOMElement
    {
        // Create <sch:pattern id=[patternId] name=[name]> element
        $pattern = $dom->createElementNS(self::SCH_NAMESPACE, "sch:pattern");
        $pattern->setAttribute('id', $patternId);
        if (!is_null($name)) {
            $pattern->setAttribute('name', $name);
        }

        return $pattern;
    }

    /**
     * Create a schematron title element <sch:title>
     */
    protected function createTitleElement(DOMDocument $dom, ?string $content): DOMElement
    {
        // Create <sch:title> element
        return $dom->createElementNS(self::SCH_NAMESPACE, "sch:title", $content ?? '');
    }
    
    /**
     * @param \DOMDocument $dom
     * @param string $id technical identifier (as used in Semantic Treehouse)
     * @param string $fpi formal public identifier (human readable business rule identifier)
     * @param string $context xpath context for schematron rule
     * @return \DOMElement
     */
    protected function createRuleElement(DOMDocument $dom, string $id, string $fpi, string $context): DOMElement
    {
        // Create <sch:rule id=[] fpi=[] context=[]>
        $rule = $dom->createElementNS(self::SCH_NAMESPACE, "sch:rule");
        $rule->setAttribute('id', $id);
        $rule->setAttribute('fpi', $fpi);
        $rule->setAttribute('context', $context);

        return $rule;
    }

    protected function createAssertElement(DOMDocument $dom, string $message, string $test, string $flag, string $see, string $fpi): DOMElement
    {
        if (!array_key_exists($flag, ValidationResponse::mappingLogLevels())) {
            throw new ServerErrorException("Unknown error level set as flag: '{$flag}'. Supported are: " . implode(', ', array_keys(ValidationResponse::mappingLogLevels())));
        }

        // Create <sch:assert test=[test] flag=error>[message]</sch:assert> element
        $assertNode = $dom->createElementNS(self::SCH_NAMESPACE, "sch:assert", $message);
        $assertNode->setAttribute("fpi", $fpi);
        $assertNode->setAttribute("test", $test);
        $assertNode->setAttribute("flag", $flag);
        $assertNode->setAttribute("see", $see);

        return $assertNode;
    }

    protected function createLetElement(DOMDocument $dom, string $name, string $value): DOMElement
    {
        // Create <sch:let name="[name]" value="[value]"> element
        $letNode = $dom->createElementNS(self::SCH_NAMESPACE, "sch:let");
        $letNode->setAttribute('name', $name);
        $letNode->setAttribute('value', $value);

        return $letNode;
    }
}
