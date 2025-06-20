<?php

namespace SemanticTreehouse\Specification\Taxonomy;

use Ampersand\Interfacing\Resource;

use function SemanticTreehouse\Utils\sortAlphanum;

class TaxonomyConcept
{
    public string $id;
    public string $localName;
    public ?string $prefLabel;
    public array $altLabels = [];
    public ?string $definition;
    public ?int $seqNr;
    public ?string $references;
    public array $notes = [];
    /** @var string[] */
    public array $broader = [];
    /** @var string[] */
    public array $narrower = [];
    /** @var array<string, ?string> key values for the metadata types*/
    public array $metadata = [];
    public TaxonomyVersion $taxonomy;
    
    public static function fromResource(Resource $conceptResource, TaxonomyVersion $taxonomy): TaxonomyConcept
    {
        $concept = new TaxonomyConcept();
        $concept->id = $conceptResource->mandatoryValue('id');
        $concept->localName = $conceptResource->mandatoryValue('localName');
        $concept->prefLabel = $conceptResource->value('label');
        $concept->altLabels = $conceptResource->values('altLabel');
        $concept->definition = $conceptResource->value('definition');
        $concept->seqNr = is_null($conceptResource->value('seqNr')) ? null : (int) $conceptResource->value('seqNr');
        $concept->references = $conceptResource->value('references');
        $concept->notes = $conceptResource->values('note');
        
        foreach ($conceptResource->all('broader') as $resource) {
            $concept->broader[] = $resource->getId();
        }

        foreach ($conceptResource->all('narrower') as $resource) {
            $concept->narrower[] = $resource->getId();
        }

        foreach ($conceptResource->all('metadata') as $metadataResource) {
            $type = $metadataResource->value('type');
            if ($type !== null) {
                $concept->metadata[$type] = $metadataResource->value('value');
            }
        }

        $concept->taxonomy = $taxonomy;
        return $concept;
    }

    public function getURI(): string
    {
        return $this->taxonomy->taxonomyURI . $this->localName;
    }

    // Looks up concepts from taxonomy.
    public function getBroader(bool $sort = false): array
    {
        $broaderConcepts = [];
        foreach ($this->broader as $broaderId) {
            $concept = $this->taxonomy->getConceptById($broaderId);
            if (isset($concept)) {
                $broaderConcepts[] = $this->taxonomy->getConceptById($broaderId);
            }
        }

        if ($sort) {
            self::sortConcepts($broaderConcepts);
        }

        return $broaderConcepts;
    }

    /**
     * @return \SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept[]
     */
    public function getNarrower(bool $sort = true): array
    {
        $narrowerConcepts = [];
        foreach ($this->narrower as $narrowerId) {
            $concept = $this->taxonomy->getConceptById($narrowerId);
            if (isset($concept)) {
                $narrowerConcepts[] = $this->taxonomy->getConceptById($narrowerId);
            }
        }

        if ($sort) {
            self::sortConcepts($narrowerConcepts);
        }

        return $narrowerConcepts;
    }

    public static function sortConcepts(array &$concepts): void
    {
        usort(
            $concepts,
            function (TaxonomyConcept $concept1, TaxonomyConcept $concept2) {
                return sortAlphanum(
                    $concept1->seqNr ?? $concept1->localName,
                    $concept2->seqNr ?? $concept2->localName
                );
            }
        );
    }
}
