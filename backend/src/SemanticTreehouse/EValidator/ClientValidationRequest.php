<?php

namespace SemanticTreehouse\EValidator;

use Ampersand\Exception\AtomNotFoundException;
use Ampersand\Interfacing\Resource;
use Ampersand\Interfacing\ResourceList;
use DOMDocument;
use SemanticTreehouse\EValidator\Exception\EmptyRuleSetException;

class ClientValidationRequest
{
    /**
     * Resource representing the message type data for validation
     * see Ampersand interface definition 'EvalidatorInfo'
     *
     * @var \Ampersand\Interfacing\Resource
     */
    protected $data;

    /**
     * Relative directory where XML schema and schematron files are located
     *
     * @var string
     */
    protected $dataDir;

    /**
     * Identifiers of schematron files that need to be skipped
     * i.e. don't included these in the validation request
     *
     * @var string[]
     */
    protected $skipSchematronIds;

    /**
     * Undocumented function
     *
     * @param string $syntaxBindingId
     * @param string[] $skipSchematronIds specifies which schematron files need to be skipped in the validation request
     * @param ValidationConfig $config
     * @throws AtomNotFoundException
     */
    public function __construct(string $syntaxBindingId, array $skipSchematronIds, ValidationConfig $config)
    {
        // Get all data using Semantic Treehouse interface 'EvalidatorInfo'
        $this->data = ResourceList::makeFromInterface($syntaxBindingId, 'EvalidatorInfo')
            ->one($syntaxBindingId);

        $this->dataDir = rtrim($config->getDataDirectory(), '\\/') . "/";
        $this->skipSchematronIds = $skipSchematronIds;
    }

    /**
     * Returns whether validation was enabled for this validation request.
     *
     * @return bool
     */
    public function isEnabled(): bool
    {
        return $this->data->isset('validatorEnabled');
    }

    public function includeGeneratedSchema(): bool
    {
        return $this->data->isset('includeGeneratedSchema');
    }

    public function getRootNodeId(): ?string
    {
        return $this->data->isset('rootNodeId') ? $this->data->mandatoryValue('rootNodeId') : null;
    }

    /**
     * Returns the syntax type, 'XML' or 'JSON'
     *
     * @return string
     */
    public function syntaxType(): string
    {
        return $this->data->mandatoryValue('syntaxType');
    }

    public function getSchemaPath(): ?string
    {
        // Prepend data directory
        return $this->data->isset('schemaLocation') ? $this->dataDir . $this->data->mandatoryValue('schemaLocation') : null;
    }

    /**
     * Get all manually added JSON Schema spec versions, string-encoded and unchecked.
     *
     * @return string[]
     */
    public function jsonSchemaSpecificationVersions(): array
    {
        return array_filter(
            array_map(
                fn ($resource) => $resource->value('content') ?? false,
                $this->data->all('jsonSchemaSpecVersions')
            ),
            /* Empty callable, filter out null values */
        );
    }

    /**
     * Get schematron object specifications that are included in this validation request
     *
     * @return \Ampersand\Interfacing\Resource[]
     */
    protected function getSchematronObjects(): array
    {
        $skipSchematronIds = $this->skipSchematronIds;

        return array_filter(
            $this->data->all('schematronObjects'),
            function (Resource $object) use ($skipSchematronIds) {
                return !in_array($object->getId(), $skipSchematronIds);
            }
        );
    }

    /**
     * Undocumented function
     *
     * @return string[]
     */
    public function getSchematronPaths(): array
    {
        return array_map(function (Resource $object) {
            return $this->dataDir . $object->mandatoryValue('filePath'); // Prepend data directory
        }, array_filter($this->getSchematronObjects(), function (Resource $object) {
            return $object->isset('filePath');
        }));
    }

    /**
     * Undocumented function
     *
     * @return \DOMDocument[]
     */
    public function getSchematronRuleSets(): array
    {
        $set = [];

        // Add from SchematronObject content specifications
        $schematronObjects = array_filter($this->getSchematronObjects(), function (Resource $object) {
            return $object->isset('content');
        });
        foreach ($schematronObjects as $object) {
            $schematronSpec = new DOMDocument();
            $schematronSpec->loadXML($object->mandatoryValue('content'));
            $set[] = $schematronSpec;
        }
        
        // Load Semantic Treehouse business rules as schematron specifcation
        if ($this->data->isset('validateBRs')) {
            try {
                $set[] = SchematronSpec::createFromMessageSpec($this->data, true, false)->getDOMDocument();
            } catch (EmptyRuleSetException $e) {
                // Skipping this schematron spec because evalidator cannot handle empty rule sets (see issue #302)
            }
        }
        // Load Semantic Treehouse codelist checks as schematron specifcation
        if ($this->data->isset('validateCodelists')) {
            try {
                $set[] = SchematronSpec::createFromMessageSpec($this->data, false, true)->getDOMDocument();
            } catch (EmptyRuleSetException $e) {
                // Skipping this schematron spec because evalidator cannot handle empty rule sets (see issue #302)
            }
        }

        return $set;
    }
}
