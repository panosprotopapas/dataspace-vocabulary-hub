<?php

namespace SemanticTreehouse\Specification\Taxonomy\Generator;

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Worksheet\Row;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use SemanticTreehouse\Specification\Taxonomy\GeneratorStyle\GeneratorStyleInterface;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyVersion;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept;

class SpreadsheetGenerator
{
    protected Spreadsheet $file;
    protected TaxonomyVersion $taxonomyVersion;
    protected GeneratorStyleInterface $generatorStyle;
    protected ?string $colEnd = null;

    protected const COL_START = 'A';

    public function __construct(
        TaxonomyVersion $taxonomyVersion,
        GeneratorStyleInterface $generatorStyle,
    ) {
        $this->taxonomyVersion = $taxonomyVersion;
        $this->generatorStyle = $generatorStyle;

        $this->file = new Spreadsheet();
        $this->file->removeSheetByIndex(0); // remove the default 'Worksheet'
    }

    protected function colEnd(): string
    {
        if ($this->colEnd === null) {
            $this->colEnd = Coordinate::stringFromColumnIndex(count($this->generatorStyle->getHeaders())); // A = 1 in the Excel counting.
        }
        return $this->colEnd;
    }

    protected function addHeader(Worksheet $sheet, int $rowIndex): void
    {
        $headers = $this->generatorStyle->getHeaders(); // copy array
        $row = new Row($sheet, $rowIndex);
        foreach ($row->getCellIterator(self::COL_START, $this->colEnd()) as $cell) {
            $cell->getStyle()->getFont()->setBold(true);
            $cell->setValue(array_shift($headers)['heading']);
        }

        $this->setDefaultColumnWidths($sheet);
        $this->applyCustomStyling($sheet);
    }

    protected function applyCustomStyling(Worksheet $sheet): void
    {
        // Align left for all columns
        $sheet->getStyle('A:' . $this->colEnd())->getAlignment()->setHorizontal(\PhpOffice\PhpSpreadsheet\Style\Alignment::HORIZONTAL_LEFT);
    }

    protected function setDefaultColumnWidths(Worksheet $sheet): void
    {
        $headers = $this->generatorStyle->getHeaders();
        foreach (range(self::COL_START, $this->colEnd()) as $column) {
            $sheet->getColumnDimension($column)->setWidth(array_shift($headers)['width'], 'px');
        }
    }

    protected function addConcept(Worksheet $sheet, TaxonomyConcept $concept, int $rowIndex, int $level = 0, array $parentLabels = []): int
    {
        // Concept itself
        $this->addConceptToRow($sheet, $concept, $rowIndex, $level, $parentLabels);

        $rowIndex++;
        $level++;
        // Add this guy to list of parent labels for children to reference.
        $parentLabels[] = $concept->prefLabel ?? '<no prefLabel>';

        // Stop here if max level is set and reached
        if ($level > $this->generatorStyle->getMaxLevelsDeep()) {
            return $rowIndex;
        }

        // Process narrower concepts
        foreach ($concept->getNarrower(sort: true) as $narrower) {
            $rowIndex = $this->addConcept($sheet, $narrower, $rowIndex, $level, $parentLabels);
        }

        return $rowIndex;
    }

    protected function addConceptToRow(Worksheet $sheet, TaxonomyConcept $concept, int $rowIndex, int $level, array $parentLabels): void
    {
        $row = new Row($sheet, $rowIndex);

        $data = $this->generatorStyle->getDataRowForConcept($concept, $level, $parentLabels);

        foreach ($row->getCellIterator(self::COL_START, $this->colEnd()) as $cell) {
            $cell->setValue(array_shift($data));
        }
    }

    protected function addSheet(): Worksheet
    {
        $sheet = new Worksheet(
            $this->file,
            mb_substr($this->taxonomyVersion->getName(), 0, 30) // maximum 31 characters allowed in sheet title
        );
        $this->file->addSheet($sheet);
        return $sheet;
    }

    public function getTopLevelConcepts(): Spreadsheet
    {
        $sheet = $this->addSheet();
        $this->addHeader($sheet, 1);

        $rowIndex = 2;
        foreach ($this->taxonomyVersion->getTopLevelConcepts(sort: true) as $concept) {
            $rowIndex = $this->addConcept($sheet, $concept, $rowIndex);
        }

        return $this->file;
    }

    public function getConcept(TaxonomyConcept $concept): Spreadsheet
    {
        $sheet = $this->addSheet();
        $this->addHeader($sheet, 1);
        $this->addConcept($sheet, $concept, 2);
        
        return $this->file;
    }
}
