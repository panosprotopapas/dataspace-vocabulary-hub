<?php

namespace SemanticTreehouse\Specification\Taxonomy;

use Ampersand\AmpersandApp;
use Ampersand\Interfacing\ResourceList;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\Specification\MetadataType;

class TaxonomyVersion
{
    public string $taxonomyURI;
    public string $id;
    public ?string $versionURI;
    public ?string $description;
    public string $name;
    public ?string $versionId;
    public ?string $versionStatus;
    public ?string $predecessorURI;
    public array $creatorOrgs = [];
    public ?string $createdDate;
    public array $projectMetadataTypes = [];

    /** @var \SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept[] */
    public array $concepts = [];

    /** @var \SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept[] */
    protected array $topLevelConcepts = [];

    public function getName(): string
    {
        return $this->name;
    }

    public function getConceptById(string $id): ?TaxonomyConcept
    {
        return $this->concepts[$id];
    }

    public function hasConcept(string $id): bool
    {
        return array_key_exists($id, $this->concepts);
    }

    /**
     * @return \SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept[]
     */
    public function getTopLevelConcepts(bool $sort = true): array
    {
        // When top level concepts are specified explicitly, use those
        if (!empty($this->topLevelConcepts)) {
            $concepts = $this->topLevelConcepts;
        
        // Otherwise default to concepts that don't have a broader concept
        } else {
            $concepts = array_filter(
                $this->concepts,
                fn (TaxonomyConcept $concept) => empty($concept->getBroader())
            );
        }

        if ($sort) {
            TaxonomyConcept::sortConcepts($concepts);
        }
        
        return $concepts;
    }

    public static function fromCustomQuery(AmpersandApp $app, string $id): TaxonomyVersion
    {
        $query = file_get_contents(__DIR__ . '/get-taxonomy-concepts.sql');
        $query = str_replace('_VERSIONID', $id, $query); // puts the taxonomy version identifier in the WHERE clause

        $result = $app->getDefaultStorage()->executeCustomSQLQuery($query);

        if ($result === true || $result === false) {
            throw new ServerErrorException("Custom query for taxonomy version concepts returns boolean; array expected");
        }

        $version = TaxonomyVersion::fromResource(id: $id, withConcepts: false);  // We only use the metadata not the concepts part of the generated query.

        foreach ($result as $row) {
            if ($version->hasConcept($row['id'])) {
                // Rows are grouped by combination of concept and metadata
                $concept = $version->getConceptById($row['id']);
            } else {
                $concept = $version->concepts[$row['id']] = new TaxonomyConcept();
                $concept->id = $row['id'];
                $concept->taxonomy = $version;
                $concept->localName = $row['localName'];
                $concept->prefLabel = $row['prefLabel'];
                $concept->definition = $row['defintion'];
                $concept->seqNr = $row['seqNr'];
                
                if ($row['narrower'] !== null) {
                    $concept->narrower = explode(',', $row['narrower']);
                }

                if ($row['broader'] !== null) {
                    $concept->broader = explode(',', $row['broader']);
                }

                if ($row['altLabel'] !== null) {
                    $concept->altLabels = explode('__;__', $row['altLabel']);
                }
            }

            // Add meta data, add only project meta types, `type` is Ampersand ID of MetadataType.
            if (array_key_exists($row['meta_type'], $version->projectMetadataTypes)) {
                $concept->metadata[$row['meta_type']] = $row['meta_value'];
            }
        }

        return $version;
    }

    public static function fromResource(string $id, bool $withConcepts = true): TaxonomyVersion
    {
        $resource = ResourceList::makeFromInterface($id, 'TaxonomyData')->one($id);

        $version = new TaxonomyVersion();

        $version->taxonomyURI = $resource->mandatoryValue('taxonomyURI');
        $version->id = $resource->mandatoryValue('taxonomyId');
        $version->versionURI = $resource->value('taxonomyVersionURI');
        $version->description = $resource->value('description');
        $version->name = $resource->mandatoryValue('name');
        $version->versionId = $resource->value('versionId');
        $version->versionStatus = $resource->value('versionStatus');
        $version->predecessorURI = $resource->value('predecessorURI');
        $version->creatorOrgs[] = $resource->values('creatorOrg');
        $version->createdDate = $resource->value('createdDate');

        // Allow for this method to only give taxonomyversion metadata for CSV generation that has custom query for the concepts.
        if ($withConcepts === true) {
            foreach ($resource->all('concepts') as $conceptResource) {
                $version->concepts[$conceptResource->getId()] = TaxonomyConcept::fromResource($conceptResource, $version);
            }
            
            foreach ($resource->all('topLevelConcepts') as $conceptResource) {
                $concept = $version->getConceptById($conceptResource->getId());
                
                if (!is_null($concept)) {
                    $version->topLevelConcepts[] = $concept;
                }
            }
        }

        foreach ($resource->all('projectMetadataTypes') as $metadataTypeResource) {
            $version->projectMetadataTypes[$metadataTypeResource->mandatoryValue('type')] =
            new MetadataType(
                key: $metadataTypeResource->mandatoryValue('key'),
                label: $metadataTypeResource->mandatoryValue('label'),
                type: $metadataTypeResource->value('type'),
                description: $metadataTypeResource->value('description'),
            );
        }

        return $version;
    }
}
