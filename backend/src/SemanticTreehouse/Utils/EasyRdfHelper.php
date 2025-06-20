<?php

namespace SemanticTreehouse\Utils;

use EasyRdf\Literal;
use EasyRdf\Resource;

class EasyRdfHelper
{
    public static function addLiteral(Resource $resource, string $property, mixed $value, ?string $datatype = null): int
    {
        // Skip null
        if (is_null($value)) {
            return 0;
        }

        if (is_null($datatype)) {
            $datatype = 'http://www.w3.org/2001/XMLSchema#string';
        }

        $value = match (gettype($value)) {
            'boolean' => new \EasyRdf\Literal\Boolean($value),
            'integer' => new \EasyRdf\Literal\Integer($value),
            'double', 'string' => // for historical reasons "double" is returned in case of a float; float are handled in \EasyRdf\Literal
                $datatype === 'http://www.w3.org/2001/XMLSchema#string' ?
                new \EasyRdf\Literal($value) : // prevent cast to string because that is the default for Literal
                new \EasyRdf\Literal(value: $value, datatype: $datatype),
            default => $value, // let EasyRdf try to handle other values
        };

        return $resource->addLiteral($property, $value);
    }

    public static function addMaybeResource(Resource $resource, string $property, mixed $value, ?string $datatype = null): int
    {
        // Skip null
        if (is_null($value)) {
            return 0;
        }

        if (is_string($value) && str_starts_with($value, "<") && str_ends_with($value, ">")) {
            return $resource->addResource($property, trim($value, "<>"));
        }

        return self::addLiteral($resource, $property, $value, $datatype);
    }

    /**
     * @param \EasyRdf\Literal[] $literals
     * @param string|null $prefLang
     * @param string $fallbackLang
     * @return \EasyRdf\Literal|null
     */
    public static function findFirstWithMatchingLanguage(array $literals, ?string $prefLang, string $fallbackLang = 'en'): ?Literal
    {
        if (empty($literals)) {
            return null;
        }

        // Find matching language
        foreach ($literals as $literal) {
            if ($literal->getLang() === $prefLang || $prefLang === null) {
                return $literal;
            }
        }

        // Look for fallback language
        foreach ($literals as $literal) {
            if ($literal->getLang() === $fallbackLang || $literal->getLang() === null) {
                return $literal;
            }
        }

        // Nothing found
        return null;
    }
}
