<?php

namespace SemanticTreehouse\OwlApi;

class Cardinality
{
    public Property $property;

    public int $min = 0;

    public ?int $max = null;
}
