<?php

namespace SemanticTreehouse\Message;

class IssueReopenedMessage extends BaseAsync
{
    public function __construct(public string $issueId)
    {
    }
}
