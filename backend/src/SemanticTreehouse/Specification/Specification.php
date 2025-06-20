<?php

namespace SemanticTreehouse\Specification;

use PHP_DCAT_AP\DCAT\Dataset;
use PHP_DCAT_AP\DCAT\Document;
use SemanticTreehouse\Specification\SpecVersion;
use SemanticTreehouse\Specification\SpecType;

class Specification
{
    /**
     * Name of data model / ontology
     *
     * @var string
     */
    public $name;

    /**
     * The project this model (specification) belongs to
     *
     * @var \SemanticTreehouse\Core\Project
     */
    public $project;

    /**
     * List of version of this model
     *
     * @var \SemanticTreehouse\Specification\SpecVersion[]
     */
    public $versions = [];

    /**
     * Ampersand (database) identifier of specification
     * Format is like `Specification_<UUIDv4>`
     *
     * @var string|null
     */
    public ?string $id = null;

    /**
     * User provided specification identifier/slug
     *
     * @var string|null
     */
    public ?string $specId = null;

    public ?string $shortDescription = null;

    public ?string $description = null;

    // Used for DCAT Export, Possible values are Message, Ontology, JsonSchema, Taxonomy, ExternalSpec, TechnicalStandard
    public ?SpecType $specType = null;

    public function __construct(string $name)
    {
        $this->name = $name;
    }

    public function makeVersion(string $id, ?string $versionId = null, ?string $status = null): SpecVersion
    {
        return $this->versions[] = new SpecVersion($this, $id, $versionId, $status);
    }

    public function addVersion(SpecVersion $modelVersion)
    {
        $this->versions[] = $modelVersion;
    }

    public function __toString(): string
    {
        return $this->name;
    }

    public function getUri(string $baseUri): string
    {
        return $baseUri . '/specifications/' . urlencode($this->specId);
    }

    public function getDescription(): string
    {
        return $this->description ?? $this->shortDescription ?? "Specification '{$this->name}' of type {$this->specType?->name}";
    }

    /**
     * Gives the landing page for a certain spec based on a base URL and ID.
     */
    public function getLandingPageUrl(string $baseURL): string
    {
        // TODO Change landing page URLs after migration to frontend v3
        return $baseURL . match ($this->specType) {
            SpecType::ExternalSpec              => '/#/External_32_specification/' . $this->id,
            SpecType::JsonSchemaSpecification   => '/#/Json_32_Schema_32_Specification/' . $this->id,
            SpecType::MessageModel              => '/#/Message_32_model/' . $this->id,
            SpecType::Ontology                  => '/#/Ontology_32_model/' . $this->id,
            SpecType::TechnicalStandard         => '/#/Technical_32_standard/' . $this->id,
            SpecType::Taxonomy                  => '/#/Taxonomy/' . $this->id,
            default                             => '/#/Projects'
        };
    }

    public function toDataset(string $environmentURL): Dataset
    {
        // Id is set to be URI, and is taken to be serverURL
        return new Dataset(
            uri: $this->getUri($environmentURL),
            properties: [
                'title'         => [$this->name],
                'description'   => [$this->getDescription()],
                'identifier'    => [$this->getUri($environmentURL)],
                'publisher'     => $this->project->getPublisher($environmentURL),
                'landingPage'   => [new Document(uri: $this->getLandingPageUrl($environmentURL))],
                'hasVersion'    => array_map(
                    fn (SpecVersion $modelVersion) => $modelVersion->toDataset($environmentURL),
                    $this->versions
                ),
            ]
        );
    }
}
