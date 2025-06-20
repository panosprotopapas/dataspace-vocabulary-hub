<?php

namespace SemanticTreehouse\Specification\Taxonomy\Generator;

use Generator;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyVersion;
use SemanticTreehouse\Specification\Taxonomy\GeneratorStyle\GeneratorStyleInterface;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept;

class CsvGenerator
{
    protected TaxonomyVersion $taxonomyVersion;
    protected GeneratorStyleInterface $generatorStyle;

    public function __construct(
        TaxonomyVersion $taxonomyVersion,
        GeneratorStyleInterface $generatorStyle,
    ) {
        $this->taxonomyVersion = $taxonomyVersion;
        $this->generatorStyle = $generatorStyle;
    }

    protected function addConcept(TaxonomyConcept $concept, int $level = 0, array $parentLabels = [])
    {
        yield self::toCSV($this->generatorStyle->getDataRowForConcept($concept, $level, $parentLabels));

        $level++;
        $parentLabels[] = $concept->prefLabel ?? '<no prefLabel>'; // add current concept to list of parent labels for children to reference
        
        // Stop here if max level is set and reached
        if ($level > $this->generatorStyle->getMaxLevelsDeep()) {
            return;
        }

        foreach ($concept->getNarrower() as $narrower) {
            yield from $this->addConcept($narrower, $level, $parentLabels);
        }
    }

    protected function yieldHeader()
    {
        yield self::toCSV(
            fields: array_map(
                fn ($header) => $header['heading'],
                array_values($this->generatorStyle->getHeaders())
            ),
            isHeader: true
        );
    }

    /**
     * @return Generator<string>
     */
    public function getTopLevelConcepts(): Generator
    {
        yield from $this->yieldHeader();

        foreach ($this->taxonomyVersion->getTopLevelConcepts() as $concept) {
            yield from $this->addConcept($concept);
        }
    }

    /**
     * @param \SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept $concept
     * @return Generator<string>
     */
    public function getConcept(TaxonomyConcept $concept): Generator
    {
        yield from $this->yieldHeader();
        
        yield from $this->addConcept($concept);
    }

    public static function toCSV(array $fields, bool $isHeader = false): string
    {
        $handle = fopen('php://memory', 'r+');

        if ($isHeader === true) {
            // Add BOM to fix UTF-8 in Excel
            fputs($handle, (chr(0xEF) . chr(0xBB) . chr(0xBF)));
        }

        if (fputcsv($handle, $fields, ';') === false) {
            throw new ServerErrorException("Something went wrong writing array to CSV");
        }

        rewind($handle);
        $value = stream_get_contents($handle);
        fclose($handle);

        return $value;
    }
}
