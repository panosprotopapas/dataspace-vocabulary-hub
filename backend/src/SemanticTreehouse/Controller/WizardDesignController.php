<?php

namespace SemanticTreehouse\Controller;

use Ampersand\Interfacing\Options;
use Ampersand\Interfacing\Resource;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Specification\MessageModel\Element;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\FIT\Wizard\AbstractAdapter;
use SemanticTreehouse\FIT\Wizard\ClassDTO;
use SemanticTreehouse\FIT\Wizard\CsvAdapter;
use SemanticTreehouse\FIT\Wizard\JsonSchemaAdapter;
use SemanticTreehouse\FIT\Wizard\OwlAdapter;
use SemanticTreehouse\FIT\Wizard\PropertyDTO;
use Slim\Http\Request;
use Slim\Http\Response;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Specification\Ontology;
use EasyRdf;

class WizardDesignController extends AbstractController
{
    protected function determineWizardAdapter(ElementInterface $element): AbstractAdapter
    {
        // Root has .json class uri and jsonpointer is not null for any subprop of jsonschema.
        if (str_ends_with($element->getClassUri(), ".json") || $element->getJsonPointer() !== null) {
            return new JsonSchemaAdapter($element->getMessageSpec());
        } else {
            return OwlAdapter::forMessage($element->getMessageSpec());
        }
    }

    /**
     * Return list of classes parsed from OntologyVersion RDF.
     * Used to suggest root class in wizard step 1: create message.
     */
    public function getClassesFromOntology(Request $request, Response $response, array $args = []): Response
    {
        $ontologyVersion = Ontology\Version::fromId($args['ontologyVersionId'], $this->app->getModel());
        $graph = $ontologyVersion->getGraph();
        $owlClasses = $graph->allOfType('owl:Class');

        return $response->withJson([
            'owlClasses' => array_map(fn(EasyRdf\Resource $r) => ['uri' => $r->getUri()], $owlClasses),
        ]);
    }

    public function getWizardDataForElement(Request $request, Response $response, array $args = []): Response
    {
        $elementId = $args['elementId'];
        $element = MessageSpecification::fromInterfaceData($elementId)->getElement($elementId);
        $adapter = $this->determineWizardAdapter($element);

        return $response->withJson(
            $adapter->getClassDTOForElement($element),
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }

    public function getWizardDataForThing(Request $request, Response $response, array $args = []): Response
    {
        $elementId = $args['elementId'];
        $element = MessageSpecification::fromInterfaceData($elementId)->getElement($elementId);
        $adapter = $this->determineWizardAdapter($element);

        return $response->withJson(
            $adapter->getClassDTOForThing(),
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }

    /**
     * Get the data to display ontology as tree, using all ontologies linked from the
     * MessageModelVersion that belongs to the messageId that is passed.
     */
    public function getWizardDataForClass(Request $request, Response $response, array $args = []): Response
    {
        $msgSpec = MessageSpecification::fromInterfaceData($args['elementId']);
        $uri = base64_decode($args['uri']);
        $adapter = OwlAdapter::forMessage($msgSpec);

        return $response->withJson(
            $adapter->getClassDTOForClass($uri),
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }

    public function addSubElementsForElement(Request $request, Response $response, array $args = []): Response
    {
        // Input
        $element = Element::fromId($args['elementId'], $this->app->getModel());

        $propertyDTOs = array_map(
            fn ($data) => new PropertyDTO($data),
            $newElementsList = json_decode($request->getBody()->getContents(), true)
        );

        // Process request
        $transaction = $this->app->newTransaction();

        $newElementResources = AbstractAdapter::addSubElements(
            parent: $element,
            propertyDTOs: $propertyDTOs,
            model: $this->app->getModel(),
            skipMaxNulProperties: false,
        );

        $transaction->runExecEngine()->close();

        if (!$transaction->invariantRulesHold()) {
            return $response->withJson(
                [ 'request'               => $newElementsList,
                  'notifications'         => $this->app->userLog()->getAll(),
                  'invariantRulesHold'    => $transaction->invariantRulesHold(),
                  'isCommitted'           => $transaction->isCommitted()
                ],
                400,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
            );
        }

        // Return
        $content = array_map(function (Resource $newElement) {
            return $newElement->get(Options::INCLUDE_NOTHING);
        }, $newElementResources);
        return $response->withJson($content, 200, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    }

    public function addSubElementsFromSampleData(Request $request, Response $response, array $args = []): Response
    {
        $element = Element::fromId($args['elementId'], $this->app->getModel());

        // Verify that element has no sub elements
        if (!empty($element->getLinks('elmIsSubOf[Element*Element]', true))) {
            throw new BadRequestException("Element already has sub elements. You need to remove those first");
        }

        $req = json_decode($request->getBody()->getContents(), true);
        if (!is_array($req)) {
            return $response->withJson('bad request', 400);
        }
        $rootJson = $req['structure'];

        /* Process request */
        $transaction = $this->app->newTransaction();
        $this->addChildrenRecursively($element, $rootJson['children']);
        $transaction->runExecEngine()->close();

        if (!$transaction->invariantRulesHold()) {
            return $response->withJson(
                [
                  'notifications'         => $this->app->userLog()->getAll(),
                  'invariantRulesHold'    => $transaction->invariantRulesHold(),
                  'isCommitted'           => $transaction->isCommitted(),
                ],
                400,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
            );
        }

        return $response->withJson('ok', 200, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    }

    private function addChildrenRecursively(Element $parent, array $childJsons)
    {
        foreach ($childJsons as $i => $childJson) {
            $type = match ($childJson['type']) {
                'string' => $childJson['stringType'] ?? 'http://www.w3.org/2001/XMLSchema#string',
                'number' =>  ($childJson['numberIsInteger'] ?? false) ? 'http://www.w3.org/2001/XMLSchema#integer' : 'http://www.w3.org/2001/XMLSchema#decimal',
                'boolean' => 'http://www.w3.org/2001/XMLSchema#boolean',
                default => null,
            };

            $propertyDTO = new PropertyDTO([
                'prio'              => $i,
                'min'               => $childJson['min'],
                'max'               => $childJson['max'],
                'baseDatatypeUri'   => $type,
                'targetClass'       => $type,
                'property'          => [
                    'name'          => CsvAdapter::csvColToXmlName($childJson['name']),
                    'label'         => $childJson['name'],
                    'exampleValues' => isset($childJson['exampleValue']) ? [$childJson['exampleValue']] : [],
                ],
            ]);

            $newElementResource = AbstractAdapter::addSubElements(
                parent: $parent,
                propertyDTOs: [$propertyDTO],
                model: $this->app->getModel(),
                skipMaxNulProperties: false,
            )[0];

            if (count($childJson['children'])) {
                $newElement = Element::fromId($newElementResource->getId(), $this->app->getModel());
                $this->addChildrenRecursively($newElement, $childJson['children']);
            }
        }
    }

    public function addAllSubElementsForDescendantsOfElement(Request $request, Response $response, array $args = []): Response
    {
        // Input
        $elementId = $args['elementId'];
        $element = MessageSpecification::fromInterfaceData($elementId)->getElement($elementId);
        $adapter = $this->determineWizardAdapter($element);
        $doCommit = filter_var($request->getQueryParam('commit', 0), FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);

        // Get all sub elements that are leaves
        /** @var ElementInterface[] $leaves */
        $leaves = array_filter([$element, ...$element->getDescendants()], fn (ElementInterface $element) => $element->isLeaf());

        // Set the array keys with the element id (is needed lateron when iterating the list)
        /** @var array<string,ElementInterface> $leaves */
        $leaves = array_combine(array_map(fn (ElementInterface $element) => $element->getId(), $leaves), $leaves);

        // Map to wizard DTO
        /** @var array<string,ClassDTO> $dtos */
        $dtos = array_map(fn (ElementInterface $element) => $adapter->getClassDTOForElement($element), $leaves);

        // Recursive flatmap properties-out
        $flatMapProperties = function (ClassDTO $dto) use (&$flatMapProperties) {
            return array_merge($dto->outgoingProperties, ...array_map($flatMapProperties, $dto->subClassOf));
        };
        /** @var array<string,PropertyDTO[]> $possibleProperties */
        $possibleProperties = array_map($flatMapProperties, $dtos);

        // Filter those that have properties-out
        /** @var array<string,array<PropertyDTO>> $list */
        $list = array_filter($possibleProperties, fn (array $arr) => !empty($arr));

        // Add subelements
        $transaction = $this->app->newTransaction();

        foreach ($list as $elmId => $properties) {
            AbstractAdapter::addSubElements(
                parent: Element::fromId($elmId, $this->app->getModel()),
                propertyDTOs: $properties,
                model: $this->app->getModel(),
                skipMaxNulProperties: true,
            );
        }

        $transaction->runExecEngine()->close(!$doCommit);

        if (!$transaction->invariantRulesHold()) {
            return $response->withJson(
                [ 'content'               => $list,
                  'notifications'         => $this->app->userLog()->getAll(),
                  'invariantRulesHold'    => $transaction->invariantRulesHold(),
                  'isCommitted'           => $transaction->isCommitted()
                ],
                400,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
            );
        }

        // Output
        return $response->withJson(
            $list,
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }
}
