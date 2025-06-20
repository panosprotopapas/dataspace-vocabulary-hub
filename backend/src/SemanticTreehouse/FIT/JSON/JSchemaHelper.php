<?php

namespace SemanticTreehouse\FIT\JSON;

use Swaggest\JsonSchema\Schema;
use Swaggest\JsonSchema\SchemaContract;

use function SemanticTreehouse\Utils\array_filter_null;
use function SemanticTreehouse\Utils\flatmap;

class JSchemaHelper
{
    public static function assertSchemaFromSchemaContract(SchemaContract $schemaContract): ?Schema
    {
        if ($schemaContract instanceof Schema) {
            return $schemaContract;
        }
        return null;
    }

    /**
     * Get a flattened list of all sub schemas recursively incl self
     *
     * @param Schema $schema
     * @return Schema[]
     */
    public static function getSubSchemas(Schema $schema): array
    {
        $subschemas = flatmap(function (SchemaContract $subschema) {
            if ($subschema instanceof Schema) {
                return self::getSubSchemas($subschema);
            }
            return null;
        }, array_filter([
            // The allOf, anyOf and oneOf are mutually exclusive in the schema
            ...$schema->allOf ?? [], // include all sub schemas
            ...$schema->anyOf ?? [], // include all sub schemas
            $schema->oneOf[0] ?? [], // include only the first
        ]));

        // filter null values
        return array_filter_null([...$subschemas, $schema]);
    }
    
    public static function hasTypeDefinition(Schema $schema): bool
    {
        return self::getTypeSchema($schema) !== null;
    }

    /**
     * Abstracts away from array and plain simple types, to give the schema that holds a type (and format) info
     * Null if no type found this way.
     */
    public static function getTypeSchema(Schema $schema): Schema | null
    {
        if ($schema->items !== null) {
            return self::assertSchemaFromSchemaContract($schema->items);
        }
        if ($schema->type !== null) {
            return $schema;
        }
        return null;
    }

    public static function isArrayType(Schema $schema): bool
    {
        return $schema->type === 'array' || isset($schema->items);
    }
}
