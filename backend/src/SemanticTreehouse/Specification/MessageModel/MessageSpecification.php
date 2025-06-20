<?php

namespace SemanticTreehouse\Specification\MessageModel;

use Ampersand\Interfacing\Resource;
use Ampersand\Interfacing\ResourceList;
use EasyRdf\Graph;
use SemanticTreehouse\Specification\MessageModel\Element;
use SemanticTreehouse\Specification\Specification;
use SemanticTreehouse\Specification\SpecVersion;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\Exception\UnsupportedException;
use SemanticTreehouse\Specification\NamespaceMap;
use SemanticTreehouse\Core\Project;
use SemanticTreehouse\FIT\RDF\RdfGraphHelper;
use SemanticTreehouse\OwlApi\AGraph;
use SemanticTreehouse\Specification\MetadataType;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use Swaggest\JsonSchema\Schema;
use SemanticTreehouse\Specification\JsonSchema\JsonSchemaSpecificationVersion;

class MessageSpecification
{
    /**
     * Identifier of the message specification. Unique within the context of Semantic Treehouse
     */
    public string $id;

    /**
     * The model version this message specification is part of
     */
    public SpecVersion $modelVersion;

    /**
     * Default namespace uri for this message specifcation
     */
    public string $defaultNamespace;

    /**
     * Root element (i.e. message)
     */
    public ElementInterface $rootElement;

    /**
     * Map of namespace uris and prefixes
     */
    protected NamespaceMap $namespaceMap;

    /**
     * List of all elements in this message specification, including the root element
     *
     * @var \SemanticTreehouse\Specification\MessageModel\ElementInterface[]
     */
    protected array $allElements = [];

    /**
     * Reference to Ampersand Resource (data) by which this object is instantiated
     */
    protected Resource $resource;

    /**
     * List of element (type)s for which a global complexType will be defined
     * Key of array is type URI
     * @var null|array<string, \SemanticTreehouse\Specification\MessageModel\ElementInterface>
     */
    protected ?array $globalComplexTypes = null;

    /**
     * @var null|array<string, \SemanticTreehouse\Specification\MessageModel\ElementTypeInterface>
     */
    protected ?array $globalSimpleTypes = null;

    protected function __construct(string $id, string $defaultNamespace, SpecVersion $modelVersion, Resource $resource)
    {
        $this->id = $id;
        $this->modelVersion = $modelVersion;
        $this->defaultNamespace = $defaultNamespace;
        $this->namespaceMap = new NamespaceMap();
        $this->resource = $resource;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getModelVersion(): SpecVersion
    {
        return $this->modelVersion;
    }

    public function getNamespaces(): NamespaceMap
    {
        return $this->namespaceMap;
    }

    public function getRootElement(): ElementInterface
    {
        return $this->rootElement;
    }

    /**
     * Get all Elements.
     *
     * @return \SemanticTreehouse\Specification\MessageModel\ElementInterface[]
     */
    public function getAllElements(bool $includeInvisible = false): array
    {
        if ($includeInvisible) {
            return $this->allElements;
        }

        // Filter out invisible elements. That is when element itself or any of its ancestors is marked invisible
        return array_filter($this->allElements, function (ElementInterface $element) {
            return is_null($element->getParentElement()) ? $element->isVisible() : $element->isVisible() && $element->getParentElement()->isVisible();
        });
    }

    public function __toString(): string
    {
        return "{$this->id}[MessageSpecification]";
    }

    protected function addElement(ElementInterface $element): void
    {
        $this->allElements[$element->getId()] = $element;
    }

    public function getElement(string $id): ElementInterface
    {
        if (!array_key_exists($id, $this->allElements)) {
            throw new ServerErrorException("Specified element with id '{$id}' is not part of this message '{$this->id}'");
        }

        return $this->allElements[$id];
    }

    protected function setRootElement(ElementInterface $element): void
    {
        // Check if there is already a root element. Currently we only support one root element
        if (isset($this->rootElement)) {
            throw new ServerErrorException("Cannot set {$element} as root element, because {$this->rootElement} is already set as root element for {$this}");
        }

        $this->rootElement = $element;
    }

    /**
     * TODO: refactor from \Ampersand\Interfacing\Resource to SemanticTreehouse Ontology class
     *
     * @return \Ampersand\Interfacing\Resource[]
     */
    protected function getOntologies(): array
    {
        return $this->resource->all('ontologies'); // refers to label in INTERFACE "MessageSpecificationData"
    }

    /**
     * Hashes the concatenated contents of all given ontology versions
     */
    protected function getOntologyContentHash(): string
    {
        $ontologyResources = $this->getOntologies();
        usort($ontologyResources, fn(Resource $a, Resource $b) => $a->getId() <=> $b->getId()); // sort to make sure that content hash is always the same
        
        $contentString = array_reduce(
            $ontologyResources,
            fn (string $carry, Resource $resource) => $carry . ($resource->value('content') ?? ''),
            ''
        );
        return hash('sha256', $contentString);
    }

    /**
     * Get graph from related ontology specifications
     */
    public function getOntologyGraph(): AGraph
    {
        $graph = AGraph::tryFromCache($this->getOntologyContentHash());

        if (is_null($graph)) {
            $rdfGraph = new Graph();

            foreach ($this->getOntologies() as $ontologyVersion) {
                // Skip empty ontology versions
                if (!$ontologyVersion->isset('content')) {
                    continue;
                }
    
                $content = $ontologyVersion->mandatoryValue('content');
    
                // Skip ontology versions that are empty after trimming (i.e. removing whitespace)
                if (empty(trim($content))) {
                    continue;
                }

                try {
                    RdfGraphHelper::parseGraph($content, $rdfGraph);
                } catch (\EasyRdf\Exception $e) {
                    throw new BadRequestException("Error in processing RDF graph for ontology version {$ontologyVersion->getId()}: " . $e->getMessage(), previous: $e);
                }
            }

            $graph = new AGraph($rdfGraph);
            $graph->cacheWithHash($this->getOntologyContentHash());
        }

        return $graph;
    }

    /**
     * Get JSON Schema from related json schema specification
     * We only use the local content that is available, not querying a URL that might be attached
     * URLs are preprocessed upon entry and result is stored in local content to prepare for use by the wizard
     */
    public function getJsonSchema(): Schema
    {
        $schemaResources = $this->resource->all('jsonSchemas'); // refers to label in INTERFACE "MessageSpecificationData"

        if (empty($schemaResources)) {
            throw new NotFoundException("No JSON schema specified for message {$this->getId()}");
        }

        // For now we only support one JSON schema as import for the Wizard
        // Just pick the first one
        // TODO: add support for multiple schemas or refactor the relation usesJsonSchemaDefinitionsFrom[MessageModelVersion*JsonSchemaSpecVersion] to make it univalent
        $schemaResource = $schemaResources[0];

        return JsonSchemaSpecificationVersion::getByAtom($schemaResource)->getJsonSchemaObject();
    }

    /**
     * Analyzes a message spec fo re-usable complex types.
     * Returns a list of element (type)s for which a global complexType will be defined
     * Key of array is type URI
     * Getter has caching through delayed loading.
     * @return array<string, \SemanticTreehouse\Specification\MessageModel\ElementInterface>
     */
    public function getGlobalComplexTypes(): array
    {
        if ($this->globalComplexTypes != null) {
            return $this->globalComplexTypes;
        }
        $this->globalComplexTypes = [];
        // Determine global complex types that can be used
        $elementsWithComplexType = array_filter($this->getAllElements(), function (ElementInterface $element) {
            // When there are sub elements (that are not attributes) AND element type is not anonymous
            return $element->hasSubElements(false) && !$element->getType()->isAnonymous();
        });

        // Group by type URI
        $elementTypes = [];
        foreach ($elementsWithComplexType as $element) {
            /** @var \SemanticTreehouse\Core\ElementInterface $element */
            $elementTypes[$element->getType()->getId()][] = $element;
        }

        // Register the most broad element definition
        foreach ($elementTypes as $typeUri => $elements) {
            // Take the most broad definition for the complex type
            $first = array_shift($elements);
            $broadestElement = array_reduce(
                $elements,
                fn (ElementInterface $carry, ElementInterface $item) => $carry->isBroaderThan($item) ? $carry : $item,
                $first
            );
            $this->globalComplexTypes[$typeUri] = $broadestElement;
        }
        return $this->globalComplexTypes;
    }

    
    /**
     * When datatype is not a (predefined) primitive datatype,
     * or if it is a restricted primitive datatype,
     * then add to list of simpleTypes that need to be defined in the schema.
     * Returns a list of element (type)s for which a global simple type will be defined
     * Key of array is type URI
     * @return array<string, \SemanticTreehouse\Specification\MessageModel\ElementTypeInterface>
     */
    public function getGlobalSimpleTypes(): array
    {
        if ($this->globalSimpleTypes != null) {
            return $this->globalSimpleTypes;
        }
        $this->globalSimpleTypes = [];

        /** @var \SemanticTreehouse\Specification\MessageModel\ElementInterface[] $elementsWithSimpleType */
        $elementsWithSimpleType = array_filter($this->getAllElements(), function (ElementInterface $element) {
            $type = $element->getType();
            return !$type->isAnonymous() // skip anonymous types (i.e. no type name)
                && !$element->hasSubElements(includeAttributes: false)
                && !array_key_exists($type->getId(), $this->getGlobalComplexTypes()) // skip global complex types
                && !$type->isPrimitiveDatatype(orSubclassOf: false); // skip primitive (XML) types
        });

        // Group by type URI
        $simpleTypes = [];
        foreach ($elementsWithSimpleType as $element) {
            $type = $element->getType();
            $simpleTypes[$type->getId()][] = $type;
        }
        
        // Register the most broad (simple) type definition
        /** @var \SemanticTreehouse\Core\ElementTypeInterface[] $types */
        foreach ($simpleTypes as $typeUri => $types) {
            try {
                $first = array_shift($types);
                $broadestType = array_reduce(
                    $types,
                    fn (ElementTypeInterface $carry, ElementTypeInterface $item) => $carry->isBroaderThan($item) ? $carry : $item,
                    $first
                );
                $this->globalSimpleTypes[$typeUri] = $broadestType;
            } catch (UnsupportedException $e) {
                throw new BadRequestException($e->getMessage(), previous: $e);
            }
        }
        return $this->globalSimpleTypes;
    }

    /**
     * Creates an abstract message spec instance from ampersand data.
     *
     * @param string $elementId (messageId is also ok, because Message ISA Element)
     * @return \SemanticTreehouse\Specification\MessageModel\MessageSpecification
     */
    public static function fromInterfaceData(string $elementId): MessageSpecification
    {
        $messages = ResourceList::makeFromInterface($elementId, 'MessageSpecificationData')->getResources();

        if (empty($messages)) {
            throw new NotFoundException("No message specification found for element '{$elementId}'");
        }

        if (count($messages) > 1) {
            throw new ServerErrorException("Multiple message specifications found for element '{$elementId}'");
        }

        // Pick the only message resource
        $resource = $messages[0];

        $id = $resource->getId();
        $namespace = $resource->mandatoryValue('namespace');
        $modelData = $resource->one('modelVersion');
        $model = new Specification($modelData->mandatoryValue('name'));

        $versionId = $modelData->value('version');
        $versionStatus = $modelData->value('status'); // null is allowed
        $modelVersion = $model->makeVersion($modelData->getId(), $versionId, $versionStatus);
        $modelVersion->prefLanguage = $modelData->mandatoryValue('prefLanguage');

        // Process project data
        /** @var \Ampersand\Interfacing\Resource $projectData */
        $projectData = $modelData->one('project');
        $project = new Project($projectData->mandatoryValue('name'));
        foreach ($projectData->all('metadataTypes') as $metadataType) {
            $project->addMetadataType(new MetadataType(
                key: $metadataType->mandatoryValue('key'),
                label: $metadataType->mandatoryValue('label'),
                description: $metadataType->value('description')
            ));
        }
        $model->project = $project;

        $message = new MessageSpecification($id, $namespace, $modelVersion, $resource);

        // Add namespaces
        foreach ($resource->all('namespaces') as $ns) {
            $message->namespaceMap->addNamespace(
                $ns->mandatoryValue('uri'),
                $ns->value('prefix')
            );
        }

        // Instantiate all elements of this message specification
        foreach ($resource->all('elements') as $elementDef) {
            $element = Element::fromAmpersandInterface($message, $elementDef);
            $message->addElement($element);
        }

        // Create tree (i.e. adding subelements) and set root element
        foreach ($message->allElements as $element) {
            $parentId = $element->getParentId();

            // Element has no parent; it is a root element
            if (is_null($parentId)) {
                $message->setRootElement($element);

            // Element has parent; add it as subelement to its parent
            } else {
                $message->getElement($parentId)->addSubElement($element);
            }
        }

        return $message;
    }
}
