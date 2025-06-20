<?php

namespace SemanticTreehouse\FIT\Wizard;

use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\FIT\Wizard\ClassDTO;
use SemanticTreehouse\FIT\Wizard\PropertyDTO;
use SemanticTreehouse\Specification\ValueRestrictionSet;

class CsvAdapter extends AbstractAdapter
{
    public function getClassDTOForElement(ElementInterface $element): ClassDTO
    {
        return ClassDTO::fromUnknown("Not implemented for CSV Adapter");
    }

    public function toPropertyDTO(string $columnName, int $order): PropertyDTO
    {
        $valueRestrictions = new ValueRestrictionSet();
        $baseDatatypeUri = 'http://www.w3.org/2001/XMLSchema#string';
        
        return new PropertyDTO([
            'min'               => 0,
            'max'               => 1,
            'targetClass'       => $baseDatatypeUri,
            'baseDatatypeUri'   => $baseDatatypeUri,
            'prio'              => $order,
            'propertyType'      => 'rdf:Property', // for now we don't distinguish between object and datatype properties here
            'property'          => [
                'uri'           => null,
                'name'          => static::csvColToXmlName($columnName),
                'label'         => $columnName,
                'definition'    => null,
                'isAttribute'   => false,
                'businessRules' => [],
                'restrictions'  => [],
                'codelists'     => [],
                'allowedValues' => $valueRestrictions->allowedValues,
                'fixedValue'    => $valueRestrictions->fixedValue,
                'minInclusive'  => $valueRestrictions->minInclusive,
                'maxInclusive'  => $valueRestrictions->maxInclusive,
                'minExclusive'  => $valueRestrictions->minExclusive,
                'maxExclusive'  => $valueRestrictions->maxExclusive,
                'floatDigits'   => $valueRestrictions->fractionDigits,
                'totalDigits'   => $valueRestrictions->totalDigits,
                'minLength'     => $valueRestrictions->minLength,
                'maxLength'     => $valueRestrictions->maxLength,
                'length'        => $valueRestrictions->length,
                'textPattern'   => $valueRestrictions->pattern,
                'exampleValues' => [],
                'notes'         => [],
                'gdprFlag'      => false,
                'gdprNote'      => null,
                'metadata'      => [],
            ],
        ]);
    }
    
    /**
     * Convert csv column name to valid xml element name by replacing invalid chars.
     *
     * @see https://www.w3schools.com/xml/xml_elements.asp
     */
    public static function csvColToXmlName(string $csvColName): string
    {
        // Replace invalid characters with underscores
        $xmlName = preg_replace('/[^a-zA-Z0-9._-]/', '_', $csvColName);

        // Ensure the name starts with a letter or underscore
        if (!preg_match('/^[a-zA-Z_]/', $xmlName)) {
            $xmlName = '_' . $xmlName;
        }

        // Ensure the name does not start with "xml" (case-insensitive)
        if (preg_match('/^xml/i', $xmlName)) {
            $xmlName = '_' . $xmlName;
        }

        return $xmlName;
    }
}
