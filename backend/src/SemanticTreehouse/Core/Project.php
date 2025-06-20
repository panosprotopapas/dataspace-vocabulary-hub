<?php

namespace SemanticTreehouse\Core;

use Ampersand\Interfacing\ResourceList;
use SemanticTreehouse\Specification\MetadataType;
use SemanticTreehouse\Specification\Specification;
use SemanticTreehouse\Specification\SpecVersion;
use SemanticTreehouse\Specification\SpecType;
use PHP_DCAT_AP\DCAT\Agent;
use PHP_DCAT_AP\DCAT\Catalogue;
use PHP_DCAT_AP\DCAT\Document;
use SemanticTreehouse\Exception\UnsupportedException;

class Project
{
    public ?string $id;

    /**
     * Name of project
     *
     * @var string
     */
    public $name;

    public ?string $ownerGroupName;
    public ?string $ownerAccountName;

    /**
     * List of registered metadata types that can be used by artefacts in this project
     *
     * @var \SemanticTreehouse\Specification\MetadataType[]
     */
    public $metadataTypes = [];

    /**
     * List of specifications in this project.
     * @var \SemanticTreehouse\Specification\Specification[]
     */
    public $specifications = [];

    public function __construct(string $name)
    {
        $this->name = $name;
    }

    public function __toString(): string
    {
        return $this->name;
    }

    public function addMetadataType(MetadataType $type): Project
    {
        $this->metadataTypes[] = $type;
        return $this;
    }

    /**
     * @return \SemanticTreehouse\Core\Project[]
     */
    public static function fromInterfaceData(string $sessionId, ?string $singleProjectId): array
    {
        $list = ResourceList::makeFromInterface($sessionId, 'ProjectsCatalog');
        $projectsData = is_null($singleProjectId) ? $list->getResources() : [$list->one($singleProjectId)];

        $projects = [];
        
        // The final $projects list might be empty, but that is not a problem
        // The call `$list->one()` above already throws a not found exception when a specified project is not in the list
        foreach ($projectsData as $projectData) {
            $project = new Project(
                name: $projectData->mandatoryValue('name')
            );
            $project->id = $projectData->mandatoryValue('id');
            $project->ownerGroupName = $projectData->value('groupName');
            $project->ownerAccountName = $projectData->value('accountName');

            foreach ($projectData->all('specifications') as $specData) {
                $specification = new Specification($specData->mandatoryValue('name'));
                $specification->project = $project;
                $specification->id = $specData->mandatoryValue('id');
                $specification->specId = $specData->mandatoryValue('specId');
                $specification->shortDescription = $specData->value('shortDescription');
                $specification->description = $specData->value('description');

                // Determine spec type.
                $specification->specType = match (true) {
                    $specData->value('message') !== null        => SpecType::MessageModel,
                    $specData->value('ontology') !== null       => SpecType::Ontology,
                    $specData->value('jsonSchemaSpec') !== null => SpecType::JsonSchemaSpecification,
                    $specData->value('technicalSpec') !== null  => SpecType::TechnicalStandard,
                    $specData->value('taxonomySpec') !== null   => SpecType::Taxonomy,
                    $specData->value('externalSpec') !== null   => SpecType::ExternalSpec,
                    default => throw new UnsupportedException("Unknown specification type for specification {$specification->id}")
                };

                foreach ($specData->all('versions') as $versionData) {
                    $specVersion = new SpecVersion(
                        model: $specification,
                        id: $versionData->getId(),
                        versionId: $versionData->value('versionId'),
                        status: $versionData->value('status')
                    );
                    $specVersion->id = $versionData->mandatoryValue('id');
                    $specVersion->rootNode = $versionData->value('messageRootNode');
                    $specVersion->publicationDate = $versionData->value('publicationDate');
                    $specification->addVersion($specVersion);
                }
                $project->specifications[] = $specification;
            }
            $projects[] = $project;
        }
        return $projects;
    }

    public function getUri(string $baseUri): string
    {
        return $baseUri . "/projects/{$this->id}";
    }

    public function getPublisher(string $baseUri): Agent
    {
        $uri = match (true) {
            !is_null($this->ownerGroupName)     => $baseUri . "/groups/" . urlencode($this->ownerGroupName),
            !is_null($this->ownerAccountName)   => $baseUri . "/accounts/" . urlencode($this->ownerAccountName),
            default                             => $baseUri . "/communities/-/", // Singleton or unknown, the main community. Shouldn't be the same as BaseURI.
        };

        return new Agent(
            uri: $uri,
            properties: ['name' => [$this->getOwnerName() ?? $baseUri]] // Use server URL as name for not-owned projects.
        );
    }

    /**
     * Owner name equals to project group or account otherwise defaults to environment name
     */
    public function getOwnerName(): ?string
    {
        return $this->ownerGroupName ?? $this->ownerAccountName;
    }

    public function getHomepage(string $baseURL): string
    {
        // There is no page for viewing a single project.
        // TODO Path needs to be changed when migrating to frontend v3
        return  $baseURL . '/#/Projects';
    }

    public function toCatalogue(string $environmentURL): Catalogue
    {
        return new Catalogue(
            uri: $this->getUri($environmentURL),
            properties: [
                'title'         => [$this->name],
                'description'   => ["Collection of specifications for project {$this->name}"],
                'homepage'      => new Document(uri: $this->getHomepage($environmentURL)),
                'publisher'     => $this->getPublisher($environmentURL),
                'dataset'       => array_map(
                    fn (Specification $dataset) => $dataset->toDataset($environmentURL),
                    $this->specifications
                ),
            ]
        );
    }
}
