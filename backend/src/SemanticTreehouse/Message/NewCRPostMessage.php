<?php

namespace SemanticTreehouse\Message;

/** New reply to an issue (CRPost) */
class NewCRPostMessage extends BaseAsync
{
    public function __construct(public string $crPostId)
    {
    }
}
