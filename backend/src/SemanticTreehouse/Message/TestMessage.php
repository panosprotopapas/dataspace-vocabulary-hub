<?php

namespace SemanticTreehouse\Message;

class TestMessage extends BaseAsync
{
    public function __construct(public string $name)
    {
    }
}
