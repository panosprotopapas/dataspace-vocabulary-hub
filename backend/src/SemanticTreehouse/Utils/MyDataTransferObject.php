<?php

namespace SemanticTreehouse\Utils;

use JsonSerializable;
use Spatie\DataTransferObject\DataTransferObject;

abstract class MyDataTransferObject extends DataTransferObject implements JsonSerializable
{
    public function jsonSerialize(): mixed
    {
        return $this->toArray();
    }

    /**
     * Overwrite DataTransferObject::parseArray() to handle dot-notation for mapping to array
     * E.g. `foo.bar.baz => value` is parsed to `foo => [ bar => [ baz => value]]`
     *
     * @param array $array
     * @return array
     */
    protected function parseArray(array $array): array
    {
        // Handle dot notation in keys
        foreach ($array as $key => $value) {
            if (!str_contains($key, '.')) {
                continue;
            }

            unset($array[$key]);

            $parts = array_reverse(explode('.', $key));
            while ($part = array_shift($parts)) {
                $value = [$part => $value];
            }

            // Merge with array
            $array = array_merge_recursive($array, $value);
        }

        return parent::parseArray($array);
    }
}
