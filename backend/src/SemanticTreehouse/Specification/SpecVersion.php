<?php

namespace SemanticTreehouse\Specification;

use PHP_DCAT_AP\DCAT\Dataset;
use PHP_DCAT_AP\DCAT\Document;
use PHP_DCAT_AP\DCAT\Literal;
use SemanticTreehouse\DCAT\DistributionFactory;
use SemanticTreehouse\Specification\Specification;

class SpecVersion
{
    public Specification $model;

    /**
     * Version identifier (e.g. 1.0)
     * Value does NOT contain 'v' or something like that
     *
     * @var string
     */
    public $versionId;

    /**
     * Status tag of this version (e.g. CONCEPT, DRAFT, FINAL, ..)
     *
     * @var string|null
     */
    public $status = null;

    /**
     * Ampersand (database) identifier of specification
     * Format is like `SpecVersion_<UUIDv4>`
     */
    public string $id;

    /**
     * Root node in case of a message model spec.
     */
    public ?string $rootNode = null;

    public ?string $publicationDate = null;

    public string $prefLanguage = 'en';

    public function __construct(Specification $model, string $id, ?string $versionId = null, ?string $status = null)
    {
        $this->model = $model;
        $this->id = $id;
        $this->versionId = $versionId ?? '';
        $this->status = $status;
    }

    public function getNameAndVersion(): string
    {
        return $this->versionId === '' ? $this->model->name : "{$this->model->name} v{$this->versionId}";
    }

    public function getVersionStatus(): string
    {
        return $this->versionId . (!is_null($this->status) ? " ({$this->status})" : "");
    }

    public function __toString(): string
    {
        return "{$this->model->name} version {$this->getVersionStatus()}";
    }

    public function getUri(string $baseUri): string
    {
        return $baseUri . '/specversions/' . $this->id;
    }

    public function getLandingPageUrl(string $baseUrl): string
    {
        // For now, choose to get the landing page for the Specification (it may contain different Export links).
        // (though for some specversions a specific view exists).
        return $this->model->getLandingPageUrl($baseUrl);
    }

    public function toDataset(string $environmentURL): Dataset
    {
        $properties = [
            'title'                 => [$this->getNameAndVersion()],
            'description'           => [$this->model->getDescription()],
            'identifier'            => [$this->getUri($environmentURL)],
            'publisher'             => $this->model->project->getPublisher($environmentURL),
            'landingPage'           => [new Document(uri: $this->getLandingPageUrl($environmentURL))],
            'datasetDistribution'   => DistributionFactory::distributionsFrom(
                modelVersion: $this,
                environmentURL: $environmentURL
            )
        ];
        if ($this->getVersionStatus() !== '') {
            $properties['version'] = new Literal($this->getVersionStatus());
        }
        if ($this->publicationDate !== null) {
            $properties['releaseDate'] = new Literal($this->publicationDate, datatype: 'xsd:date');
        }
        return new Dataset(
            uri: $this->getUri($environmentURL),
            properties: $properties
        );
    }
}
