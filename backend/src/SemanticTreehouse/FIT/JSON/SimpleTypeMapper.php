<?php

namespace SemanticTreehouse\FIT\JSON;

use Swaggest\JsonSchema\JsonSchema;
use Swaggest\JsonSchema\Schema;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\Specification\MessageModel\ElementTypeInterface;

/**
 * Json Schema Mapper to simple types.
 */
class SimpleTypeMapper
{
    public const XMLNS = "http://www.w3.org/2001/XMLSchema#";

    public static function create(ElementInterface $element): Schema
    {
        if (!$element->isLeaf()) {
            throw new ServerErrorException("Not possible to convert non-leaf element '{$element}' to a JSON simple type");
        }

        $elmType = $element->getType();
        $simpleType = self::toJsonType($elmType);

        // Set restrictions
        $restrictionSet = $elmType->getRestrictionSet();

        if (($min = $restrictionSet->minInclusive) !== null) {
            $simpleType->minimum = $min;
        } elseif (($min = $restrictionSet->minExclusive) !== null) {
            $simpleType->exclusiveMinimum = $min;
        }

        if (($max = $restrictionSet->maxInclusive) !== null) {
            $simpleType->maximum = ($max);
        } elseif (($max = $restrictionSet->maxExclusive) !== null) {
            $simpleType->exclusiveMaximum = $max;
        }

        if (($minLength = $restrictionSet->minLength) !== null) {
            $simpleType->minLength = $minLength;
        }
        if (($maxLength = $restrictionSet->maxLength) !== null) {
            $simpleType->maxLength = $maxLength;
        }
        if (($length = $restrictionSet->length) !== null) {
            $simpleType->minLength = $length;
            $simpleType->maxLength = $length;
        }
        
        if (($pattern = $restrictionSet->pattern) !== null) {
            // TODO Check if pattern XML and JSON schema expect are compatible.
            // Add start and end of regex for json schema compatibility.
            $pattern = str_starts_with($pattern, '^') ? $pattern : '^' . $pattern;
            $pattern = str_ends_with($pattern, '$')   ? $pattern : $pattern . '$';
            $simpleType->pattern = $pattern;
        }

        // Max Fraction Digits and Max Total Digits is not do-able in JSON Schema unless converting it to a string, which I don't like.
        // So ignoring these fields.
        if ($restrictionSet->fractionDigits !== null) {
            //TODO ADD COMMENT $simpleType->comment = 'fractionDigits not supported';
        }

        // Fixed value restriction
        if (!is_null($fixedValue = $restrictionSet->getTrimmedFixedValue())) {
            $simpleType->const = $fixedValue;
        }

        // Allowed values restriction
        // Skip when fixed value is set, because that case is covered above
        if (is_null($fixedValue) && !empty($allowedValues = $restrictionSet->getTrimmedAllowedValues())) {
            $simpleType->setEnum($allowedValues);
        }

        return $simpleType;
    }

    /**
     * This method is only applicable for leaf elements (i.e. no sub elements/attributes)
     *
     * @param ElementTypeInterface $type
     * @return Schema
     * @phan-suppress PhanTypeMismatchArgumentProbablyReal
     */
    protected static function toJsonType(ElementTypeInterface $type): Schema
    {
        $typeName = $type->getXmlDatatypeName() ?? ''; // empty string is catched by the switch default case

        $schema = new Schema();

        // List from https://www.w3.org/TR/xmlschema-2/#built-in-datatypes
        // TODO Check maximums and minimums settings for all the integers
        switch ($typeName) {
            // ur types
            case 'anyType':
                // The mapping from anyType to json object is not fully correct,
                // because anyType also includes the simple types (string, decimal, etc)
                // but it is the mapping that makes most sense.
                $schema->setType(JsonSchema::OBJECT);
                break;
            case 'anySimpleType':
                $schema->setType(JsonSchema::STRING);
                break;
            
            // Built-in primitive types
            case 'string':
                $schema->setType(JsonSchema::STRING);
                break;
            case 'duration':
                $schema->setType(JsonSchema::STRING);
                $schema->setFormat("duration");
                break;
            case 'dateTime':
                $schema->setType(JsonSchema::STRING);
                $schema->setFormat("date-time");
                break;
            case 'time':
                $schema->setType(JsonSchema::STRING);
                $schema->setFormat("time");
                break;
            case 'date':
                $schema->setType(JsonSchema::STRING);
                $schema->setFormat("date");
                break;
            case 'gYearMonth':
            case 'gYear':
            case 'gMonthDay':
            case 'gDay':
            case 'gMonth':
                $schema->setType(JsonSchema::STRING);
                break;
            case 'base64Binary':
                $schema->setType(JsonSchema::STRING);
                $schema->contentEncoding = 'base64';
                break;
            case 'hexBinary':
                $schema->setType(JsonSchema::STRING);
                $schema->contentEncoding = 'base16';
                break;
            case 'anyURI':
            case 'QName':
            case 'NOTATION':
                $schema->setType(JsonSchema::STRING);
                break;
            case 'float':
            case 'decimal':
            case 'double':
                $schema->setType(JsonSchema::NUMBER);
                break;
            case 'boolean':
                $schema->setType(JsonSchema::BOOLEAN);
                break;

            // Built-in derived types from string
            case 'normalizedString':
            case 'token':
                // We don't further constrain normalized string.
                // In XSD, it is allowed to enter CR, LF, tabs but processor will replace them with a space.
            case 'language':
            case 'Name':
            case 'NMTOKEN':
            case 'NCName':
            case 'NMTOKENS':
            case 'ID':
            case 'IDREF':
            case 'ENTITY':
            case 'IDREFS':
            case 'ENTITIES':
                $schema->setType(JsonSchema::STRING);
                break;
            
            // Built-in derived types from decimal
            case 'integer':
                $schema->setType(JsonSchema::INTEGER);
                break;
            case 'nonPositiveInteger':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMaximum(0);
                break;
            case 'long':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(-9223372036854775808);
                $schema->setMaximum(9223372036854775807);
                break;
            case 'nonNegativeInteger':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(0);
                break;
            case 'negativeInteger':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMaximum(-1);
                break;
            case 'int':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(-2147483648);
                $schema->setMaximum(2147483647);
                break;
            case 'unsignedLong':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(0);
                $schema->setMaximum(18446744073709551615);
                break;
            case 'positiveInteger':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(1);
                break;
            case 'short':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(-32768);
                $schema->setMaximum(32767);
                break;
            case 'unsignedInt':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(0);
                $schema->setMaximum(4294967295);
                break;
            case 'byte':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(-128);
                $schema->setMaximum(127);
                break;
            case 'unsignedShort':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(0);
                $schema->setMaximum(65535);
                break;
            case 'unsignedByte':
                $schema->setType(JsonSchema::INTEGER);
                $schema->setMinimum(0);
                $schema->setMaximum(255);
                break;
            
            // If the datatype is undefined/unknown/unset; we consider it to represent a class individual
            // In JSON Schema this is best represented by a string with uri-reference format
            // This assumes this method 'toJsonType' is only called for leaf elements
            default:
                $schema->setType(JsonSchema::STRING);
                $schema->setFormat('uri-reference');
                break;
        }

        return $schema;
    }

    public static function toXMLType(?string $jsonSchemaTypeName, ?string $strFormat = null): string
    {
        if ($jsonSchemaTypeName === null) {
            return self::XMLNS . 'anyComplexType';
        }
        switch ($jsonSchemaTypeName) {
            case JsonSchema::STRING:
                if ($strFormat === null) {
                    return self::XMLNS . 'string';
                } elseif (in_array($strFormat, ['uri', 'uri-reference', 'iri', 'iri-reference'])) {
                    return self::XMLNS . 'anyURI';
                } elseif ($strFormat === 'date') {
                    return self::XMLNS . 'date';
                } elseif ($strFormat === 'date-time') {
                    return self::XMLNS . 'dateTime';
                } elseif ($strFormat === 'time') {
                    return self::XMLNS . 'time';
                } elseif ($strFormat === 'duration') {
                    return self::XMLNS . 'duration';
                }
                // TODO There are some more, like ipv4, e-mail. These could get a format as pattern
                return self::XMLNS . 'string';
            case JsonSchema::INTEGER:
                return self::XMLNS . 'integer';
            case JsonSchema::NUMBER:
                return self::XMLNS . 'decimal';
            case JsonSchema::BOOLEAN:
                return self::XMLNS . 'boolean';
            case JsonSchema::NULL:
                // TODO null results in which type?
                return self::XMLNS . 'any';
            case JsonSchema::OBJECT:
                return self::XMLNS . 'anyComplexType';
            default:
                return self::XMLNS . 'any';
        }
    }
    
    public static function isSingleSimpleType($schemaType)
    {
        return in_array($schemaType, [
            JsonSchema::INTEGER,
            JsonSchema::NUMBER,
            JsonSchema::STRING,
            JsonSchema::BOOLEAN,
            JsonSchema::NULL,
        ]);
    }
}
