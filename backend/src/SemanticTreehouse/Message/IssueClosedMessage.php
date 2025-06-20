<?php

namespace SemanticTreehouse\Message;

class IssueClosedMessage extends BaseAsync
{
    public function __construct(public string $issueId)
    {
    }
}
