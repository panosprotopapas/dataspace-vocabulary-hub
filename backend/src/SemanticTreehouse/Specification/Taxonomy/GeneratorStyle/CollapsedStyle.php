<?php

namespace SemanticTreehouse\Specification\Taxonomy\GeneratorStyle;

use SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept;

/**
 * Collapsed Style makes one column for the concept localname and uses special annotation |-- for indicating sub-levels.
 * This way it has only fixed number of columns.
 */
class CollapsedStyle implements GeneratorStyleInterface
{
    protected const HEADERS = [
        ['heading' => 'Level', 'width' => 44 ],
        ['heading' => 'Taxonomy tree', 'width' => 300 ],
        ['heading' => 'Concept name', 'width' => 200 ],
        ['heading' => 'Preferred label', 'width' => 200 ],
        ['heading' => 'Alternative label', 'width' => 200 ],
        ['heading' => 'Definition', 'width' => 300 ],
        ['heading' => 'URI', 'width' => 300 ],
        ['heading' => 'STH identifier', 'width' => 210 ],
    ];

    public function __construct(public int $maxLevelsDeep)
    {
    }

    public function getHeaders(): array
    {
        return self::HEADERS;
    }

    public function getDataRowForConcept(TaxonomyConcept $concept, int $level, array $parentConceptLabels = []): array
    {
        return [
            $level,
            $level < 1 ? '' : str_repeat('|--', $level) . ' ' . $concept->localName, // Tree-style label
            $concept->localName,
            $concept->prefLabel,
            implode(", ", $concept->altLabels),
            $concept->definition,
            $concept->getURI(),
            $concept->id,
        ];
    }

    public function getMaxLevelsDeep(): int
    {
        return $this->maxLevelsDeep;
    }
}
