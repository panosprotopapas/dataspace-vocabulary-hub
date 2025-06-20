<?php

namespace SemanticTreehouse\Specification\Codelist;

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Worksheet\Row;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class SpreadsheetGenerator
{
    protected Spreadsheet $file;
    protected Codelist $codelist;

    protected function __construct(Codelist $codelist)
    {
        $this->file = new Spreadsheet();
        $this->file->removeSheetByIndex(0); // remove the default 'Worksheet'
        $this->codelist = $codelist;
    }

    protected function addCodes(Worksheet $sheet, Codelist $codelist, int $rowIndex = 1): void
    {
        // Header
        $row = new Row($sheet, $rowIndex);
        foreach ($row->getCellIterator('A', 'F') as $cell) {
            $cell->getStyle()->getFont()->setBold(true);

            $value = match ($cell->getColumn()) {
                'A' => 'Code',
                'B' => 'Description',
                'C' => 'Added',
                'D' => 'Removed',
                'E' => 'Status',
                'F' => 'Note',
            };
            $cell->setValue($value);
        }

        // Add row for each code
        foreach ($codelist->getCodelistEntries(true) as $entry) {
            $rowIndex++;
            $this->addCodeToRow($sheet, $entry, $rowIndex);
        }

        // Set column widths
        $sheet->getColumnDimension('A')->setWidth(200, 'px');
        $sheet->getColumnDimension('B')->setWidth(300, 'px');
        $sheet->getColumnDimension('C')->setWidth(100, 'px');
        $sheet->getColumnDimension('D')->setWidth(100, 'px');
        $sheet->getColumnDimension('E')->setWidth(100, 'px');
        $sheet->getColumnDimension('F')->setWidth(300, 'px');
    }

    protected function addCodeToRow(Worksheet $sheet, CodelistEntry $entry, int $rowIndex): void
    {
        $row = new Row($sheet, $rowIndex);

        foreach ($row->getCellIterator('A', 'F') as $cell) {
            $value = match ($cell->getColumn()) {
                'A' => $entry->code,
                'B' => $entry->description,
                'C' => $entry->dateAdded,
                'D' => $entry->dateRemoved,
                'E' => $entry->status,
                'F' => implode(PHP_EOL, $entry->notes),
            };
            $cell->setValue($value);
        }
    }

    public static function fromCodelist(Codelist $codelist): Spreadsheet
    {
        $generator = new self($codelist);

        $sheet = new Worksheet($generator->file, 'Codes'); // maximum 31 characters allowed in sheet title
        $generator->file->addSheet($sheet);
        $generator->addCodes($sheet, $codelist);

        return $generator->file;
    }
}
