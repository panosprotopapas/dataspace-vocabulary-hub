<?php

namespace SemanticTreehouse\FIT\JSON;

use Swaggest\JsonSchema\Path\PointerUtil;

/**
 * Takes a Swaggest Document Path and produces a json pointer.
 * Implemented for non-ref documentpaths, and for only-local (starting with #/....) document paths.
 * Not working for remote https:// $ref paths.
 */
class PointerHelper
{
    public static function containsRef(string $documentPath)
    {
        // Find if all refs start with #
        // Break if first ref does not start with #
        return str_contains($documentPath, '->$ref:');
    }

    public static function containsUnsupportedRef(string $documentPath)
    {
        if (!self::containsRef($documentPath)) {
            return false;
        }
        $refParts = explode('->$ref:', $documentPath);
        array_shift($refParts);
        if ($refParts === null || count($refParts) === 0) {
            // If no $ref in this documentpath
            return false;
        }
        foreach ($refParts as $refPart) {
            if (!str_starts_with($refPart, '#')) {
                // An unresolvable path because we only support paths starting with #/
                return true;
            }
        }
        return false;
    }

    public static function dataPointerFromLocalRefPath(string $documentPath)
    {
        if (!self::containsRef($documentPath)) {
            return PointerUtil::getDataPointer($documentPath);
        }
        if (self::containsUnsupportedRef($documentPath)) {
            // This will not work, but we have nothing else...
            return PointerUtil::getDataPointer($documentPath);
        }
        // So we have a (list of) local refs, all starting with #, e.g. #/$defs/Address
        $dataPointer = PointerUtil::getDataPointer($documentPath);
        $elms = explode("#", $dataPointer);
        // get last element and replace back ~1 as a forward /
        return str_replace('~0', '~', str_replace('~1', '/', end($elms)));
    }
}
