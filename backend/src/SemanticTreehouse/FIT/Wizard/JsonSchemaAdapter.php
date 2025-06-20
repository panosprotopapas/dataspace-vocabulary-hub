<?php

namespace SemanticTreehouse\FIT\Wizard;

use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\UnsupportedException;
use SemanticTreehouse\FIT\JSON\JSchemaHelper;
use SemanticTreehouse\FIT\JSON\PointerHelper;
use SemanticTreehouse\FIT\JSON\SimpleTypeMapper;
use SemanticTreehouse\FIT\Wizard\ClassDTO;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Specification\ValueRestrictionSet;
use Swaggest\JsonDiff\Exception as JDiffException;
use Swaggest\JsonDiff\JsonPointer;
use Swaggest\JsonSchema\Schema;
use Swaggest\JsonSchema\Exception\Error as JSchemaError;
use Swaggest\JsonSchema\Exception as JSchemaException;
use Swaggest\JsonSchema\SchemaContract;

use function SemanticTreehouse\Utils\flatmap;

class JsonSchemaAdapter extends AbstractAdapter
{
    protected Schema $schema;

    public function __construct(MessageSpecification $msgSpec)
    {
        $this->schema = $msgSpec->getJsonSchema();
    }

    public function getClassDTOForElement(ElementInterface $element): ClassDTO
    {
        $uri = $element->getClassUri();
        $msgSpec = $element->getMessageSpec();
        $jsonPointer = $element->getJsonPointer() ?? ""; // if pointer is null, we assume empty pointer

        try {
            $schemaOfElement = JsonPointer::getByPointer($this->schema, $jsonPointer);
        } catch (JDiffException) {
            return ClassDTO::fromUnknown("Class unresolved due to missing ref resolution implementation in the JSON Schema importer for '{$jsonPointer}'");
        }

        // Check for correct type of $schemaElement
        if (!($schemaOfElement instanceof Schema)) {
            if (str_starts_with($jsonPointer, '/$defs')) {
                // Library does not support defintions under /$defs (is newer than the draft07 that Swaggest supports).
                throw new BadRequestException("Error resolving reference due to JSON Schema version. Please change your JSON Schema to hold definitions under '/definitions' instead of '/\$defs'.");
            } else {
                throw new BadRequestException("Element with {$uri} in {$msgSpec->getId()} with pointer '{$jsonPointer}' has no resolved schema object");
            }
        }

        try {
            return $this->toClassDTO($schemaOfElement);
        } catch (JSchemaError | JSchemaException $e) {
            throw new BadRequestException($e->getMessage(), previous: $e);
        }
    }

    protected function toClassDTO(Schema $schema): ClassDTO
    {
        return new ClassDTO([
            'uri'               => $schema->id ?? 'urn:missing-id',
            'label'             => $schema->id,
            'type'              => [$schema->type],
            'properties-out'    => $this->getPropertyDTOsForSchema($schema),
            'properties-in'     => [],
            'subClassOf'        => [],
            'comments'          => [$schema->description]
        ]);
    }

    protected function toPropertyDTO(string $propertyName, Schema $rangeSchema, int $minMult = 0, $maxMult = 1): PropertyDTO
    {
        // Combines range schema itself and all of its sub schemas recursively
        $rangeSchemas = JSchemaHelper::getSubSchemas($rangeSchema);

        // Filter those sub schemas that have a type definition
        // We need those to determine the base datatype later
        $rangeSchemasWithType = array_filter(
            $rangeSchemas,
            fn (Schema $schema) => JSchemaHelper::hasTypeDefinition($schema)
        );

        // Just pick the first. This is arbitrary!
        $selectedRangeSchema = $rangeSchemasWithType[0] ?? $rangeSchema;

        // Don't use the range schema parameter anymore because we selected one
        unset($rangeSchema);

        // Determine type and corresponding class/datatype URI
        $baseDatatypeUri = SimpleTypeMapper::toXmlType(
            JSchemaHelper::getTypeSchema($selectedRangeSchema)?->type,
            JSchemaHelper::getTypeSchema($selectedRangeSchema)?->format
        );
        
        // Construct value restriction set by combining all range (sub) schemas
        $valueRestrictions = array_reduce(
            $rangeSchemas,
            fn (ValueRestrictionSet $carry, Schema $item) => $carry->mergeInto(ValueRestrictionSet::fromJsonSchema($item)),
            new ValueRestrictionSet()
        );

        // When selected schema is of type array, overwrite min and max multiplicity
        if (JSchemaHelper::isArrayType($selectedRangeSchema)) {
            $minMult = $selectedRangeSchema->minItems ?? 0;
            $maxMult = $selectedRangeSchema->maxItems ?? 'n';
        }

        return new PropertyDTO([
            'min'               => $minMult,
            'max'               => $maxMult,
            'targetClass'       => $baseDatatypeUri,
            'baseDatatypeUri'   => $baseDatatypeUri,
            'jsonPointer'       => PointerHelper::dataPointerFromLocalRefPath($selectedRangeSchema->getDocumentPath()),
            'prio'              => 0, // prio can not be null, so default 0. Is set to right value at different location
            'propertyType'      => 'rdf:Property', // for now we don't distinguish between object and datatype properties here
            'property'          => [
                // TODO Do we make property uri of message ns or of source json schema.
                'uri'           => 'urn:' . $propertyName,
                'name'          => $propertyName,
                'label'         => $propertyName,
                'definition'    => $selectedRangeSchema->description,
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
     * @return PropertyDTO[]
     */
    public function getPropertyDTOsForSchema(Schema $schema): array
    {
        // OBJECT
        // If type is null / not specified, handle as object; we've seen this pattern in certain schemas
        if ($schema->type === 'object' || $schema->type === null) {
            return $this->getPropertyDTOsForObject($schema);

        // ARRAY
        } elseif (JSchemaHelper::isArrayType($schema)) {
            $itemSchema = $schema->items;
            if ($itemSchema instanceof Schema) {
                return $this->getPropertyDTOsForSchema($itemSchema);
            } else {
                throw new UnsupportedException("Unsupported type of array item specification in JSON schema at '{$schema->getDocumentPath()}'");
            }

        // SIMPLE TYPE (string, bool, numeric, etc)
        } elseif (SimpleTypeMapper::isSingleSimpleType($schema->type)) {
            // For the wizard input we don't support anonymous simple types
        }

        return [];
    }

    /**
     * @return PropertyDTO[]
     */
    protected function getPropertyDTOsForObject(Schema $schema): array
    {
        // List of required properties
        $requireds = $schema->required ?? [];

        // First check for properties defined in allOf, anyOf or oneOf sub schemas
        $propertyDTOs = flatmap(function (SchemaContract $subschema) {
            if ($subschema instanceof Schema) {
                return $this->getPropertyDTOsForSchema($subschema);
            }
            return null;
        }, array_filter([
            // The allOf, anyOf and oneOf are mutually exclusive in the schema
            ...$schema->allOf ?? [], // include the properties of all sub schemas
            ...$schema->anyOf ?? [], // include the properties of all sub schemas
            $schema->oneOf[0] ?? [], // include only the first
        ]));

        // Filter null values
        /** @var \SemanticTreehouse\FIT\Wizard\PropertyDTO[] */
        $propertyDTOs = array_values(array_filter($propertyDTOs));

        // Set required properties
        foreach ($propertyDTOs as $property) {
            if (in_array($property->name, $requireds)) {
                $property->min = 1;
            }
        }

        // Handle properties directly set for json object type in 'properties'
        foreach ($schema->getProperties()?->toArray() ?? [] as $propertyName => $property) {
            // Arrays
            if ($property->type === 'array') {
                $propertyDTOs[] = $this->getPropertyDTOForArray($property, $propertyName);

            // Objects and simple types
            } else {
                $propertyDTOs[] = $this->toPropertyDTO(
                    propertyName: $propertyName,
                    rangeSchema: $property,
                    minMult: in_array($propertyName, $requireds) ? 1 : 0,
                    maxMult: 1
                );
            }
        }

        // Set property prio
        foreach ($propertyDTOs as $key => $property) {
            $property->prio = (int) $key;
        }

        return $propertyDTOs;
    }

    protected function getPropertyDTOForArray(Schema $schema, string $propertyName): PropertyDTO
    {
        $itemSchema = $schema->items;
        if ($itemSchema instanceof Schema) {
            return $this->toPropertyDTO(
                propertyName: $propertyName,
                rangeSchema: $itemSchema,
                minMult: $schema->minItems ?? 0,
                maxMult: $schema->maxItems ?? 'n'
            );
        } else {
            throw new UnsupportedException("Unsupported type of array specification in JSON schema at '{$schema->getDocumentPath()}'");
        }
    }
}
