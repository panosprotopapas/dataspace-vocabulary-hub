<?php

namespace SemanticTreehouse\Specification\Taxonomy\GeneratorStyle;

use SemanticTreehouse\Specification\MetadataType;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept;

/**
 * Columns style displays the tree by making a column per (parent-child) level.
 * This way it has a variable number of columns.
 *
 * TODO remove unused 'level' columns if the export uses less than max levels
 */
class ColumnsStyle implements GeneratorStyleInterface
{
    protected const PRE_HEADERS = [
        ['heading' => 'Level', 'width' => 44],
    ];
    protected const MID_HEADERS = [
        ['heading' => 'Concept name', 'width' => 200],
        ['heading' => 'Preferred label', 'width' => 200],
        ['heading' => 'Alternative label', 'width' => 200],
        ['heading' => 'Definition', 'width' => 300],
        ['heading' => 'URI', 'width' => 300],
    ];
    protected const POST_HEADERS = [
        ['heading' => 'STH identifier', 'width' => 210],
    ];

    protected int $maxLevelsDeep;
    protected array $headers = [];
    /**@var array<string, MetadataType> $metadataTypes  Holds the metadatatypes of the project to be included in exports. */
    protected array $metadataTypes = [];

    public function __construct(int $maxLevelsDeep, array $metadataTypes)
    {
        $this->maxLevelsDeep = $maxLevelsDeep;
        $this->metadataTypes = $metadataTypes;
    }

    public function getHeaders(): array
    {
        if (empty($headers)) {
            $headers = array_merge(
                self::PRE_HEADERS,
                array_map(fn ($level) => ['heading' => "level $level", 'width' => 200], range(0, $this->maxLevelsDeep)),
                self::MID_HEADERS,
                array_map(fn (MetadataType $metadataType) => ['heading' => $metadataType->label, 'width' => 200], $this->metadataTypes),
                self::POST_HEADERS,
            );
        }
        return $headers;
    }

    public function getDataRowForConcept(TaxonomyConcept $concept, int $level, array $parentConceptLabels = []): array
    {
        $conceptTreeList = array_pad($parentConceptLabels, $this->maxLevelsDeep + 1, '');
        $conceptTreeList[$level] = $concept->prefLabel ?? '<no label>';
        return [
            $level,
            ...$conceptTreeList,
            $concept->localName,
            $concept->prefLabel,
            implode(", ", $concept->altLabels),
            $concept->definition,
            $concept->getURI(),
            ...array_map(fn (MetadataType $metadataType) => $concept->metadata[$metadataType->type ?? ""] ?? "", $this->metadataTypes),
            $concept->id,
        ];
    }

    public function getMaxLevelsDeep(): int
    {
        return $this->maxLevelsDeep;
    }
}
