<?php

namespace SemanticTreehouse\Specification\Taxonomy\GeneratorStyle;

use SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept;

/**
 * Style of Excel type to generate from taxonomy version, determines how levels are displayed in the resulting file.
 * Impacts what goes into headers and rows.
 */
interface GeneratorStyleInterface
{
    /**
     * @return non-empty-list<array>
     */
    public function getHeaders(): array;

    public function getDataRowForConcept(TaxonomyConcept $concept, int $level, array $parentConceptLabels = []): array;

    public function getMaxLevelsDeep(): int;
}
