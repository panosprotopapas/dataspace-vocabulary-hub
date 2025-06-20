<?php

namespace SemanticTreehouse\FIT\Spreadsheet;

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Worksheet\Row;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;

class SpreadsheetGenerator
{
    protected Spreadsheet $file;
    protected MessageSpecification $msgSpec;

    protected const COL_START = 'A';
    protected const HEADERS = [
        ['heading' => 'Mult', 'width' => 44 ],
        ['heading' => 'Message tree', 'width' => 300 ],
        ['heading' => 'Element name', 'width' => 200 ],
        ['heading' => 'Type', 'width' => 200 ],
        ['heading' => 'Base datatype', 'width' => 200 ],
        ['heading' => 'Definition', 'width' => 300 ],
        ['heading' => 'Is attibute?', 'width' => 80 ],
        ['heading' => 'Path', 'width' => 300 ],
        ['heading' => 'STH identifier', 'width' => 210 ],
    ];

    protected function __construct(MessageSpecification $msgSpec)
    {
        $this->file = new Spreadsheet();
        $this->file->removeSheetByIndex(0); // remove the default 'Worksheet'
        $this->msgSpec = $msgSpec;
    }

    protected function colEnd(): string
    {
        return range(self::COL_START, 'ZZ')[(count(self::HEADERS) - 1)];
    }

    protected function processElement(Worksheet $sheet, ElementInterface $element, int $rowIndex, int $level = 0): int
    {
        // Element itself
        $this->addElementToRow($sheet, $element, $rowIndex, $level);

        $rowIndex++;

        // Process sub elements
        foreach (
            $element->getSubElements(
                orderBySeqNr: true,
                includeAttributes: true,
                includeInvisible: false,
                strictOnDuplicateNames: false, // for spreadsheet export we don't need to restrict duplicate element names
            ) as $subElement
        ) {
            $rowIndex = $this->processElement($sheet, $subElement, $rowIndex, $level + 1);
        }

        return $rowIndex;
    }

    protected function addHeader(Worksheet $sheet, int $rowIndex): void
    {
        $headers = self::HEADERS; // copy array
        $row = new Row($sheet, $rowIndex);
        foreach ($row->getCellIterator(self::COL_START, $this->colEnd()) as $cell) {
            $cell->getStyle()->getFont()->setBold(true);
            $cell->setValue(array_shift($headers)['heading']);
        }
    }

    protected function addElementToRow(Worksheet $sheet, ElementInterface $element, int $rowIndex, int $level): void
    {
        $row = new Row($sheet, $rowIndex);

        $prefix = $level < 1 ? '' : str_repeat('|--', $level) . ' ';
        $data = [
            "{$element->getMinMultiplicity()}.." . ($element->getMaxMultiplicity() ?? 'n'),
            $prefix . $element->getName(),
            $element->getName(),
            $element->getType()->getName(),
            $element->getType()->getXmlDatatypeName(),
            $element->getDefinition(),
            $element->isAttribute() ? 'yes' : '',
            $element->getPath(false),
            $element->getId(),
        ];

        foreach ($row->getCellIterator(self::COL_START, $this->colEnd()) as $cell) {
            $cell->setValue(array_shift($data));
        }
    }

    protected function setDefaultColumnWidths(Worksheet $sheet): void
    {
        $headers = self::HEADERS;
        foreach (range(self::COL_START, $this->colEnd()) as $column) {
            $sheet->getColumnDimension($column)->setWidth(array_shift($headers)['width'], 'px');
        }
    }

    public static function fromMessageSpecification(MessageSpecification $msgSpec): Spreadsheet
    {
        $generator = new self($msgSpec);

        $sheet = new Worksheet(
            $generator->file,
            mb_substr($msgSpec->getRootElement()->getName(), 0, 30) // maximum 31 characters allowed in sheet title
        );
        $generator->file->addSheet($sheet);

        $generator->addHeader($sheet, 1);
        $generator->processElement($sheet, $msgSpec->getRootElement(), 2);
        $generator->setDefaultColumnWidths($sheet);

        return $generator->file;
    }
}
